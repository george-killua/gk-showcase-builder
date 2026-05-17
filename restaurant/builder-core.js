(() => {
  const MAX_SCREENSHOTS = 10;
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const SCREENSHOT_CDN = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';

  const requiredProjectFields = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'company', label: 'Company' },
    { key: 'templateType', label: 'Template Type' },
    { key: 'budgetRange', label: 'Budget Range' },
    { key: 'timeline', label: 'Timeline' },
    { key: 'projectGoal', label: 'Project Goal' },
  ];

  function uid(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function getText(el) {
    return (el?.textContent || '').trim();
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value || '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function encodeLines(text) {
    return String(text || '')
      .split('\n')
      .map((line) => `<li>${escapeHtml(line.trim())}</li>`)
      .join('');
  }

  function decodeLines(html) {
    if (!html) return '';
    const div = document.createElement('div');
    div.innerHTML = html;
    return Array.from(div.querySelectorAll('li'))
      .map((li) => li.textContent || '')
      .join('\n');
  }

  function findBySectionId(container, sectionId) {
    return container.querySelector(`.builder-section[data-section-id="${sectionId}"]`);
  }

  function renderComponent(component) {
    const type = component.type || 'text';
    if (type === 'text') {
      return `<p class="builder-component" contenteditable="true" data-component-id="${component.id}" data-component-type="text">${escapeHtml(component.content || 'Editable text')}</p>`;
    }
    if (type === 'list') {
      return `<ul class="builder-component" contenteditable="true" data-component-id="${component.id}" data-component-type="list">${encodeLines(component.content || 'Item 1\nItem 2')}</ul>`;
    }
    if (type === 'button') {
      return `<a class="demo-btn primary builder-component" href="#" contenteditable="true" data-component-id="${component.id}" data-component-type="button">${escapeHtml(component.content || 'Call To Action')}</a>`;
    }
    if (type === 'stat') {
      return `<div class="stat builder-component" contenteditable="true" data-component-id="${component.id}" data-component-type="stat">${escapeHtml(component.content || 'KPI • 98%')}</div>`;
    }
    return `<div class="builder-component" data-component-id="${component.id}" data-component-type="text">${escapeHtml(component.content || '')}</div>`;
  }

  function buildCustomSectionDom(section) {
    const wrapper = document.createElement('section');
    wrapper.className = 'demo-panel builder-section custom-section';
    wrapper.dataset.sectionId = section.id;
    wrapper.dataset.sectionType = section.type || 'custom';
    wrapper.dataset.custom = '1';
    wrapper.innerHTML = `
      <div class="section-top">
        <h2 data-role="title">${escapeHtml(section.title || 'New Section')}</h2>
        <span class="section-tag">Custom</span>
      </div>
      <p class="muted" data-role="subtitle">${escapeHtml(section.subtitle || 'Add your content here.')}</p>
      <div class="builder-components" data-role="components">
        ${(section.components || []).map(renderComponent).join('')}
      </div>
    `;
    return wrapper;
  }

  async function ensureHtml2Canvas() {
    if (window.html2canvas) return window.html2canvas;
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCREENSHOT_CDN;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
    if (!window.html2canvas) {
      throw new Error('Screenshot engine failed to load.');
    }
    return window.html2canvas;
  }

  function collectNodeSections(canvas, customNotes) {
    const nodes = Array.from(canvas.querySelectorAll('.builder-section'));
    return nodes.map((node, index) => {
      const sectionId = node.dataset.sectionId || uid('section');
      const components = Array.from(node.querySelectorAll('[data-component-id]')).map((comp) => {
        const type = comp.dataset.componentType || 'text';
        const content = type === 'list' ? decodeLines(comp.innerHTML) : getText(comp);
        return {
          id: comp.dataset.componentId || uid('component'),
          type,
          content,
        };
      });
      return {
        id: sectionId,
        order: index,
        type: node.dataset.sectionType || 'base',
        title: getText(node.querySelector('[data-role="title"]')),
        subtitle: getText(node.querySelector('[data-role="subtitle"]')),
        notes: customNotes[sectionId] || '',
        components,
      };
    });
  }

  function buildReviewHtml(data) {
    const fieldRows = requiredProjectFields
      .map((field) => `<div class="review-row"><strong>${field.label}:</strong> ${escapeHtml(data.project[field.key] || '-')}</div>`)
      .join('');

    const sectionRows = data.sections
      .map((section) => `<li>${escapeHtml(section.title || 'Untitled')} <span>(${section.components.length} components)</span></li>`)
      .join('');

    return `
      <div class="review-block">
        <h4>Project Fields</h4>
        ${fieldRows}
      </div>
      <div class="review-block">
        <h4>Notes</h4>
        <p>${escapeHtml(data.globalNotes || 'No global notes.')}</p>
      </div>
      <div class="review-block">
        <h4>Layout Summary</h4>
        <p>Total sections: <strong>${data.sections.length}</strong></p>
        <ul>${sectionRows}</ul>
      </div>
    `;
  }

  window.GKBuilder = {
    init(options) {
      const root = byId(options.rootId || 'builderRoot');
      const canvas = byId(options.canvasId || 'demoCanvas');
      if (!root || !canvas) {
        return;
      }

      const templateSlug = String(options.templateSlug || 'demo').trim();
      const templateLabel = String(options.templateLabel || templateSlug).trim();
      const storageKey = `gk_showcase_builder_${templateSlug}`;
      const submitEndpoint = options.submitEndpoint || 'https://gkcoding.dev/api/showcase-request';

      const sectionLibrary = options.sectionLibrary || [
        { type: 'feature', title: 'Feature Section', subtitle: 'Highlight one business capability.', components: [{ id: uid('cmp'), type: 'text', content: 'Short value proposition.' }] },
        { type: 'pricing', title: 'Pricing Snapshot', subtitle: 'Show package anchors and optional add-ons.', components: [{ id: uid('cmp'), type: 'list', content: 'Starter\nGrowth\nPremium' }] },
        { type: 'cta', title: 'Conversion CTA', subtitle: 'Strong call to action section.', components: [{ id: uid('cmp'), type: 'button', content: 'Book a Discovery Call' }] },
      ];

      const state = {
        selectedSectionId: null,
        sectionNotes: {},
        globalNotes: '',
        project: {
          name: '',
          email: '',
          whatsapp: '',
          company: '',
          templateType: templateLabel,
          budgetRange: '',
          timeline: '',
          projectGoal: '',
        },
      };

      const libraryMap = Object.fromEntries(sectionLibrary.map((item) => [item.type, item]));
      const initialTemplates = new Map();
      Array.from(canvas.querySelectorAll('.builder-section')).forEach((node, index) => {
        if (!node.dataset.sectionId) {
          node.dataset.sectionId = uid('section');
        }
        if (!node.dataset.sectionType) {
          node.dataset.sectionType = 'base';
        }
        node.dataset.sectionOrder = String(index);
        initialTemplates.set(node.dataset.sectionId, node.cloneNode(true));
      });

      function autosave() {
        const payload = {
          sectionOrder: Array.from(canvas.querySelectorAll('.builder-section')).map((node) => node.dataset.sectionId),
          customSections: Array.from(canvas.querySelectorAll('.builder-section[data-custom="1"]')).map((node) => {
            const sectionId = node.dataset.sectionId;
            return {
              id: sectionId,
              type: node.dataset.sectionType,
              title: getText(node.querySelector('[data-role="title"]')),
              subtitle: getText(node.querySelector('[data-role="subtitle"]')),
              components: Array.from(node.querySelectorAll('[data-component-id]')).map((comp) => ({
                id: comp.dataset.componentId,
                type: comp.dataset.componentType,
                content: comp.dataset.componentType === 'list' ? decodeLines(comp.innerHTML) : getText(comp),
              })),
            };
          }),
          sectionNotes: state.sectionNotes,
          globalNotes: state.globalNotes,
          project: state.project,
        };
        localStorage.setItem(storageKey, JSON.stringify(payload));
      }

      function restore() {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return;
        try {
          const saved = JSON.parse(raw);
          if (saved && typeof saved === 'object') {
            state.sectionNotes = saved.sectionNotes || {};
            state.globalNotes = String(saved.globalNotes || '');
            state.project = { ...state.project, ...(saved.project || {}) };

            const customList = Array.isArray(saved.customSections) ? saved.customSections : [];
            customList.forEach((section) => {
              if (!findBySectionId(canvas, section.id)) {
                const node = buildCustomSectionDom(section);
                canvas.appendChild(node);
              }
            });

            const order = Array.isArray(saved.sectionOrder) ? saved.sectionOrder : [];
            order.forEach((id) => {
              const node = findBySectionId(canvas, id);
              if (node) canvas.appendChild(node);
            });

            customList.forEach((section) => {
              const node = findBySectionId(canvas, section.id);
              if (!node) return;
              const title = node.querySelector('[data-role="title"]');
              const subtitle = node.querySelector('[data-role="subtitle"]');
              if (title) title.textContent = section.title || '';
              if (subtitle) subtitle.textContent = section.subtitle || '';
              const compWrap = node.querySelector('[data-role="components"]');
              if (compWrap) {
                compWrap.innerHTML = (section.components || []).map(renderComponent).join('');
              }
            });
          }
        } catch (_) {
          localStorage.removeItem(storageKey);
        }
      }

      root.innerHTML = `
        <button class="builder-fab" id="builderToggleBtn" type="button">Showcase Builder</button>
        <aside class="builder-drawer" id="builderDrawer" aria-hidden="true">
          <div class="drawer-head">
            <div>
              <h3>Showcase Builder</h3>
              <p>${escapeHtml(templateLabel)} · Draft mode</p>
            </div>
            <button type="button" class="ghost" id="builderCloseBtn">Close</button>
          </div>

          <div class="drawer-grid">
            <section class="drawer-card">
              <h4>Sections</h4>
              <div class="small">Drag to reorder. Select to edit.</div>
              <div id="builderSectionList" class="stack"></div>
              <div class="inline-row">
                <select id="libraryType"></select>
                <button type="button" class="ghost" id="addSectionBtn">Add</button>
              </div>
            </section>

            <section class="drawer-card">
              <h4>Section Editor</h4>
              <div id="sectionEditorEmpty" class="small">Select a section first.</div>
              <div id="sectionEditor" class="hidden">
                <label>Title<input id="editTitle" type="text" /></label>
                <label>Subtitle<textarea id="editSubtitle" rows="2"></textarea></label>
                <label>Section Notes<textarea id="editSectionNotes" rows="3" placeholder="Internal notes for this section"></textarea></label>
                <h5>Components</h5>
                <div id="componentList" class="stack"></div>
                <div class="inline-row">
                  <select id="componentType">
                    <option value="text">Text</option>
                    <option value="list">List</option>
                    <option value="button">Button</option>
                    <option value="stat">Stat</option>
                  </select>
                  <button type="button" class="ghost" id="addComponentBtn">Add</button>
                </div>
                <button type="button" class="danger" id="removeSectionBtn">Remove Section</button>
              </div>
            </section>

            <section class="drawer-card">
              <h4>Project Request</h4>
              <div class="form-grid" id="projectFormWrap"></div>
              <input type="text" id="honeyField" class="hidden" autocomplete="off" tabindex="-1" />
              <label>Global Notes<textarea id="globalNotes" rows="3" placeholder="Global notes for this request"></textarea></label>
              <div class="inline-row">
                <button type="button" class="ghost" id="reviewBtn">Review</button>
                <button type="button" class="primary" id="submitBtn">Submit Request</button>
              </div>
              <div id="submitStatus" class="status"></div>
            </section>
          </div>
        </aside>

        <div class="builder-modal hidden" id="reviewModal">
          <div class="builder-modal-card">
            <div class="drawer-head">
              <h3>Review & Submit</h3>
              <button type="button" class="ghost" id="closeReviewBtn">Close</button>
            </div>
            <div id="reviewContent" class="review-content"></div>
            <div class="inline-row" style="justify-content:flex-end">
              <button type="button" class="ghost" id="cancelReviewBtn">Back</button>
              <button type="button" class="primary" id="confirmSubmitBtn">Confirm Submit</button>
            </div>
          </div>
        </div>
      `;

      const toggleBtn = byId('builderToggleBtn');
      const drawer = byId('builderDrawer');
      const closeBtn = byId('builderCloseBtn');
      const sectionList = byId('builderSectionList');
      const editorEmpty = byId('sectionEditorEmpty');
      const editor = byId('sectionEditor');
      const editTitle = byId('editTitle');
      const editSubtitle = byId('editSubtitle');
      const editSectionNotes = byId('editSectionNotes');
      const removeSectionBtn = byId('removeSectionBtn');
      const componentList = byId('componentList');
      const addComponentBtn = byId('addComponentBtn');
      const componentType = byId('componentType');
      const addSectionBtn = byId('addSectionBtn');
      const libraryType = byId('libraryType');
      const projectFormWrap = byId('projectFormWrap');
      const globalNotes = byId('globalNotes');
      const reviewBtn = byId('reviewBtn');
      const submitBtn = byId('submitBtn');
      const submitStatus = byId('submitStatus');
      const reviewModal = byId('reviewModal');
      const reviewContent = byId('reviewContent');
      const confirmSubmitBtn = byId('confirmSubmitBtn');
      const closeReviewBtn = byId('closeReviewBtn');
      const cancelReviewBtn = byId('cancelReviewBtn');

      function openDrawer() {
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
      }

      function closeDrawer() {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      }

      function getSelectedNode() {
        if (!state.selectedSectionId) return null;
        return findBySectionId(canvas, state.selectedSectionId);
      }

      function renderSectionList() {
        const nodes = Array.from(canvas.querySelectorAll('.builder-section'));
        sectionList.innerHTML = nodes
          .map((node) => {
            const sectionId = node.dataset.sectionId;
            const selected = sectionId === state.selectedSectionId ? 'selected' : '';
            const title = getText(node.querySelector('[data-role="title"]')) || sectionId;
            return `
              <button class="section-row ${selected}" type="button" draggable="true" data-item-id="${sectionId}">
                <span>${escapeHtml(title)}</span>
                <small>${escapeHtml(node.dataset.sectionType || 'base')}</small>
              </button>
            `;
          })
          .join('');

        const rows = Array.from(sectionList.querySelectorAll('.section-row'));
        rows.forEach((row) => {
          row.addEventListener('click', () => {
            state.selectedSectionId = row.dataset.itemId;
            renderSectionList();
            renderSectionEditor();
            autosave();
          });

          row.addEventListener('dragstart', (event) => {
            event.dataTransfer?.setData('text/plain', row.dataset.itemId || '');
            event.dataTransfer.effectAllowed = 'move';
          });

          row.addEventListener('dragover', (event) => {
            event.preventDefault();
          });

          row.addEventListener('drop', (event) => {
            event.preventDefault();
            const draggedId = event.dataTransfer?.getData('text/plain');
            const targetId = row.dataset.itemId;
            if (!draggedId || !targetId || draggedId === targetId) return;
            const draggedNode = findBySectionId(canvas, draggedId);
            const targetNode = findBySectionId(canvas, targetId);
            if (draggedNode && targetNode) {
              canvas.insertBefore(draggedNode, targetNode);
              renderSectionList();
              autosave();
            }
          });
        });
      }

      function renderComponentList(node) {
        const components = Array.from(node.querySelectorAll('[data-component-id]'));
        componentList.innerHTML = components
          .map((comp) => {
            const id = comp.dataset.componentId || uid('component');
            comp.dataset.componentId = id;
            return `
              <div class="component-row" draggable="true" data-component-id="${id}">
                <span>${escapeHtml(comp.dataset.componentType || 'text')}</span>
                <button type="button" class="danger mini" data-remove-component="${id}">Remove</button>
              </div>
            `;
          })
          .join('');

        const rows = Array.from(componentList.querySelectorAll('.component-row'));
        rows.forEach((row) => {
          row.addEventListener('dragstart', (event) => {
            event.dataTransfer?.setData('text/component', row.dataset.componentId || '');
          });

          row.addEventListener('dragover', (event) => event.preventDefault());

          row.addEventListener('drop', (event) => {
            event.preventDefault();
            const draggedId = event.dataTransfer?.getData('text/component');
            const targetId = row.dataset.componentId;
            if (!draggedId || !targetId || draggedId === targetId) return;
            const wrap = node.querySelector('[data-role="components"]');
            const dragged = wrap?.querySelector(`[data-component-id="${draggedId}"]`);
            const target = wrap?.querySelector(`[data-component-id="${targetId}"]`);
            if (dragged && target && wrap) {
              wrap.insertBefore(dragged, target);
              renderComponentList(node);
              autosave();
            }
          });
        });

        Array.from(componentList.querySelectorAll('[data-remove-component]')).forEach((btn) => {
          btn.addEventListener('click', () => {
            const componentId = btn.dataset.removeComponent;
            const comp = node.querySelector(`[data-component-id="${componentId}"]`);
            comp?.remove();
            renderComponentList(node);
            autosave();
          });
        });
      }

      function renderSectionEditor() {
        const node = getSelectedNode();
        if (!node) {
          editor.classList.add('hidden');
          editorEmpty.classList.remove('hidden');
          return;
        }
        editor.classList.remove('hidden');
        editorEmpty.classList.add('hidden');

        const titleEl = node.querySelector('[data-role="title"]');
        const subtitleEl = node.querySelector('[data-role="subtitle"]');
        const sectionId = node.dataset.sectionId;

        editTitle.value = getText(titleEl);
        editSubtitle.value = getText(subtitleEl);
        editSectionNotes.value = state.sectionNotes[sectionId] || '';
        removeSectionBtn.disabled = node.dataset.custom !== '1';
        renderComponentList(node);
      }

      function renderProjectFields() {
        projectFormWrap.innerHTML = requiredProjectFields
          .map(
            (field) =>
              `<label>${field.label}${field.key === 'projectGoal' ? `<textarea data-project="${field.key}" rows="3"></textarea>` : `<input data-project="${field.key}" type="text" />`}</label>`,
          )
          .join('');

        Array.from(projectFormWrap.querySelectorAll('[data-project]')).forEach((input) => {
          const key = input.dataset.project;
          input.value = state.project[key] || '';
          input.addEventListener('input', () => {
            state.project[key] = input.value.trim();
            autosave();
          });
        });
      }

      function getBuilderPayload() {
        const sections = collectNodeSections(canvas, state.sectionNotes);
        return {
          meta: {
            templateSlug,
            templateType: templateLabel,
            timestamp: new Date().toISOString(),
            browser: navigator.userAgent,
            page: window.location.href,
          },
          project: {
            ...state.project,
            templateType: templateLabel,
          },
          builder: {
            globalNotes: state.globalNotes,
            sections,
          },
          sections,
          globalNotes: state.globalNotes,
        };
      }

      function validateProject(project) {
        for (const field of requiredProjectFields) {
          const value = String(project[field.key] || '').trim();
          if (!value) {
            return `${field.label} is required.`;
          }
        }
        const email = String(project.email || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return 'Valid email is required.';
        }
        return '';
      }

      async function captureSectionScreenshots(sections) {
        const html2canvas = await ensureHtml2Canvas();
        const files = [];
        for (let i = 0; i < Math.min(sections.length, MAX_SCREENSHOTS); i += 1) {
          const node = findBySectionId(canvas, sections[i].id);
          if (!node) continue;
          const canvasShot = await html2canvas(node, {
            backgroundColor: '#0b1020',
            scale: 1,
            useCORS: true,
            logging: false,
          });
          const blob = await new Promise((resolve) => canvasShot.toBlob(resolve, 'image/png'));
          if (!blob) continue;
          if (blob.size > MAX_FILE_BYTES) {
            throw new Error(`Screenshot for section "${sections[i].title || sections[i].id}" exceeds 5MB.`);
          }
          files.push(new File([blob], `${templateSlug}-section-${String(i + 1).padStart(2, '0')}.png`, { type: 'image/png' }));
        }
        return files;
      }

      function setStatus(text, type = 'info') {
        submitStatus.textContent = text;
        submitStatus.className = `status ${type}`;
      }

      async function submitRequest() {
        const payload = getBuilderPayload();
        const validationError = validateProject(payload.project);
        if (validationError) {
          setStatus(validationError, 'error');
          return;
        }

        setStatus('Preparing screenshots and payload...', 'info');
        submitBtn.disabled = true;
        confirmSubmitBtn.disabled = true;

        try {
          const screenshotFiles = await captureSectionScreenshots(payload.sections);
          const formData = new FormData();
          formData.append('meta', JSON.stringify(payload.meta));
          formData.append('project', JSON.stringify(payload.project));
          formData.append('builder', JSON.stringify(payload.builder));
          formData.append('_honey', byId('honeyField').value || '');
          screenshotFiles.forEach((file) => formData.append('screenshots', file));

          const response = await fetch(submitEndpoint, {
            method: 'POST',
            body: formData,
          });

          let body = null;
          try {
            body = await response.json();
          } catch (_) {
            body = null;
          }

          if (!response.ok || !body?.success) {
            const message = body?.message || 'Submission failed. Please retry.';
            throw new Error(message);
          }

          setStatus('Request submitted successfully. Confirmation email sent to the client address.', 'success');
          reviewModal.classList.add('hidden');
          autosave();
        } catch (error) {
          setStatus(error instanceof Error ? error.message : 'Submission failed.', 'error');
        } finally {
          submitBtn.disabled = false;
          confirmSubmitBtn.disabled = false;
        }
      }

      function showReview() {
        const payload = getBuilderPayload();
        const validationError = validateProject(payload.project);
        if (validationError) {
          setStatus(validationError, 'error');
          return;
        }
        reviewContent.innerHTML = buildReviewHtml(payload);
        reviewModal.classList.remove('hidden');
      }

      function closeReview() {
        reviewModal.classList.add('hidden');
      }

      function attachSectionEditorListeners() {
        editTitle.addEventListener('input', () => {
          const node = getSelectedNode();
          if (!node) return;
          const titleEl = node.querySelector('[data-role="title"]');
          if (titleEl) titleEl.textContent = editTitle.value;
          renderSectionList();
          autosave();
        });

        editSubtitle.addEventListener('input', () => {
          const node = getSelectedNode();
          if (!node) return;
          const subtitleEl = node.querySelector('[data-role="subtitle"]');
          if (subtitleEl) subtitleEl.textContent = editSubtitle.value;
          autosave();
        });

        editSectionNotes.addEventListener('input', () => {
          const node = getSelectedNode();
          if (!node) return;
          state.sectionNotes[node.dataset.sectionId] = editSectionNotes.value;
          autosave();
        });

        addComponentBtn.addEventListener('click', () => {
          const node = getSelectedNode();
          if (!node) return;
          const wrap = node.querySelector('[data-role="components"]');
          if (!wrap) return;
          const item = {
            id: uid('component'),
            type: componentType.value,
            content:
              componentType.value === 'list'
                ? 'Item 1\nItem 2'
                : componentType.value === 'button'
                  ? 'Primary Action'
                  : componentType.value === 'stat'
                    ? '97% Conversion'
                    : 'Editable text',
          };
          wrap.insertAdjacentHTML('beforeend', renderComponent(item));
          renderComponentList(node);
          autosave();
        });

        removeSectionBtn.addEventListener('click', () => {
          const node = getSelectedNode();
          if (!node || node.dataset.custom !== '1') return;
          const sectionId = node.dataset.sectionId;
          node.remove();
          delete state.sectionNotes[sectionId];
          state.selectedSectionId = null;
          renderSectionList();
          renderSectionEditor();
          autosave();
        });
      }

      function wireGeneralListeners() {
        toggleBtn.addEventListener('click', openDrawer);
        closeBtn.addEventListener('click', closeDrawer);

        addSectionBtn.addEventListener('click', () => {
          const selectedType = libraryType.value;
          const template = libraryMap[selectedType];
          if (!template) return;
          const section = {
            id: uid('section'),
            type: selectedType,
            title: template.title,
            subtitle: template.subtitle,
            components: (template.components || []).map((comp) => ({ ...comp, id: uid('component') })),
          };
          const node = buildCustomSectionDom(section);
          canvas.appendChild(node);
          state.selectedSectionId = section.id;
          renderSectionList();
          renderSectionEditor();
          autosave();
        });

        globalNotes.addEventListener('input', () => {
          state.globalNotes = globalNotes.value;
          autosave();
        });

        reviewBtn.addEventListener('click', showReview);
        submitBtn.addEventListener('click', submitRequest);
        confirmSubmitBtn.addEventListener('click', submitRequest);
        closeReviewBtn.addEventListener('click', closeReview);
        cancelReviewBtn.addEventListener('click', closeReview);
        reviewModal.addEventListener('click', (event) => {
          if (event.target === reviewModal) closeReview();
        });

        canvas.addEventListener('input', (event) => {
          const target = event.target;
          if (target instanceof HTMLElement && target.hasAttribute('data-component-id')) {
            autosave();
          }
        });

        canvas.addEventListener('click', (event) => {
          const target = event.target;
          if (
            target instanceof HTMLElement &&
            target.matches('[data-component-type="button"][contenteditable="true"]')
          ) {
            event.preventDefault();
          }
        });
      }

      libraryType.innerHTML = sectionLibrary
        .map((item) => `<option value="${item.type}">${escapeHtml(item.title)}</option>`)
        .join('');

      restore();
      renderProjectFields();
      globalNotes.value = state.globalNotes;
      attachSectionEditorListeners();
      wireGeneralListeners();
      renderSectionList();
      renderSectionEditor();

      setStatus('Draft autosave is active for this template.', 'info');

      if (options.autoOpen) {
        openDrawer();
      }
    },
  };
})();

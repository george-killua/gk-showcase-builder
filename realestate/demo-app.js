(() => {
  const WHATSAPP_NUMBER = '436642623132';

  const demoConfigs = {
    store: {
      label: 'Store Demo',
      category: 'E-Commerce Experience',
      heroTitle: 'Interactive storefront template with real buying flow.',
      heroText:
        'Product filtering, cart simulation, and conversion-focused landing sections designed for launch-ready store websites.',
      image:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Store interior',
      useCases: ['Lead Capture', 'Catalog UX', 'Pricing Experiments', 'Launch Funnels'],
      interactiveTitle: 'Product Catalog Sandbox',
      interactiveDescription: 'Filter products, add to cart, and prepare a request with selected items.',
      interactiveRender: renderStoreWidget,
      flowItems: [
        'Dynamic category filtering with instant list updates',
        'Client-side cart and total simulation before backend integration',
        'Built-in path from demo interaction to project submission',
      ],
    },
    clinic: {
      label: 'Clinic Demo',
      category: 'Healthcare Booking',
      heroTitle: 'Appointment-first clinic template with specialist routing.',
      heroText:
        'Doctor profiles, available slots, and structured request handoff for medical practice websites that need clarity and trust.',
      image:
        'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Clinic reception',
      useCases: ['Bookings', 'Lead Capture', 'Maintenance Workflows'],
      interactiveTitle: 'Appointment Builder',
      interactiveDescription: 'Choose specialty, doctor, date slot, and generate a clean appointment request.',
      interactiveRender: renderClinicWidget,
      flowItems: [
        'Doctor/specialty switcher with contextual slot generation',
        'Booking summary block for frictionless call-center handoff',
        'Structured project request path for complete rebuilds',
      ],
    },
    salon: {
      label: 'Salon Demo',
      category: 'Beauty & Personal Care',
      heroTitle: 'Salon template with service estimator and booking flow.',
      heroText:
        'Before/after visual impact, package selection, and slot-based booking interactions built for high-conversion salon pages.',
      image:
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Salon workspace',
      useCases: ['Bookings', 'Catalog UX', 'Offer Testing'],
      interactiveTitle: 'Service + Slot Estimator',
      interactiveDescription: 'Mix services, get a total, choose a slot, and send request-ready details.',
      interactiveRender: renderSalonWidget,
      flowItems: [
        'Service bundling estimator for upsell strategy',
        'Slot selection with direct WhatsApp/email send actions',
        'Reusable section components for campaigns and offers',
      ],
    },
    restaurant: {
      label: 'Restaurant Demo',
      category: 'Hospitality Conversion',
      heroTitle: 'Restaurant template with menu filters and reservation flow.',
      heroText:
        'Menu browsing, dietary filters, and reservation requests designed for restaurants that need measurable online conversion.',
      image:
        'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Restaurant table setup',
      useCases: ['Bookings', 'Catalog UX', 'Launch Funnels'],
      interactiveTitle: 'Menu + Reservation Sandbox',
      interactiveDescription: 'Filter dishes, pick a table slot, and create reservation-ready request output.',
      interactiveRender: renderRestaurantWidget,
      flowItems: [
        'Cuisine and dietary filter logic for decision speed',
        'Reservation slot selector with party-size capture',
        'Campaign-ready sections for seasonal offers',
      ],
    },
    gym: {
      label: 'Gym Demo',
      category: 'Fitness Membership',
      heroTitle: 'Gym template with class scheduler and plan simulation.',
      heroText:
        'Class selection, membership estimator, and onboarding-ready inquiry actions for fitness businesses.',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Gym floor',
      useCases: ['Bookings', 'Pricing Experiments', 'Lead Capture'],
      interactiveTitle: 'Class + Plan Selector',
      interactiveDescription: 'Switch class type, choose preferred slot, and estimate membership pricing.',
      interactiveRender: renderGymWidget,
      flowItems: [
        'Schedule interactions mapped to class categories',
        'Plan estimator for monthly revenue modeling',
        'Lead capture with preferred visit window',
      ],
    },
    realestate: {
      label: 'Real Estate Demo',
      category: 'Property Lead Funnel',
      heroTitle: 'Real-estate template with listing filters and viewing requests.',
      heroText:
        'City, type, and budget filtering with viewing slot capture to qualify buyer intent quickly.',
      image:
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Residential property',
      useCases: ['Catalog UX', 'Bookings', 'Lead Capture'],
      interactiveTitle: 'Property Finder + Viewing',
      interactiveDescription: 'Filter listings, shortlist options, and submit a viewing request.',
      interactiveRender: renderRealEstateWidget,
      flowItems: [
        'Budget/city/type filter combinations',
        'Viewing slot capture for sales-agent scheduling',
        'Structured request export for CRM intake',
      ],
    },
    law: {
      label: 'Law Firm Demo',
      category: 'Professional Services',
      heroTitle: 'Law firm template with case triage and consultation booking.',
      heroText:
        'Practice-area intake, urgency tagging, and consultation scheduling flow for legal service websites.',
      image:
        'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Law office desk',
      useCases: ['Lead Capture', 'Bookings', 'Maintenance Workflows'],
      interactiveTitle: 'Case Intake + Consultation',
      interactiveDescription: 'Select practice area, urgency, preferred slot, and prepare intake request.',
      interactiveRender: renderLawWidget,
      flowItems: [
        'Multi-step case triage for faster qualification',
        'Urgency routing for priority consultation handling',
        'Clear conversion path from legal content to contact',
      ],
    },
    carrental: {
      label: 'Car Rental Demo',
      category: 'Fleet Booking',
      heroTitle: 'Car rental template with fleet filter and booking estimator.',
      heroText:
        'Vehicle category filtering, rental period pricing, and pickup/drop-off flow for rental businesses.',
      image:
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Rental car lineup',
      useCases: ['Catalog UX', 'Bookings', 'Pricing Experiments'],
      interactiveTitle: 'Vehicle Booking Flow',
      interactiveDescription: 'Pick car class, rental days, and estimated total before sending inquiry.',
      interactiveRender: renderCarRentalWidget,
      flowItems: [
        'Fleet category filters and availability styling',
        'Day-based estimator for transparent pricing',
        'Lead form prefilled with selected vehicle package',
      ],
    },
    rides: {
      label: 'Ride-Hailing Demo',
      category: 'Mobility Platform',
      heroTitle: 'Ride-hailing platform demo with booking, dispatch, and market controls.',
      heroText:
        'Interactive product demo for taxi operators, private fleets, airport transfer companies, and mobility startups that need customer booking, driver coordination, and operations visibility.',
      image:
        'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'City traffic and mobility platform',
      useCases: ['Booking Flow', 'Dispatch Dashboard', 'Pricing Experiments', 'Multi-Market Setup'],
      interactiveTitle: 'Ride Booking + Dispatch Simulator',
      interactiveDescription:
        'Configure market settings, estimate fare, pick a vehicle class, and simulate driver assignment.',
      interactiveRender: renderRideHailingWidget,
      flowItems: [
        'Customer ride request with vehicle category and fare preview',
        'Driver queue simulation with assignment status and ETA output',
        'Market configuration for currency, language, pricing, and service region',
      ],
    },
    dental: {
      label: 'Dental Clinic Demo',
      category: 'Dental Care Funnel',
      heroTitle: 'Dental template with treatment selector and appointment request.',
      heroText:
        'Treatment package comparison, urgency check, and slot booking for dental clinics.',
      image:
        'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Dental clinic',
      useCases: ['Bookings', 'Lead Capture', 'Offer Testing'],
      interactiveTitle: 'Treatment + Slot Planner',
      interactiveDescription: 'Select treatment type, urgency, and appointment timing.',
      interactiveRender: renderDentalWidget,
      flowItems: [
        'Treatment-first UX for faster patient decisions',
        'Emergency/non-emergency triage for scheduling priorities',
        'Intake details forwarded through showcase request flow',
      ],
    },
    construction: {
      label: 'Construction Demo',
      category: 'Project Estimation',
      heroTitle: 'Construction template with project scope estimator.',
      heroText:
        'Scope selection, timeline preference, and budget range interaction for construction and renovation leads.',
      image:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
      imageAlt: 'Construction site',
      useCases: ['Lead Capture', 'Pricing Experiments', 'Maintenance Workflows'],
      interactiveTitle: 'Scope + Estimate Generator',
      interactiveDescription: 'Choose project type, size, timeline, and send request summary.',
      interactiveRender: renderConstructionWidget,
      flowItems: [
        'Scope estimator aligned with SMB construction workflows',
        'Timeline + budget capture before first call',
        'Reusable process sections for trust and qualification',
      ],
    },
  };

  function money(value) {
    return new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
  }

  function buildShell(config) {
    return `
      <div class="page-wrap">
        <header class="demo-header builder-section" data-section-id="header" data-section-type="brand">
          <div class="demo-brand" data-role="title">GK <span class="gold">Coding</span> · ${config.label}</div>
          <div class="actions">
            <a class="demo-btn" href="https://showcase.gkcoding.dev" target="_blank" rel="noopener">All Demos</a>
            <a class="demo-btn" href="https://gkcoding.dev" target="_blank" rel="noopener">Main Website</a>
            <button type="button" class="demo-btn primary" id="jumpToBuilder">Request This</button>
          </div>
        </header>

        <main id="demoCanvas">
          <section class="hero-grid builder-section demo-panel" data-section-id="hero" data-section-type="hero">
            <article>
              <span class="badge">${config.category}</span>
              <h1 data-role="title">${config.heroTitle}</h1>
              <p class="muted" data-role="subtitle">${config.heroText}</p>
              <div class="actions" style="margin-top:14px">
                <button type="button" class="demo-btn primary" id="heroOpenBuilder">Start Customizing</button>
                <a class="demo-btn" href="https://gkcoding.dev/contact?template=${encodeURIComponent(config.label)}" target="_blank" rel="noopener">Direct Contact</a>
              </div>
            </article>
            <article>
              <img class="hero-image" src="${config.image}" alt="${config.imageAlt}" loading="eager" />
            </article>
          </section>

          <section class="two-col builder-section" data-section-id="interactive" data-section-type="interactive">
            <article class="demo-panel">
              <h2 data-role="title">${config.interactiveTitle}</h2>
              <p class="muted" data-role="subtitle">${config.interactiveDescription}</p>
              <div id="interactiveArea" style="margin-top:10px"></div>
            </article>
            <article class="demo-panel">
              <h2 data-role="title">Use Cases Included</h2>
              <div class="chips" data-role="components">
                ${config.useCases.map((item) => `<span class="chip builder-component" data-component-id="${slugify(item)}" data-component-type="text">${item}</span>`).join('')}
              </div>
              <div class="stack" style="margin-top:12px">
                ${config.flowItems
                  .map(
                    (item, idx) =>
                      `<div class="card builder-component" data-component-id="flow-${idx + 1}" data-component-type="text"><strong>Flow ${idx + 1}</strong><p class="muted" style="margin:6px 0 0">${item}</p></div>`,
                  )
                  .join('')}
              </div>
            </article>
          </section>

          <section class="demo-panel builder-section" data-section-id="delivery" data-section-type="delivery">
            <div class="section-top">
              <h2 data-role="title">Delivery Scope Matrix</h2>
              <span class="section-tag">Editable</span>
            </div>
            <p class="muted" data-role="subtitle">This section shows how the template can be delivered and extended for production.</p>
            <div class="grid-3" data-role="components" style="margin-top:10px">
              <div class="stat builder-component" data-component-id="matrix-1" data-component-type="stat">Lead Capture · Included</div>
              <div class="stat builder-component" data-component-id="matrix-2" data-component-type="stat">Booking Flow · Included</div>
              <div class="stat builder-component" data-component-id="matrix-3" data-component-type="stat">Analytics Hooks · Ready</div>
            </div>
          </section>
        </main>
      </div>
      <div id="builderRoot"></div>
    `;
  }

  function slugify(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function openBuilder() {
    const btn = document.getElementById('builderToggleBtn');
    btn?.click();
  }

  function setupTemplate(config, slug, openBuilderOnLoad) {
    const app = document.getElementById('app');
    if (!app) return;
    document.title = `${config.label} · GK Coding`;
    app.innerHTML = buildShell(config);

    config.interactiveRender(document.getElementById('interactiveArea'));

    const bindOpen = () => {
      document.getElementById('heroOpenBuilder')?.addEventListener('click', openBuilder);
      document.getElementById('jumpToBuilder')?.addEventListener('click', openBuilder);
    };

    const sectionLibrary = [
      {
        type: 'feature',
        title: 'Feature Block',
        subtitle: 'Explain one capability clearly.',
        components: [{ type: 'text', content: 'Clear capability summary.' }],
      },
      {
        type: 'offer',
        title: 'Offer & Pricing',
        subtitle: 'Package summary with conversion CTA.',
        components: [
          { type: 'list', content: 'Starter\nGrowth\nScale' },
          { type: 'button', content: 'Request this package' },
        ],
      },
      {
        type: 'trust',
        title: 'Trust & Delivery',
        subtitle: 'Operational details and implementation notes.',
        components: [
          { type: 'stat', content: 'Launch ETA · 2-4 weeks' },
          { type: 'text', content: 'Performance-focused implementation.' },
        ],
      },
    ];

    window.GKBuilder?.init({
      rootId: 'builderRoot',
      canvasId: 'demoCanvas',
      templateSlug: slug,
      templateLabel: config.label,
      sectionLibrary,
      submitEndpoint: 'https://gkcoding.dev/api/showcase-request',
      autoOpen: openBuilderOnLoad,
    });

    bindOpen();
  }

  function attachMessageActions(container, buildText) {
    const msg = () => encodeURIComponent(buildText());
    container.querySelector('[data-action="wa"]')?.addEventListener('click', (event) => {
      event.preventDefault();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg()}`, '_blank', 'noopener');
    });
    container.querySelector('[data-action="mail"]')?.addEventListener('click', (event) => {
      event.preventDefault();
      window.location.href = `mailto:info@gkcoding.dev?subject=Template%20Inquiry&body=${msg()}`;
    });
  }

  function renderStoreWidget(root) {
    const data = [
      { name: 'Leather Weekender', category: 'Accessories', price: 129 },
      { name: 'Desk Lamp', category: 'Home', price: 59 },
      { name: 'Wireless Headset', category: 'Tech', price: 219 },
      { name: 'Organic Hoodie', category: 'Fashion', price: 89 },
      { name: 'Ergo Chair', category: 'Office', price: 299 },
      { name: 'Smart Tracker', category: 'Tech', price: 159 },
    ];

    root.innerHTML = `
      <div class="grid-2">
        <div>
          <select id="storeFilter"><option value="All">All Categories</option>${[...new Set(data.map((x) => x.category))]
            .map((category) => `<option>${category}</option>`)
            .join('')}</select>
          <div id="storeList" class="stack" style="margin-top:10px"></div>
        </div>
        <div class="card">
          <h4 style="margin-top:0">Cart Preview</h4>
          <div id="storeCart" class="stack"><div class="muted">No items yet.</div></div>
          <div style="margin-top:8px">Total: <strong id="storeTotal">${money(0)}</strong></div>
          <div class="actions" style="margin-top:10px">
            <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
            <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
          </div>
        </div>
      </div>
    `;

    const filter = root.querySelector('#storeFilter');
    const list = root.querySelector('#storeList');
    const cart = root.querySelector('#storeCart');
    const total = root.querySelector('#storeTotal');
    const selected = [];

    const render = () => {
      const current = filter.value;
      const rows = data.filter((item) => current === 'All' || item.category === current);
      list.innerHTML = rows
        .map(
          (item) =>
            `<div class="list-row"><span>${item.name} <small class="muted">· ${item.category}</small></span><div><strong>${money(
              item.price,
            )}</strong> <button class="demo-btn" data-add="${item.name}">Add</button></div></div>`,
        )
        .join('');
      list.querySelectorAll('[data-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const product = data.find((item) => item.name === btn.dataset.add);
          if (!product) return;
          selected.push(product);
          renderCart();
        });
      });
    };

    const renderCart = () => {
      if (!selected.length) {
        cart.innerHTML = '<div class="muted">No items yet.</div>';
        total.textContent = money(0);
        return;
      }
      cart.innerHTML = selected.map((item) => `<div>${item.name} · ${money(item.price)}</div>`).join('');
      total.textContent = money(selected.reduce((sum, item) => sum + item.price, 0));
    };

    filter.addEventListener('change', render);
    attachMessageActions(root, () => {
      return `Store Demo Request\nItems: ${selected.map((x) => x.name).join(', ') || 'None'}\nEstimated total: ${total.textContent}`;
    });
    render();
    renderCart();
  }

  function renderClinicWidget(root) {
    const map = {
      General: ['Dr. Steiner 09:00', 'Dr. Steiner 12:00', 'Dr. Weber 16:00'],
      Cardio: ['Dr. Novak 10:00', 'Dr. Novak 14:00', 'Dr. Milan 18:00'],
      Derm: ['Dr. Kaya 08:30', 'Dr. Kaya 13:00', 'Dr. Kaya 17:30'],
    };
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="clinicType">${Object.keys(map).map((key) => `<option>${key}</option>`).join('')}</select>
          <input id="clinicName" placeholder="Patient Name" />
          <input id="clinicEmail" type="email" placeholder="Email" />
        </div>
        <div id="clinicSlots" class="slot-wrap"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const type = root.querySelector('#clinicType');
    const slots = root.querySelector('#clinicSlots');
    let selectedSlot = '';
    const renderSlots = () => {
      slots.innerHTML = map[type.value]
        .map((slot) => `<button type="button" class="slot ${slot === selectedSlot ? 'active' : ''}" data-slot="${slot}">${slot}</button>`)
        .join('');
      slots.querySelectorAll('[data-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSlot = btn.dataset.slot || '';
          renderSlots();
        });
      });
    };
    type.addEventListener('change', renderSlots);
    attachMessageActions(root, () => {
      return `Clinic Demo Request\nType: ${type.value}\nPatient: ${root.querySelector('#clinicName').value || '-'}\nEmail: ${
        root.querySelector('#clinicEmail').value || '-'
      }\nPreferred slot: ${selectedSlot || 'Not selected'}`;
    });
    renderSlots();
  }

  function renderSalonWidget(root) {
    const services = [
      { name: 'Haircut', price: 45 },
      { name: 'Coloring', price: 110 },
      { name: 'Styling', price: 35 },
      { name: 'Treatment', price: 55 },
    ];
    root.innerHTML = `
      <div class="stack">
        <div class="grid-2">
          <input id="salonName" placeholder="Client Name" />
          <select id="salonSlot"><option>10:00</option><option>12:30</option><option>15:00</option><option>18:00</option></select>
        </div>
        <div id="salonServices" class="stack"></div>
        <div class="card">Estimated total: <strong id="salonTotal">${money(0)}</strong></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const servicesWrap = root.querySelector('#salonServices');
    const totalNode = root.querySelector('#salonTotal');
    const selected = new Set();
    const render = () => {
      servicesWrap.innerHTML = services
        .map(
          (service) => `<label class="list-row"><span>${service.name}</span><span><small>${money(service.price)}</small> <input type="checkbox" data-s="${service.name}" ${
            selected.has(service.name) ? 'checked' : ''
          } /></span></label>`,
        )
        .join('');
      servicesWrap.querySelectorAll('[data-s]').forEach((input) => {
        input.addEventListener('change', () => {
          const id = input.dataset.s;
          if (!id) return;
          if (input.checked) selected.add(id);
          else selected.delete(id);
          updateTotal();
        });
      });
    };
    const updateTotal = () => {
      const total = services
        .filter((item) => selected.has(item.name))
        .reduce((sum, item) => sum + item.price, 0);
      totalNode.textContent = money(total);
    };
    attachMessageActions(root, () => {
      return `Salon Demo Request\nClient: ${root.querySelector('#salonName').value || '-'}\nServices: ${
        Array.from(selected).join(', ') || 'None'
      }\nSlot: ${root.querySelector('#salonSlot').value}\nEstimate: ${totalNode.textContent}`;
    });
    render();
    updateTotal();
  }

  function renderRestaurantWidget(root) {
    const menu = [
      { name: 'Risotto', tag: 'Vegetarian' },
      { name: 'Steak', tag: 'Grill' },
      { name: 'Sea Bass', tag: 'Seafood' },
      { name: 'Truffle Pasta', tag: 'Vegetarian' },
      { name: 'Chicken Bowl', tag: 'Protein' },
    ];
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="restTag"><option value="All">All</option>${[...new Set(menu.map((item) => item.tag))].map((tag) => `<option>${tag}</option>`).join('')}</select>
          <input id="restName" placeholder="Reservation Name" />
          <select id="restSize"><option>2 guests</option><option>4 guests</option><option>6 guests</option></select>
        </div>
        <div id="restList" class="stack"></div>
        <div class="slot-wrap" id="restSlots"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const tag = root.querySelector('#restTag');
    const list = root.querySelector('#restList');
    const slots = root.querySelector('#restSlots');
    let slot = '';
    const render = () => {
      const rows = menu.filter((item) => tag.value === 'All' || item.tag === tag.value);
      list.innerHTML = rows.map((item) => `<div class="list-row"><span>${item.name}</span><small>${item.tag}</small></div>`).join('');
    };
    slots.innerHTML = ['18:30', '19:00', '20:00', '21:00']
      .map((time) => `<button type="button" class="slot" data-slot="${time}">${time}</button>`)
      .join('');
    slots.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        slot = btn.dataset.slot || '';
        slots.querySelectorAll('.slot').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    tag.addEventListener('change', render);
    attachMessageActions(root, () => {
      return `Restaurant Demo Request\nName: ${root.querySelector('#restName').value || '-'}\nParty: ${root.querySelector('#restSize').value}\nCuisine filter: ${tag.value}\nSlot: ${slot || 'Not selected'}`;
    });
    render();
  }

  function renderGymWidget(root) {
    const classes = {
      Strength: ['09:00', '12:00', '18:00'],
      Cardio: ['08:30', '13:30', '19:00'],
      Yoga: ['10:00', '16:00', '20:00'],
    };
    const plans = { Starter: 39, Pro: 69, Elite: 99 };
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="gymType">${Object.keys(classes).map((key) => `<option>${key}</option>`).join('')}</select>
          <select id="gymPlan">${Object.keys(plans).map((key) => `<option>${key}</option>`).join('')}</select>
          <input id="gymName" placeholder="Member Name" />
        </div>
        <div id="gymSlots" class="slot-wrap"></div>
        <div class="card">Estimated monthly: <strong id="gymPrice">${money(plans.Starter)}</strong></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const type = root.querySelector('#gymType');
    const plan = root.querySelector('#gymPlan');
    const slots = root.querySelector('#gymSlots');
    const price = root.querySelector('#gymPrice');
    let selectedSlot = '';
    const renderSlots = () => {
      slots.innerHTML = classes[type.value]
        .map((time) => `<button type="button" class="slot ${time === selectedSlot ? 'active' : ''}" data-slot="${time}">${time}</button>`)
        .join('');
      slots.querySelectorAll('[data-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSlot = btn.dataset.slot || '';
          renderSlots();
        });
      });
    };
    plan.addEventListener('change', () => {
      price.textContent = money(plans[plan.value]);
    });
    type.addEventListener('change', renderSlots);
    attachMessageActions(root, () => {
      return `Gym Demo Request\nName: ${root.querySelector('#gymName').value || '-'}\nClass: ${type.value}\nPlan: ${plan.value}\nSlot: ${selectedSlot || 'Not selected'}\nEstimate: ${price.textContent}`;
    });
    renderSlots();
  }

  function renderRealEstateWidget(root) {
    const items = [
      { name: 'City Loft', city: 'Vienna', type: 'Apartment', price: 280000 },
      { name: 'Garden House', city: 'Linz', type: 'House', price: 520000 },
      { name: 'Skyline Apartment', city: 'Graz', type: 'Apartment', price: 360000 },
      { name: 'Family Residence', city: 'Vienna', type: 'House', price: 790000 },
    ];
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="reCity"><option value="All">All Cities</option>${[...new Set(items.map((item) => item.city))].map((city) => `<option>${city}</option>`).join('')}</select>
          <select id="reType"><option value="All">All Types</option>${[...new Set(items.map((item) => item.type))].map((type) => `<option>${type}</option>`).join('')}</select>
          <select id="reBudget"><option value="All">Any Budget</option><option value="300000">Up to 300k</option><option value="600000">Up to 600k</option><option value="900000">Up to 900k</option></select>
        </div>
        <div id="reList" class="stack"></div>
        <div class="slot-wrap" id="reSlots"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const city = root.querySelector('#reCity');
    const type = root.querySelector('#reType');
    const budget = root.querySelector('#reBudget');
    const list = root.querySelector('#reList');
    const slots = root.querySelector('#reSlots');
    let selectedSlot = '';
    const render = () => {
      const rows = items.filter(
        (item) =>
          (city.value === 'All' || item.city === city.value) &&
          (type.value === 'All' || item.type === type.value) &&
          (budget.value === 'All' || item.price <= Number(budget.value)),
      );
      list.innerHTML = rows
        .map((item) => `<div class="list-row"><span>${item.name} <small class="muted">${item.city} · ${item.type}</small></span><strong>${money(item.price)}</strong></div>`)
        .join('');
    };
    slots.innerHTML = ['10:00', '12:00', '15:30', '17:00']
      .map((time) => `<button class="slot" data-slot="${time}">${time}</button>`)
      .join('');
    slots.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot || '';
        slots.querySelectorAll('.slot').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    [city, type, budget].forEach((el) => el.addEventListener('change', render));
    attachMessageActions(root, () => {
      return `Real Estate Demo Request\nCity: ${city.value}\nType: ${type.value}\nBudget: ${budget.value}\nViewing slot: ${selectedSlot || 'Not selected'}`;
    });
    render();
  }

  function renderLawWidget(root) {
    const practices = {
      'Corporate Law': ['Contract Review', 'Company Setup', 'Compliance Audit'],
      'Family Law': ['Consultation', 'Mediation', 'Representation'],
      'Labor Law': ['Employer Defense', 'Employee Claim', 'Policy Review'],
    };
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="lawArea">${Object.keys(practices).map((item) => `<option>${item}</option>`).join('')}</select>
          <select id="lawUrgency"><option>Standard</option><option>Urgent (24h)</option><option>High Priority</option></select>
          <input id="lawName" placeholder="Client Name" />
        </div>
        <div id="lawServices" class="stack"></div>
        <div class="slot-wrap" id="lawSlots"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const area = root.querySelector('#lawArea');
    const urgency = root.querySelector('#lawUrgency');
    const services = root.querySelector('#lawServices');
    const slots = root.querySelector('#lawSlots');
    let selectedSlot = '';
    const renderServices = () => {
      services.innerHTML = practices[area.value].map((service) => `<div class="list-row"><span>${service}</span><small>${area.value}</small></div>`).join('');
    };
    slots.innerHTML = ['11:00', '13:00', '16:00', '18:30']
      .map((time) => `<button class="slot" data-slot="${time}">${time}</button>`)
      .join('');
    slots.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot || '';
        slots.querySelectorAll('.slot').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    area.addEventListener('change', renderServices);
    attachMessageActions(root, () => {
      return `Law Demo Request\nClient: ${root.querySelector('#lawName').value || '-'}\nArea: ${area.value}\nUrgency: ${urgency.value}\nConsultation: ${selectedSlot || 'Not selected'}`;
    });
    renderServices();
  }

  function renderCarRentalWidget(root) {
    const cars = [
      { type: 'Economy', day: 39 },
      { type: 'SUV', day: 89 },
      { type: 'Executive', day: 139 },
      { type: 'Van', day: 99 },
    ];
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="carType">${cars.map((item) => `<option value="${item.type}">${item.type}</option>`).join('')}</select>
          <input id="carDays" type="number" min="1" value="3" />
          <select id="carPickup"><option>Vienna Airport</option><option>Linz Center</option><option>Graz Station</option></select>
        </div>
        <div class="card">Estimated total: <strong id="carTotal"></strong></div>
        <div class="slot-wrap" id="carSlots"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const type = root.querySelector('#carType');
    const days = root.querySelector('#carDays');
    const pickup = root.querySelector('#carPickup');
    const total = root.querySelector('#carTotal');
    const slots = root.querySelector('#carSlots');
    let selectedSlot = '';

    const recalc = () => {
      const car = cars.find((item) => item.type === type.value);
      const value = (car?.day || 0) * Math.max(1, Number(days.value || 1));
      total.textContent = money(value);
    };
    [type, days].forEach((el) => el.addEventListener('input', recalc));
    slots.innerHTML = ['08:00', '10:00', '14:00', '18:00']
      .map((time) => `<button class="slot" data-slot="${time}">${time}</button>`)
      .join('');
    slots.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot || '';
        slots.querySelectorAll('.slot').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    attachMessageActions(root, () => {
      return `Car Rental Demo Request\nVehicle: ${type.value}\nDays: ${days.value}\nPickup: ${pickup.value}\nPickup slot: ${selectedSlot || 'Not selected'}\nEstimate: ${total.textContent}`;
    });
    recalc();
  }

  function renderRideHailingWidget(root) {
    const locations = {
      'Airport Terminal': { x: 12, y: 72, lat: 48.1103, lng: 16.5697 },
      'Central Station': { x: 42, y: 56, lat: 48.1858, lng: 16.3767 },
      'City Center': { x: 63, y: 40, lat: 48.2082, lng: 16.3738 },
      'Business Park': { x: 82, y: 30, lat: 48.2335, lng: 16.4136 },
      Hospital: { x: 72, y: 68, lat: 48.2208, lng: 16.3442 },
      University: { x: 28, y: 28, lat: 48.2131, lng: 16.3600 },
    };
    const vehicles = {
      Standard: { base: 4.5, km: 1.55, min: 0.24, eta: 4, capacity: 4 },
      Comfort: { base: 6.5, km: 2.1, min: 0.32, eta: 6, capacity: 4 },
      Premium: { base: 10, km: 3.3, min: 0.48, eta: 8, capacity: 3 },
      Van: { base: 12, km: 2.9, min: 0.42, eta: 9, capacity: 7 },
    };
    const markets = {
      Europe: { currency: 'EUR', city: 'Vienna', tax: 0.2, rule: 'GDPR + VAT ready', payment: 'Card, Apple Pay, SEPA' },
      'Middle East': { currency: 'USD', city: 'Dubai', tax: 0.05, rule: 'Local VAT + fleet permits', payment: 'Card, cash, wallet' },
      APAC: { currency: 'USD', city: 'Singapore', tax: 0.08, rule: 'Regional tax + language packs', payment: 'Card, wallet' },
      'United States': { currency: 'USD', city: 'New York', tax: 0.09, rule: 'State tax + tipping flow', payment: 'Card, wallet, tips' },
    };
    const demandMultipliers = {
      Normal: 1,
      Busy: 1.18,
      'Airport Peak': 1.32,
      'Event Surge': 1.55,
    };
    const drivers = [
      { id: 'd1', name: 'Maya N.', car: 'Skoda Octavia', category: 'Standard', rating: 4.91, distance: 1.2, status: 'Available', lat: 48.201, lng: 16.386 },
      { id: 'd2', name: 'Omar K.', car: 'Mercedes Vito', category: 'Van', rating: 4.86, distance: 2.4, status: 'Available', lat: 48.194, lng: 16.358 },
      { id: 'd3', name: 'Lina R.', car: 'Tesla Model 3', category: 'Premium', rating: 4.96, distance: 3.1, status: 'Busy', lat: 48.224, lng: 16.372 },
      { id: 'd4', name: 'Jonas P.', car: 'VW Passat', category: 'Comfort', rating: 4.88, distance: 1.8, status: 'Available', lat: 48.216, lng: 16.331 },
    ];

    const savedRequests = JSON.parse(localStorage.getItem('gk-rides-demo-requests') || '[]').slice(-4);
    let assignedDriverId = '';
    let tripStatus = 'Draft';
    let activeTab = 'customer';
    let rideMap = null;
    let routeLayer = null;
    let pickupMarker = null;
    let dropoffMarker = null;
    let driverLayer = null;
    let routeRequestId = 0;
    let mapResizeObserver = null;

    root.innerHTML = `
      <div class="ride-tabs" role="tablist">
        <button type="button" class="ride-tab active" data-ride-tab="customer">Customer App</button>
        <button type="button" class="ride-tab" data-ride-tab="driver">Driver App</button>
        <button type="button" class="ride-tab" data-ride-tab="ops">Operations Dashboard</button>
        <button type="button" class="ride-tab" data-ride-tab="market">Market Config</button>
      </div>

      <div class="ride-panel active" data-ride-panel="customer">
        <div class="grid-2">
          <div class="stack">
            <div class="grid-2">
              <label>Pickup<select id="ridePickup">${Object.keys(locations).map((item) => `<option>${item}</option>`).join('')}</select></label>
              <label>Drop-off<select id="rideDropoff">${Object.keys(locations)
                .map((item) => `<option ${item === 'City Center' ? 'selected' : ''}>${item}</option>`)
                .join('')}</select></label>
            </div>
            <div class="grid-3">
              <label>Vehicle<select id="rideVehicle">${Object.keys(vehicles).map((item) => `<option>${item}</option>`).join('')}</select></label>
              <label>Demand<select id="rideDemand">${Object.keys(demandMultipliers).map((item) => `<option>${item}</option>`).join('')}</select></label>
              <label>Passengers<input id="ridePassengers" type="number" min="1" max="7" value="2" /></label>
            </div>
            <div class="grid-3">
              <label>Schedule<select id="rideSchedule"><option>Now</option><option>Today 18:00</option><option>Tomorrow 09:00</option></select></label>
              <label>Payment<select id="ridePayment"><option>Card</option><option>Apple Pay</option><option>Cash</option><option>Business Account</option></select></label>
              <label>Promo<input id="ridePromo" placeholder="Try GK10" /></label>
            </div>
            <div class="actions">
              <button type="button" class="demo-btn primary" id="rideRequest">Request Ride</button>
              <button type="button" class="demo-btn" id="rideAssign">Assign Best Driver</button>
              <a href="#" class="demo-btn" data-action="wa">Send via WhatsApp</a>
              <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
            </div>
          </div>
          <div class="ride-map" aria-label="Route preview">
            <div id="rideLeafletMap" class="leaflet-map"></div>
            <div class="map-fallback">
              <div class="route-line"></div>
              <div class="pin pickup">A</div>
              <div class="pin dropoff">B</div>
              <div class="moving-car" id="rideMovingCar">car</div>
            </div>
            <div class="map-label" id="rideMapLabel"></div>
          </div>
        </div>

        <div class="ride-kpi-grid">
          <div class="ride-kpi"><span>Fare</span><strong id="rideFare"></strong><small id="rideBreakdown"></small></div>
          <div class="ride-kpi"><span>Distance</span><strong id="rideDistance"></strong><small id="rideDuration"></small></div>
          <div class="ride-kpi"><span>ETA</span><strong id="rideEta"></strong><small id="rideDriverName"></small></div>
          <div class="ride-kpi"><span>Status</span><strong id="rideStatus"></strong><small id="rideMarketRule"></small></div>
        </div>
      </div>

      <div class="ride-panel" data-ride-panel="driver">
        <div class="grid-2">
          <div class="card">
            <h4>Driver Trip Card</h4>
            <div id="rideDriverCard" class="stack"></div>
            <div class="actions" style="margin-top:10px">
              <button type="button" class="demo-btn" data-status="Accepted">Accept</button>
              <button type="button" class="demo-btn" data-status="Arrived">Arrived</button>
              <button type="button" class="demo-btn" data-status="In Progress">Start Trip</button>
              <button type="button" class="demo-btn primary" data-status="Completed">Complete</button>
            </div>
          </div>
          <div class="card">
            <h4>Trip Lifecycle</h4>
            <div id="rideTimeline" class="timeline"></div>
          </div>
        </div>
      </div>

      <div class="ride-panel" data-ride-panel="ops">
        <div class="ops-grid">
          <div class="ride-kpi"><span>Active Drivers</span><strong id="opsDrivers"></strong><small>Fleet online now</small></div>
          <div class="ride-kpi"><span>Open Trips</span><strong id="opsTrips"></strong><small>Live dispatch queue</small></div>
          <div class="ride-kpi"><span>Avg ETA</span><strong id="opsEta"></strong><small>Current city region</small></div>
          <div class="ride-kpi"><span>Revenue Preview</span><strong id="opsRevenue"></strong><small>Current request</small></div>
        </div>
        <div class="grid-2" style="margin-top:10px">
          <div class="card"><h4>Driver Queue</h4><div id="rideDrivers" class="stack"></div></div>
          <div class="card"><h4>Request Log</h4><div id="rideLog" class="stack"></div></div>
        </div>
      </div>

      <div class="ride-panel" data-ride-panel="market">
        <div class="grid-2">
          <div class="stack">
            <div class="grid-2">
              <label>Market<select id="rideMarket">${Object.keys(markets).map((item) => `<option>${item}</option>`).join('')}</select></label>
              <label>Language<select id="rideLanguage"><option>English</option><option>Arabic</option><option>French</option><option>Spanish</option><option>Portuguese</option><option>Hindi</option><option>Mandarin Chinese</option><option>Albanian</option></select></label>
            </div>
            <div class="card"><h4>Runtime Configuration</h4><div id="rideMarketConfig" class="stack"></div></div>
          </div>
          <div class="card">
            <h4>Production Modules</h4>
            <div class="chips">
              <span class="chip">Customer App</span><span class="chip">Driver App</span><span class="chip">Dispatch Dashboard</span>
              <span class="chip">Stripe / Adyen</span><span class="chip">Mapbox</span><span class="chip">Notifications</span>
              <span class="chip">Fraud Rules</span><span class="chip">Sentry</span><span class="chip">Analytics</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const byId = (id) => root.querySelector(`#${id}`);
    const safe = (value) =>
      String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const format = (value) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: markets[byId('rideMarket').value].currency,
        maximumFractionDigits: 0,
      }).format(value);
    const routeStats = () => {
      const from = locations[byId('ridePickup').value];
      const to = locations[byId('rideDropoff').value];
      const toRad = (value) => (value * Math.PI) / 180;
      const earthKm = 6371;
      const dLat = toRad(to.lat - from.lat);
      const dLng = toRad(to.lng - from.lng);
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
      const directKm = earthKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const km = Math.max(2, Math.round(directKm * 1.28 * 10) / 10);
      return { km, minutes: Math.ceil(km * 2.4 + 6) };
    };
    const selectedDriver = () => drivers.find((driver) => driver.id === assignedDriverId);
    const estimate = () => {
      const stats = routeStats();
      const vehicle = vehicles[byId('rideVehicle').value];
      const market = markets[byId('rideMarket').value];
      const demand = demandMultipliers[byId('rideDemand').value];
      const subtotal = (vehicle.base + vehicle.km * stats.km + vehicle.min * stats.minutes) * demand;
      const discount = byId('ridePromo').value.trim().toUpperCase() === 'GK10' ? subtotal * 0.1 : 0;
      const tax = (subtotal - discount) * market.tax;
      return {
        ...stats,
        subtotal,
        discount,
        tax,
        total: subtotal - discount + tax,
        demand,
      };
    };
    const setTab = (tabName) => {
      activeTab = tabName;
      root.querySelectorAll('[data-ride-tab]').forEach((btn) => btn.classList.toggle('active', btn.dataset.rideTab === activeTab));
      root.querySelectorAll('[data-ride-panel]').forEach((panel) => panel.classList.toggle('active', panel.dataset.ridePanel === activeTab));
      if (activeTab === 'customer') scheduleMapResize();
    };
    const assignBestDriver = () => {
      const category = byId('rideVehicle').value;
      const candidates = drivers
        .filter((driver) => driver.status === 'Available' && (driver.category === category || category === 'Standard'))
        .sort((a, b) => a.distance - b.distance);
      assignedDriverId = (candidates[0] || drivers.find((driver) => driver.status === 'Available') || drivers[0]).id;
      tripStatus = tripStatus === 'Draft' ? 'Driver Assigned' : tripStatus;
      render();
    };
    const saveRequest = () => {
      const current = estimate();
      const request = {
        id: `RIDE-${Date.now().toString().slice(-5)}`,
        route: `${byId('ridePickup').value} -> ${byId('rideDropoff').value}`,
        vehicle: byId('rideVehicle').value,
        total: format(current.total),
      };
      const next = [...savedRequests, request].slice(-4);
      savedRequests.splice(0, savedRequests.length, ...next);
      localStorage.setItem('gk-rides-demo-requests', JSON.stringify(next));
      tripStatus = 'Searching';
      assignBestDriver();
    };
    const markerIcon = (label, className) =>
      window.L?.divIcon({
        className: `ride-map-marker ${className}`,
        html: `<span>${label}</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
    const scheduleMapResize = () => {
      if (!rideMap) return;
      [0, 80, 240, 600].forEach((delay) => {
        setTimeout(() => {
          rideMap.invalidateSize();
        }, delay);
      });
    };
    const initRealMap = () => {
      if (!window.L || !byId('rideLeafletMap')) return false;
      if (!rideMap) {
        rideMap = window.L.map(byId('rideLeafletMap'), {
          zoomControl: false,
          attributionControl: true,
        }).setView([48.2082, 16.3738], 11);
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap',
        }).addTo(rideMap);
        pickupMarker = window.L.marker([48.2082, 16.3738], { icon: markerIcon('A', 'pickup') }).addTo(rideMap);
        dropoffMarker = window.L.marker([48.2082, 16.3738], { icon: markerIcon('B', 'dropoff') }).addTo(rideMap);
        routeLayer = window.L.polyline([], { color: '#d4a95a', weight: 5, opacity: 0.9 }).addTo(rideMap);
        driverLayer = window.L.layerGroup().addTo(rideMap);
        mapResizeObserver = new ResizeObserver(scheduleMapResize);
        mapResizeObserver.observe(root.querySelector('.ride-map'));
        window.addEventListener('resize', scheduleMapResize);
        scheduleMapResize();
      }
      return true;
    };
    const renderMap = () => {
      const pickup = locations[byId('ridePickup').value];
      const dropoff = locations[byId('rideDropoff').value];
      if (initRealMap()) {
        const pickupPoint = [pickup.lat, pickup.lng];
        const dropoffPoint = [dropoff.lat, dropoff.lng];
        pickupMarker.setLatLng(pickupPoint).bindPopup(`Pickup: ${byId('ridePickup').value}`);
        dropoffMarker.setLatLng(dropoffPoint).bindPopup(`Drop-off: ${byId('rideDropoff').value}`);
        routeLayer.setLatLngs([pickupPoint, dropoffPoint]);
        driverLayer.clearLayers();
        drivers.forEach((driver) => {
          const isAssigned = assignedDriverId === driver.id;
          window.L.marker([driver.lat, driver.lng], {
            icon: markerIcon(isAssigned ? '✓' : 'D', isAssigned ? 'driver assigned' : 'driver'),
          })
            .bindPopup(`${driver.name}<br>${driver.car}<br>${isAssigned ? 'Assigned' : driver.status}`)
            .addTo(driverLayer);
        });
        const bounds = window.L.latLngBounds([
          pickupPoint,
          dropoffPoint,
          ...drivers.map((driver) => [driver.lat, driver.lng]),
        ]);
        scheduleMapResize();
        rideMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
        root.querySelector('.map-fallback')?.classList.add('hidden');
        byId('rideMapLabel').textContent = `${markets[byId('rideMarket').value].city} live OpenStreetMap preview`;
        scheduleMapResize();
        const currentRouteRequest = ++routeRequestId;
        fetch(
          `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}?overview=full&geometries=geojson`,
        )
          .then((response) => (response.ok ? response.json() : null))
          .then((data) => {
            if (currentRouteRequest !== routeRequestId) return;
            const route = data?.routes?.[0];
            const coordinates = route?.geometry?.coordinates || [];
            if (!coordinates.length) return;
            routeLayer.setLatLngs(coordinates.map(([lng, lat]) => [lat, lng]));
            scheduleMapResize();
            rideMap.fitBounds(routeLayer.getBounds(), { padding: [30, 30], maxZoom: 13 });
            byId('rideMapLabel').textContent = `${markets[byId('rideMarket').value].city} live route · ${(
              route.distance / 1000
            ).toFixed(1)} km`;
          })
          .catch(() => {});
        return;
      }
      root.querySelector('.pin.pickup').style.left = `${pickup.x}%`;
      root.querySelector('.pin.pickup').style.top = `${pickup.y}%`;
      root.querySelector('.pin.dropoff').style.left = `${dropoff.x}%`;
      root.querySelector('.pin.dropoff').style.top = `${dropoff.y}%`;
      byId('rideMovingCar').style.left = `${(pickup.x + dropoff.x) / 2}%`;
      byId('rideMovingCar').style.top = `${(pickup.y + dropoff.y) / 2}%`;
      byId('rideMapLabel').textContent = `${markets[byId('rideMarket').value].city} route preview`;
    };
    const renderDrivers = () => {
      byId('rideDrivers').innerHTML = drivers
        .map(
          (driver) =>
            `<button type="button" class="driver-card ${assignedDriverId === driver.id ? 'assigned' : ''}" data-driver="${driver.id}">
              <span><strong>${safe(driver.name)}</strong><small>${safe(driver.car)} · ${safe(driver.category)} · ${driver.distance} km</small></span>
              <span>${assignedDriverId === driver.id ? 'Assigned' : safe(driver.status)}</span>
            </button>`,
        )
        .join('');
      root.querySelectorAll('[data-driver]').forEach((btn) => {
        btn.addEventListener('click', () => {
          assignedDriverId = btn.dataset.driver || '';
          tripStatus = 'Driver Assigned';
          render();
        });
      });
    };
    const renderTimeline = () => {
      const steps = ['Draft', 'Searching', 'Driver Assigned', 'Accepted', 'Arrived', 'In Progress', 'Completed'];
      const currentIndex = Math.max(0, steps.indexOf(tripStatus));
      byId('rideTimeline').innerHTML = steps
        .map((step, index) => `<div class="timeline-step ${index <= currentIndex ? 'done' : ''}"><span></span>${step}</div>`)
        .join('');
    };
    const render = () => {
      const current = estimate();
      const market = markets[byId('rideMarket').value];
      const vehicle = vehicles[byId('rideVehicle').value];
      const driver = selectedDriver();
      byId('rideFare').textContent = format(current.total);
      byId('rideBreakdown').textContent = `Base ${format(vehicle.base)} · tax ${Math.round(market.tax * 100)}% · surge x${current.demand}`;
      byId('rideDistance').textContent = `${current.km} km`;
      byId('rideDuration').textContent = `${current.minutes} min estimated trip`;
      byId('rideEta').textContent = driver ? `${Math.ceil(driver.distance * 3 + vehicle.eta)} min` : `${vehicle.eta} min`;
      byId('rideDriverName').textContent = driver ? `${driver.name} · ${driver.car}` : 'No driver assigned';
      byId('rideStatus').textContent = tripStatus;
      byId('rideMarketRule').textContent = market.rule;
      byId('rideDriverCard').innerHTML = driver
        ? `<div class="driver-card assigned"><span><strong>${safe(driver.name)}</strong><small>${safe(driver.car)} · ${driver.rating} rating</small></span><span>${safe(tripStatus)}</span></div>
           <div class="list-row"><span>Route</span><strong>${safe(byId('ridePickup').value)} -> ${safe(byId('rideDropoff').value)}</strong></div>
           <div class="list-row"><span>Fare</span><strong>${format(current.total)}</strong></div>`
        : '<p class="muted">Request or assign a driver to populate the driver app preview.</p>';
      byId('opsDrivers').textContent = String(drivers.filter((driverRow) => driverRow.status === 'Available').length);
      byId('opsTrips').textContent = tripStatus === 'Draft' || tripStatus === 'Completed' ? '0' : '1';
      byId('opsEta').textContent = byId('rideEta').textContent;
      byId('opsRevenue').textContent = format(current.total);
      byId('rideLog').innerHTML = savedRequests.length
        ? savedRequests
            .map((request) => `<div class="list-row"><span>${safe(request.id)} <small>${safe(request.route)}</small></span><strong>${safe(request.total)}</strong></div>`)
            .join('')
        : '<p class="muted">No saved requests yet. Press Request Ride to create one.</p>';
      byId('rideMarketConfig').innerHTML = `
        <div class="list-row"><span>City preset</span><strong>${safe(market.city)}</strong></div>
        <div class="list-row"><span>Currency</span><strong>${safe(market.currency)}</strong></div>
        <div class="list-row"><span>Language</span><strong>${safe(byId('rideLanguage').value)}</strong></div>
        <div class="list-row"><span>Payments</span><strong>${safe(market.payment)}</strong></div>
        <div class="list-row"><span>Compliance</span><strong>${safe(market.rule)}</strong></div>
      `;
      renderMap();
      renderDrivers();
      renderTimeline();
    };

    root.querySelectorAll('[data-ride-tab]').forEach((btn) => btn.addEventListener('click', () => setTab(btn.dataset.rideTab || 'customer')));
    root.querySelector('#rideRequest').addEventListener('click', saveRequest);
    root.querySelector('#rideAssign').addEventListener('click', assignBestDriver);
    root.querySelectorAll('[data-status]').forEach((btn) =>
      btn.addEventListener('click', () => {
        if (!assignedDriverId) assignBestDriver();
        tripStatus = btn.dataset.status || tripStatus;
        render();
      }),
    );
    root.querySelectorAll('select,input').forEach((el) => {
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });

    attachMessageActions(root, () => {
      const current = estimate();
      const driver = selectedDriver();
      return `Ride-Hailing Demo Request\nMarket: ${byId('rideMarket').value}\nLanguage: ${byId('rideLanguage').value}\nVehicle: ${
        byId('rideVehicle').value
      }\nPickup: ${byId('ridePickup').value}\nDrop-off: ${byId('rideDropoff').value}\nSchedule: ${
        byId('rideSchedule').value
      }\nPayment: ${byId('ridePayment').value}\nDistance: ${current.km} km\nFare: ${format(current.total)}\nStatus: ${tripStatus}\nDriver: ${
        driver ? `${driver.name} - ${driver.car}` : 'Not assigned'
      }`;
    });
    render();
  }

  function renderDentalWidget(root) {
    const treatments = [
      { name: 'Checkup', estimate: 80 },
      { name: 'Whitening', estimate: 220 },
      { name: 'Implant Consultation', estimate: 150 },
      { name: 'Orthodontic Review', estimate: 120 },
    ];
    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="dentalTreatment">${treatments.map((item) => `<option value="${item.name}">${item.name}</option>`).join('')}</select>
          <select id="dentalUrgency"><option>Routine</option><option>Soon</option><option>Emergency</option></select>
          <input id="dentalName" placeholder="Patient Name" />
        </div>
        <div class="card">Estimated from: <strong id="dentalEstimate"></strong></div>
        <div class="slot-wrap" id="dentalSlots"></div>
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;
    const treatment = root.querySelector('#dentalTreatment');
    const urgency = root.querySelector('#dentalUrgency');
    const estimate = root.querySelector('#dentalEstimate');
    const slots = root.querySelector('#dentalSlots');
    let selectedSlot = '';
    const recalc = () => {
      const row = treatments.find((item) => item.name === treatment.value);
      estimate.textContent = money(row?.estimate || 0);
    };
    treatment.addEventListener('change', recalc);
    slots.innerHTML = ['09:30', '11:30', '14:30', '17:00']
      .map((time) => `<button class="slot" data-slot="${time}">${time}</button>`)
      .join('');
    slots.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot || '';
        slots.querySelectorAll('.slot').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    attachMessageActions(root, () => {
      return `Dental Demo Request\nPatient: ${root.querySelector('#dentalName').value || '-'}\nTreatment: ${
        treatment.value
      }\nUrgency: ${urgency.value}\nSlot: ${selectedSlot || 'Not selected'}\nEstimate: ${estimate.textContent}`;
    });
    recalc();
  }

  function renderConstructionWidget(root) {
    const baseRates = {
      Renovation: 850,
      'New Build': 1400,
      Interior: 620,
      Outdoor: 470,
    };

    root.innerHTML = `
      <div class="stack">
        <div class="grid-3">
          <select id="consType">${Object.keys(baseRates).map((item) => `<option>${item}</option>`).join('')}</select>
          <select id="consSize"><option value="40">Small (40 m²)</option><option value="90">Medium (90 m²)</option><option value="160">Large (160 m²)</option></select>
          <select id="consTimeline"><option>1-2 months</option><option>2-4 months</option><option>4+ months</option></select>
        </div>
        <div class="card">Rough estimate: <strong id="consEstimate"></strong></div>
        <input id="consCompany" placeholder="Company / Owner" />
        <div class="actions">
          <a href="#" class="demo-btn primary" data-action="wa">Send via WhatsApp</a>
          <a href="#" class="demo-btn" data-action="mail">Send via Email</a>
        </div>
      </div>
    `;

    const type = root.querySelector('#consType');
    const size = root.querySelector('#consSize');
    const timeline = root.querySelector('#consTimeline');
    const estimate = root.querySelector('#consEstimate');

    const recalc = () => {
      const rate = baseRates[type.value];
      const sqm = Number(size.value);
      estimate.textContent = money(rate * sqm);
    };

    [type, size].forEach((el) => el.addEventListener('change', recalc));
    attachMessageActions(root, () => {
      return `Construction Demo Request\nCompany: ${root.querySelector('#consCompany').value || '-'}\nProject: ${type.value}\nSize: ${
        size.options[size.selectedIndex].text
      }\nTimeline: ${timeline.value}\nEstimate: ${estimate.textContent}`;
    });
    recalc();
  }

  function boot() {
    const slug = document.body.dataset.template;
    const openBuilderOnLoad = new URLSearchParams(window.location.search).get('builder') === 'open';
    const config = demoConfigs[slug];
    if (!config) {
      document.body.innerHTML = '<div class="page-wrap"><p>Unknown demo template.</p></div>';
      return;
    }
    setupTemplate(config, slug, openBuilderOnLoad);
  }

  window.addEventListener('DOMContentLoaded', boot);
})();

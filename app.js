const ENQUIRY_ENDPOINT = null; // Configure with your Formspree / Netlify / backend endpoint when deploying live
const STORAGE_KEY = 'jez_explored_zones_v2';

const ZONES = [
  {
    id: 'evr',
    short: 'EVR',
    code: 'Department 01 • EVR',
    name: 'Experience Virtual Reality (EVR)',
    subtitle: 'Step into extraordinary worlds beyond Earth.',
    accent: '#F59E0B',
    cohort: 'Immersive VR Station',
    duration: 'Guided Rotation',
    badge: 'assets/badges/badge-evr.webp',
    mascot: null,
    mascotName: 'EVR Experience Note',
    speech:
      '“Welcome to EVR! Get ready to step into extraordinary worlds beyond Earth through immersive virtual reality. This experience page is still under development, so stay tuned for more coming soon!”',
    description:
      'Explorers step into virtual spacewalks, microgravity environments, and orbital/lunar previews—building spatial intuition before or alongside hands-on zone missions.',
    objectives: ['Microgravity & orbital orientation', 'Spacewalk safety awareness', 'Visualising Moon & space stations'],
    activities: [
      'Immersive virtual reality missions',
      'Spacewalks and microgravity experiences',
      'Explore the Moon, space stations and beyond',
      'Discover and imagine future missions'
    ],
    leaflet: null
  },
  {
    id: 'z0',
    short: 'Zone 0',
    code: 'Department 02 • Zone 0 (GMG)',
    name: 'The Hive: Genesis Mission Gateway',
    subtitle: 'Welcome, Fit-to-Fly Readiness & 2035 Lunar Briefing',
    accent: '#3B82F6',
    cohort: 'Up to 90 Children / Session',
    duration: '25 Minutes',
    badge: 'assets/badges/badge-z0.webp',
    mascot: 'assets/mascots/mascot-z0.webp',
    mascotName: 'GMG Guide • The Hive',
    speech:
      '“Welcome to Zone 0 – The Hive! This is where every great mission begins. My team is busy preparing your immersive adventure, so stay tuned for more exciting mission content coming soon!”',
    description:
      'The gateway into JEZ. Explorers arrive, receive their Titans Space Industries introduction, complete Fit-to-Fly readiness, and experience a virtual Earth-to-Moon journey. Mission Scenario Gist: An urgent message from our future 2035 lunar settlement explains that its success depends on four critical missions—and the Junior Exploration Crew must work together across the JEZ zones to make it happen.',
    objectives: ['Mission readiness & safe teamwork', 'Systems thinking across squads', 'Earth-to-Moon mission orientation'],
    activities: [
      'Welcome & TSI introduction',
      'Fit-to-Fly mission readiness',
      'Virtual journey from Earth to Moon',
      'Mission briefing & team formation'
    ],
    leaflet: 'assets/leaflets/leaflet-z0.webp'
  },
  {
    id: 'z1',
    short: 'Zone 1',
    code: 'Department 03 • Zone 1 (SETSI)',
    name: 'Space Engineering, Technology, Science & Innovation',
    subtitle: 'Robotics & Engineering Dome Experience',
    accent: '#EF4444',
    cohort: '30 Children (Parallel Teams)',
    duration: '30 Minutes / Batch',
    badge: 'assets/badges/badge-z1.webp',
    mascot: 'assets/mascots/mascot-z1.webp',
    mascotName: 'SETSI Explorer Bot',
    speech:
      '“Welcome to Zone 1 – SETSI! Get ready to explore engineering, technology, science, and innovation. My team is working hard behind the scenes, so stay tuned for more hands-on mission details coming soon!”',
    description:
      'Inside the Robotics & Engineering Dome, teams rotate through three concurrent challenges—programming rovers, operating robotic arms for resource collection, and connecting solar-power stations.',
    objectives: ['Robotics, coding & sensor navigation', 'Solar energy & power systems', 'Applied engineering problem-solving'],
    activities: [
      'Rover Navigation: program & avoid obstacles',
      'Resource Collection: robotic arms & ISRU samples',
      'Solar-Power Station: assemble & connect arrays',
      'Explore, collect, power & build lunar support'
    ],
    leaflet: 'assets/leaflets/leaflet-z1.webp'
  },
  {
    id: 'z2',
    short: 'Zone 2',
    code: 'Department 04 • Zone 2 (MOC)',
    name: 'Mission Operations & Communications',
    subtitle: 'Mission Control & Communications Experience',
    accent: '#0EA5E9',
    cohort: 'Up to 30 Children / Session',
    duration: '~25 Minutes',
    badge: 'assets/badges/badge-z2.webp',
    mascot: 'assets/mascots/mascot-z2.webp',
    mascotName: 'MOC Comms Specialist',
    speech:
      '“Welcome to Zone 2 – MOC! Here you’ll discover mission operations, communications, and teamwork in action. My team is building this immersive experience now, so stay tuned for more coming soon!”',
    description:
      'Young mission controllers monitor simulated lunar systems, identify faults, assess priorities, and practice structured radio-style crew communications.',
    objectives: ['Structured radio communications', 'Fault diagnosis & technical reasoning', 'Calm team coordination under pressure'],
    activities: [
      'Identify a simulated system fault',
      'Interpret visual status cues',
      'Practice clear radio-style exchanges',
      'Confirm messages & report team readiness'
    ],
    leaflet: 'assets/leaflets/leaflet-z2.webp'
  },
  {
    id: 'z3',
    short: 'Zone 3',
    code: 'Department 05 • Zone 3 (GPBE)',
    name: 'Growing Plants Beyond Earth',
    subtitle: 'Connecting with AGORA Terra Nova • Regolith Rangers',
    accent: '#10B981',
    cohort: '~3 Teams of 5',
    duration: '25 Minutes',
    badge: 'assets/badges/badge-z3.webp',
    mascot: 'assets/mascots/mascot-z3.webp',
    mascotName: 'GPBE Agronomist',
    speech:
      '“Welcome to Zone 3 – GPBE! This is where we explore how plants can grow beyond Earth and help support life in space. My team is preparing more exciting content for you, so stay tuned!”',
    description:
      'Explorers act as Mission Agronomists—comparing Earth compost, lunar regolith simulant, and Martian regolith simulant, planting fast-germinating seeds, and exploring child-safe Aqua Filtration.',
    objectives: ['Space biology & closed-loop agriculture', 'Water filtration, recovery & reuse', 'Connecting space sustainability to Earth'],
    activities: [
      'Compare Earth, Lunar & Martian regolith simulants',
      'Make a prediction & plant fast-germinating seeds',
      'Aqua Filtration: water recovery & reuse',
      'Discover sustainable lunar food systems'
    ],
    leaflet: 'assets/leaflets/leaflet-z3.webp'
  },
  {
    id: 'z4',
    short: 'Zone 4',
    code: 'Department 06 • Zone 4 (MBM)',
    name: 'Mission: Build the Moonbase',
    subtitle: 'Lunar Habitat Design & Sustainable Settlement',
    accent: '#8B5CF6',
    cohort: 'Team Construction Lab',
    duration: '25 Minutes',
    badge: 'assets/badges/badge-z4.webp',
    mascot: 'assets/mascots/mascot-z4.webp',
    mascotName: 'MBM Habitat Architect',
    speech:
      '“Welcome to Zone 4 – MBM! Here you’ll discover how we can design and build habitats for life on the Moon. My team is still creating this immersive mission page, so stay tuned for more coming soon!”',
    description:
      'Teams design and assemble modular lunar habitats using simulated lunar resources, balancing structural strength, life support, and sustainable settlement planning.',
    objectives: ['Lunar habitat architecture & geometry', 'Life-support & environmental integration', 'Sustainable settlement planning'],
    activities: [
      'Lunar habitat design & construction',
      'Simulated lunar resources',
      'Life support & habitat systems',
      'Sustainable lunar settlement planning'
    ],
    leaflet: null
  },
  {
    id: 'aid',
    short: 'AID',
    code: 'Department 07 • AID',
    name: 'Astronaut Inspiration & Discovery',
    subtitle: 'Astronaut, ASCAN & Spacesuit Encounter',
    accent: '#F59E0B',
    cohort: '30 Children / Rotation',
    duration: '25 Minutes',
    badge: 'assets/badges/badge-aid.webp',
    mascot: 'assets/mascots/mascot-aid.webp',
    mascotName: 'AID Spacefarer Guide',
    speech:
      '“Welcome to AID! I’m here to help you discover the world of astronauts, spacesuits, and future space careers. My team is preparing more inspiring content for you, so stay tuned!”',
    description:
      'An inspirational encounter where explorers meet an astronaut, ASCAN, or trained space representative, examine spacesuit features up close, and explore diverse aerospace careers.',
    objectives: ['Human spaceflight & spacesuit life support', 'Direct Q&A with space professionals', 'Discovering careers across space'],
    activities: [
      'Meet an astronaut, ASCAN or space representative',
      'Explore a spacesuit or approved replica up close',
      'Hear about astronaut training & mission life',
      'Connect JEZ missions to future space careers'
    ],
    leaflet: 'assets/leaflets/leaflet-aid.webp'
  }
];

const BRIEFING_STEPS = [
  {
    title: 'What Is the Junior Exploration Zone (JEZ)?',
    body: 'JEZ is an immersive space-exploration experience at SEF Qatar 2027 designed specifically for young explorers aged 8–14. Instead of passive exhibits, participants step into hands-on aerospace, engineering, life-support, and mission-control challenges.'
  },
  {
    title: 'What Titans Space Industries Represents',
    body: 'Titans Space Industries Inc. (TSI) envisions a commercial aerospace future centered on reusable spaceplanes, runway-to-orbit transportation, orbital operations, and sustainable human exploration—inspiring the next generation of engineers and explorers.'
  },
  {
    title: 'Targeting Future 2035 Lunar Missions',
    body: 'JEZ connects SEF Qatar 2027 to humanity’s upcoming 2035 lunar and orbital missions. Inside Zone 0 (The Hive), explorers receive their mission briefing and work together to solve the real engineering, communications, agriculture, and habitat challenges needed beyond Earth.'
  },
  {
    title: 'Why the Seven Zones Are Connected',
    body: 'No single discipline can run a space mission alone. From virtual orientation (EVR) and Fit-to-Fly briefing (Zone 0) to robotics (Zone 1), Mission Control (Zone 2), plant science (Zone 3), habitat design (Zone 4), and astronaut mentoring (AID), every squad contributes one essential piece.'
  },
  {
    title: 'What Explorers Will Experience',
    body: 'Each 25–30 minute zone rotation immerses teams in practical problem-solving: navigating rovers, diagnosing live telemetry faults, testing lunar regolith and Aqua Filtration, building modular Moonbase domes, and earning collectible zone badges plus the Graduation Patch.'
  },
  {
    title: 'What Participants Can Learn',
    body: 'Children build confidence in systems thinking, robotics, sustainability, and calm team communication—while parents, schools, and partners see a structured, credible STEM pathway extending year-round through Layer 5.'
  }
];

const OUTCOMES = [
  {
    title: 'Systems Thinking',
    intro: 'Understanding how every subsystem in a space mission depends on the others.',
    zones: 'Connected across Zone 0 (GMG), Zone 2 (MOC), and Zone 4 (MBM)',
    detail: 'Young explorers see firsthand that power generation, radio communications, food systems, and habitat shielding must work together—just as in real commercial spaceflight operations.',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.5-6.5l-2.8 2.8m-5.4 5.4l-2.8 2.8m0-11l2.8 2.8m5.4 5.4l2.8 2.8"/></svg>'
  },
  {
    title: 'Robotics & Energy',
    intro: 'Programming autonomous rovers, robotic arms, and solar power arrays.',
    zones: 'Anchored in Zone 1 (SETSI)',
    detail: 'Participants practice spatial logic, sensor-guided rover navigation, resource collection challenges, and renewable solar-power assembly in parallel 30-minute engineering sessions.',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="10" rx="2"/><circle cx="9" cy="13" r="1.5"/><circle cx="15" cy="13" r="1.5"/><path d="M12 2v6"/></svg>'
  },
  {
    title: 'Sustainability',
    intro: 'Closed-loop life support, water stewardship, and growing food beyond Earth.',
    zones: 'Anchored in Zone 3 (GPBE) • AGORA Terra Nova',
    detail: 'By comparing Earth compost with lunar and Martian regolith simulants and testing child-safe Aqua Filtration, students connect lunar survival with environmental stewardship on Earth.',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
  },
  {
    title: 'Human Factors',
    intro: 'Structured communication, calm fault diagnosis, and aerospace career awareness.',
    zones: 'Anchored in Zone 2 (MOC) & AID',
    detail: 'Explorers learn why clear radio protocol, active listening, and collaborative leadership are just as critical to mission success as spacecraft hardware.',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
  }
];

const LAYER5_STAGES = [
  { num: '01', title: 'Activate Mission Passport', desc: 'Following the three-day SEF Qatar 2027 event, explorers use their JEZ Mission Passport to unlock the year-round Layer 5 journey.' },
  { num: '02', title: 'Learn Cosmic Curriculum', desc: 'Age-appropriate missions, badges, and learning credits delivered across online and offline formats for continued discovery.' },
  { num: '03', title: 'Schools & Communities', desc: 'JEZ missions, hands-on kits, space clubs, pop-up events, and national challenges integrated into local communities.' },
  { num: '04', title: 'Connect Partner Ecosystems', desc: 'Collaborating with existing schools, universities, museums, science centres, and national STEM initiatives without duplicating effort.' },
  { num: '05', title: 'Next Generation Astronauts', desc: 'Year-round inspiration featuring virtual astronaut/ASCAN visits, career talks, challenges, and ongoing mentoring.' },
  { num: '06', title: 'Return to SEF', desc: 'Participants showcase their year-round projects, receive recognition, and step into the next mission cycle at future SEF gatherings.' }
];

const FAQS = [
  { cat: 'families', q: 'Who is the Junior Exploration Zone (JEZ) designed for?', a: 'JEZ is designed for young explorers aged 8–14, welcoming both school cohorts and visiting families at SEF Qatar 2027.' },
  { cat: 'families', q: 'How long does each zone experience take?', a: 'Core zone sessions run approximately 25–30 minutes per rotation (for example, 25 minutes in Zone 0, Zone 2, Zone 3, and AID; 30 minutes per batch in Zone 1 SETSI).' },
  { cat: 'families', q: 'What do explorers receive at the end of their journey?', a: 'Explorers collect mission stamps/badges across the seven zones and earn the official SEF Qatar 2027 Graduation Patch ("Mission Accomplished") upon completing their journey.' },
  { cat: 'schools', q: 'How many students can participate in a school cohort?', a: 'Zone 0 (The Hive) accommodates up to 90 children per briefing session before splitting into smaller ~30-child rotations (or teams of ~5 in Zone 3 GPBE) across the active zones.' },
  { cat: 'schools', q: 'How does JEZ connect to year-round school learning?', a: 'Through Layer 5 (JEZ Beyond SEF), schools and educators can connect the festival experience to ongoing Cosmic Curriculum missions, kits, clubs, and partner STEM ecosystems.' },
  { cat: 'schools', q: 'How are ticketing, transport, or exact session schedules confirmed?', a: 'Operational scheduling, school cohort slots, and visitor registration details are coordinated directly through the SEF Qatar 2027 / JEZ team. Please submit an enquiry below to receive confirmed operational updates.' },
  { cat: 'partners', q: 'How can organisations sponsor or partner with JEZ?', a: 'Partners can support via Financial Sponsorship, Equipment & AV Support, In-Kind Support (such as spacesuit replicas or STEM materials), Technical Expertise, or Educational Partnerships.' },
  { cat: 'partners', q: 'What recognition do JEZ partners receive?', a: 'Subject to official SEF partnership approval, recognition may include zone association, acknowledgment in selected JEZ and SEF materials, on-site branding, and recognition of donated equipment or expertise.' }
];

let activeZoneIdx = 1; // Default to Zone 0 The Hive
let exploredSet = new Set();

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) exploredSet = new Set(JSON.parse(raw));
  } catch {
    exploredSet = new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...exploredSet]));
  } catch {
    // ignore storage quota errors
  }
}

function updateProgressUI() {
  const count = exploredSet.size;
  const pct = Math.round((count / ZONES.length) * 100);
  document.getElementById('progressCountText').textContent = `${count} / ${ZONES.length} Explored`;
  document.getElementById('progressFillBar').style.width = `${pct}%`;
  document.getElementById('completionBanner').hidden = count < ZONES.length;

  // Sync Passport Preview stamps
  const stampsEl = document.getElementById('passportStamps');
  if (stampsEl) {
    stampsEl.innerHTML = ZONES.map((z) => {
      const done = exploredSet.has(z.id);
      return `<div class="stamp-slot ${done ? 'is-stamped' : ''}" title="${z.short}: ${done ? 'Explored' : 'Pending'}">
        <img src="${z.badge}" alt="${z.short} Stamp" loading="lazy" />
      </div>`;
    }).join('');
    document.getElementById('passportProgressLabel').textContent = `${count} of ${ZONES.length} Zone Stamps Collected (Preview)`;
  }
}

function renderZoneCards() {
  const grid = document.getElementById('zoneCardsGrid');
  grid.innerHTML = ZONES.map((z, idx) => {
    const isActive = idx === activeZoneIdx;
    const isDone = exploredSet.has(z.id);
    return `
      <button type="button" role="tab" aria-selected="${isActive}" class="zone-selector-card ${isActive ? 'is-active' : ''}" style="--zone-accent:${z.accent};" data-zidx="${idx}">
        ${isDone ? '<span class="explored-tick" aria-label="Explored">✓</span>' : ''}
        <img src="${z.badge}" alt="${z.short} Badge" width="60" height="60" loading="lazy" />
        <strong>${z.short}</strong>
        <small>${z.duration}</small>
        <span class="zone-hover-popup" role="tooltip">
          <span class="zone-hover-popup__title">${z.name}</span>
          <span class="zone-hover-popup__desc">${z.subtitle}</span>
          <span class="zone-hover-popup__meta">${z.cohort} • ${isDone ? 'Explored ✓' : 'Click to inspect'}</span>
        </span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.zone-selector-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeZoneIdx = Number(btn.dataset.zidx);
      renderZoneCards();
      renderZoneDetail();
    });
  });
}

function renderZoneDetail() {
  const z = ZONES[activeZoneIdx];
  const panel = document.getElementById('zoneDetailPanel');
  const isDone = exploredSet.has(z.id);
  panel.style.setProperty('--zone-accent', z.accent);

  const objHtml = z.objectives.map((o) => `<span class="chip">${o}</span>`).join('');
  const actHtml = z.activities.map((a) => `<li>${a}</li>`).join('');
  const leafletBtn = z.leaflet
    ? `<button type="button" class="btn btn--ghost btn--sm" data-lightbox="${z.leaflet}" data-caption="${z.name} — Official Activity Brief">View Activity Brief ↗</button>`
    : '';
  const mascotVisual = z.mascot
    ? `<img src="${z.mascot}" alt="${z.mascotName}" width="205" height="270" loading="lazy" />`
    : `<img src="${z.badge}" alt="${z.name} Badge" style="width:155px;border-radius:50%;" width="155" height="155" loading="lazy" />`;

  panel.innerHTML = `
    <div>
      <div class="zone-detail__top">
        <span class="mono-tag" style="color:${z.accent};">${z.code}</span>
        <div class="zone-nav-arrows">
          <button type="button" class="hud-btn" id="prevZoneBtn">← Previous</button>
          <button type="button" class="hud-btn" id="nextZoneBtn">Next →</button>
        </div>
      </div>
      <h3>${z.name}</h3>
      <p style="color:#fff;font-weight:500;">${z.subtitle}</p>
      <p>${z.description}</p>
      <div class="zone-meta-chips">
        <span class="chip">${z.cohort}</span>
        <span class="chip">${z.duration}</span>
        ${objHtml}
      </div>
      <ul class="zone-activities-list">${actHtml}</ul>
      <div class="zone-detail__actions">
        <button type="button" class="btn ${isDone ? 'btn--ghost' : 'btn--primary'} btn--sm" id="toggleExploredBtn">
          ${isDone ? '✓ Marked as Explored (Undo)' : 'Mark Zone as Explored'}
        </button>
        ${leafletBtn}
      </div>
    </div>
    <div class="mascot-stage">
      ${mascotVisual}
      <div class="mascot-quote">
        <strong>${z.mascotName}</strong>
        <span>${z.speech}</span>
      </div>
    </div>
  `;

  document.getElementById('prevZoneBtn').addEventListener('click', () => {
    activeZoneIdx = (activeZoneIdx - 1 + ZONES.length) % ZONES.length;
    renderZoneCards();
    renderZoneDetail();
  });
  document.getElementById('nextZoneBtn').addEventListener('click', () => {
    activeZoneIdx = (activeZoneIdx + 1) % ZONES.length;
    renderZoneCards();
    renderZoneDetail();
  });
  document.getElementById('toggleExploredBtn').addEventListener('click', () => {
    if (exploredSet.has(z.id)) exploredSet.delete(z.id);
    else exploredSet.add(z.id);
    saveProgress();
    renderZoneCards();
    renderZoneDetail();
    updateProgressUI();
  });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof window.gsap !== 'undefined') {
    gsap.fromTo(panel, { opacity: 0.4, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
  bindLightbox(panel);
}

function initBriefingModal() {
  const modal = document.getElementById('briefingModal');
  const body = document.getElementById('briefingBody');
  const stepTag = document.getElementById('briefingStepTag');
  const fill = document.getElementById('briefingProgressFill');
  const backBtn = document.getElementById('briefingBackBtn');
  const nextBtn = document.getElementById('briefingNextBtn');
  let step = 0;

  const renderStep = () => {
    const item = BRIEFING_STEPS[step];
    stepTag.textContent = `Step 0${step + 1} of 0${BRIEFING_STEPS.length}`;
    fill.style.width = `${((step + 1) / BRIEFING_STEPS.length) * 100}%`;
    body.innerHTML = `<h3 id="briefingTitle">${item.title}</h3><p style="font-size:1.02rem;">${item.body}</p>`;
    backBtn.disabled = step === 0;
    nextBtn.textContent = step === BRIEFING_STEPS.length - 1 ? 'Start Exploring Zones →' : 'Next Step →';
  };

  const open = () => {
    step = 0;
    renderStep();
    modal.hidden = false;
  };
  const close = () => { modal.hidden = true; };

  ['openBriefingBtn', 'heroBriefingBtn', 'panelBriefingBtn', 'missionBriefingTrigger'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', open);
  });
  document.getElementById('skipBriefingBtn').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

  backBtn.addEventListener('click', () => {
    if (step > 0) { step--; renderStep(); }
  });
  nextBtn.addEventListener('click', () => {
    if (step < BRIEFING_STEPS.length - 1) {
      step++;
      renderStep();
    } else {
      close();
      document.getElementById('zones')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

function initOutcomes() {
  const grid = document.getElementById('outcomesGrid');
  grid.innerHTML = OUTCOMES.map((o, idx) => `
    <article class="outcome-card">
      <div class="outcome-card__head">
        <div>
          <span class="mono-tag">${o.zones}</span>
          <h3>${o.title}</h3>
        </div>
        <div class="outcome-icon" aria-hidden="true">${o.icon}</div>
      </div>
      <p>${o.intro}</p>
      <button type="button" class="btn-link" aria-expanded="false" data-outcome="${idx}">Learn More ↓</button>
      <div class="outcome-details" id="outcome-det-${idx}" hidden>${o.detail}</div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-outcome]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.outcome;
      const det = document.getElementById(`outcome-det-${idx}`);
      const open = !det.hidden;
      det.hidden = open;
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? 'Learn More ↓' : 'Show Less ↑';
    });
  });
}

function initLayer5() {
  const grid = document.getElementById('layer5Roadmap');
  const bar = document.getElementById('roadmapDetailBar');
  let active = 0;

  const render = () => {
    grid.innerHTML = LAYER5_STAGES.map((s, idx) => `
      <button type="button" class="roadmap-stage ${idx === active ? 'is-active' : ''}" data-l5="${idx}">
        <span>Stage ${s.num}</span>
        <strong>${s.title}</strong>
      </button>
    `).join('');
    const cur = LAYER5_STAGES[active];
    bar.innerHTML = `<span class="mono-tag">Stage ${cur.num} • Layer 5 Beyond SEF</span><h3 style="color:#fff;margin:0.3rem 0;">${cur.title}</h3><p style="margin:0;">${cur.desc}</p>`;
    grid.querySelectorAll('[data-l5]').forEach((b) => {
      b.addEventListener('click', () => { active = Number(b.dataset.l5); render(); });
    });
  };
  render();
}

function initFAQ() {
  const list = document.getElementById('faqList');
  let filter = 'all';

  const render = () => {
    const items = filter === 'all' ? FAQS : FAQS.filter((f) => f.cat === filter);
    list.innerHTML = items.map((f, i) => `
      <div class="faq-item">
        <button type="button" class="faq-q" aria-expanded="false" data-faq="${i}">
          <span>${f.q}</span>
          <span>+</span>
        </button>
        <div class="faq-a" id="faq-a-${i}" hidden>${f.a}</div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ans = document.getElementById(`faq-a-${btn.dataset.faq}`);
        const open = !ans.hidden;
        ans.hidden = open;
        btn.setAttribute('aria-expanded', String(!open));
        btn.lastElementChild.textContent = open ? '+' : '−';
      });
    });
  };

  document.querySelectorAll('[data-faq-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-faq-filter]').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      filter = pill.dataset.faqFilter;
      render();
    });
  });
  render();
}

function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  const statusEl = document.getElementById('enqStatus');
  const submitBtn = document.getElementById('enqSubmitBtn');

  document.querySelectorAll('[data-enquiry-preset]').forEach((link) => {
    link.addEventListener('click', () => {
      document.getElementById('enqCategory').value = link.dataset.enquiryPreset;
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cat = form.category.value.trim();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    document.getElementById('errCategory').textContent = cat ? '' : 'Please select an enquiry category.';
    document.getElementById('errName').textContent = name ? '' : 'Please enter your name or organisation.';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById('errEmail').textContent = emailOk ? '' : 'Please enter a valid email address.';
    document.getElementById('errMessage').textContent = msg.length >= 10 ? '' : 'Please enter at least 10 characters.';

    if (!cat || !name || !emailOk || msg.length < 10) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Preparing Enquiry…';
    statusEl.hidden = true;

    if (ENQUIRY_ENDPOINT) {
      try {
        const res = await fetch(ENQUIRY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category: cat, name, email, message: msg })
        });
        if (!res.ok) throw new Error('Submission failed');
        statusEl.hidden = false;
        statusEl.innerHTML = '<strong>Enquiry Sent:</strong> Thank you—your message has been submitted to the JEZ team.';
        form.reset();
      } catch {
        statusEl.hidden = false;
        statusEl.innerHTML = '<strong>Error:</strong> Unable to submit to the configured endpoint. Please use the email draft option below.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Prepare Email Enquiry';
      }
      return;
    }

    // Genuine email-based fallback (never fakes server delivery)
    const subject = encodeURIComponent(`[JEZ SEF Qatar 2027] ${cat} — ${name}`);
    const body = encodeURIComponent(`Category: ${cat}\nName / Organisation: ${name}\nReply Email: ${email}\n\nMessage:\n${msg}`);
    const mailtoHref = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = mailtoHref;

    statusEl.hidden = false;
    statusEl.innerHTML = `
      <strong>Email Draft Prepared (No Backend Connected):</strong> Your email client was triggered with your enquiry details. If it did not open automatically, <a href="${mailtoHref}" style="text-decoration:underline;color:#7dd3fc;">click here to open your email draft</a>.
    `;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Prepare Email Enquiry';
  });
}

function bindLightbox(scope = document) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  scope.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.lightbox;
      img.alt = btn.dataset.caption || 'JEZ Visual';
      cap.textContent = btn.dataset.caption || '';
      lb.hidden = false;
    });
  });
}

function initNavAndScroll() {
  const bar = document.getElementById('scrollProgressBar');
  const topBtn = document.getElementById('backToTopBtn');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onScroll = () => {
    const sy = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, sy / max) : 0})`;
    topBtn.hidden = sy < 480;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  menuToggle.addEventListener('click', () => {
    const open = !mobileNav.hidden;
    mobileNav.hidden = open;
    menuToggle.setAttribute('aria-expanded', String(!open));
  });
  mobileNav.querySelectorAll('[data-close-mobile]').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section highlight
  const navLinks = document.querySelectorAll('.nav-link');
  const secObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === id));
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  document.querySelectorAll('[data-section]').forEach((s) => secObserver.observe(s));

  // Lightbox close
  const lb = document.getElementById('lightbox');
  const closeLb = () => { lb.hidden = true; };
  document.getElementById('lightboxClose').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lb.hidden) closeLb();
      const bm = document.getElementById('briefingModal');
      if (bm && !bm.hidden) bm.hidden = true;
    }
  });
  bindLightbox(document);

  // Starfield
  const canvas = document.getElementById('starfieldCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const count = window.innerWidth < 768 ? 50 : 110;
    let stars = [];
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.65 + 0.2,
        s: Math.random() * 0.14 + 0.03
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const st of stars) {
        ctx.fillStyle = `rgba(226, 232, 240, ${st.a})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduced) {
          st.y -= st.s;
          if (st.y < 0) st.y = canvas.height;
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
  }

  // Lenis + GSAP original smooth scroll choreography
  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4
    });
    if (typeof window.ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // Smooth anchor navigation via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      }
    });
  });

  if (!reduced && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Staggered Hero entrance
    gsap.from('[data-hero-in]', {
      y: 22,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Subtle atmospheric scroll parallax in Hero
    gsap.to('.hero__logo-spotlight', {
      y: -28,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.spaceplane-hero-svg', {
      y: -45,
      x: 28,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.earth-limb', {
      y: 35,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Smooth non-disappearing progressive section reveals
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      );
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  renderZoneCards();
  renderZoneDetail();
  updateProgressUI();

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    exploredSet.clear();
    saveProgress();
    renderZoneCards();
    renderZoneDetail();
    updateProgressUI();
  });

  initBriefingModal();
  initOutcomes();
  initLayer5();
  initFAQ();
  initEnquiryForm();
  initNavAndScroll();
});

const ZONES_LIST = [
  {
    id: 'evr',
    code: '01 / EVR',
    name: 'Experience Virtual Reality (EVR)',
    subtitle: 'Step into extraordinary worlds beyond Earth.',
    accent: '#F59E0B',
    cohort: 'Immersive VR Station',
    duration: 'Guided Rotation',
    badge: 'assets/badges/badge-evr.webp',
    mascot: null,
    mascotName: 'EVR Mission Guide',
    speech:
      '“Welcome to EVR! Get ready to step into extraordinary worlds beyond Earth through immersive virtual reality. This experience page is still under development, so stay tuned for more coming soon!”',
    description:
      'Children experience spacewalks, microgravity environments, and virtual journeys to the Moon and orbital stations—sparking imagination alongside hands-on zone missions.',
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
    code: '02 / ZONE 0 • GMG',
    name: 'The Hive: Genesis Mission Gateway',
    subtitle: 'Welcome, Mission Readiness & Lunar Mission Briefing',
    accent: '#3B82F6',
    cohort: 'Up to 90 Children / Session',
    duration: '25 Minutes',
    badge: 'assets/badges/badge-z0.webp',
    mascot: 'assets/mascots/mascot-z0.webp',
    mascotName: 'GMG Mascot • The Hive',
    speech:
      '“Welcome to Zone 0 – The Hive! This is where every great mission begins. My team is busy preparing your immersive adventure, so stay tuned for more exciting mission content coming soon!”',
    description:
      'The gateway into the entire JEZ mission. Children arrive, complete Fit-to-Fly readiness, experience a virtual Earth-to-Moon journey, and receive their Titania Lunar 2125 briefing.',
    activities: [
      'Welcome & Titans Space Industries introduction',
      'Fit-to-Fly mission readiness & team formation',
      'Immersive Earth-to-Moon virtual journey',
      'Titania Lunar 2125 mission briefing & deployment'
    ],
    leaflet: 'assets/leaflets/leaflet-z0.webp'
  },
  {
    id: 'z1',
    code: '03 / ZONE 1 • SETSI',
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
      'A Robotics & Engineering Dome experience where teams design, program, and test systems that support life on the Moon across three concurrent engineering challenges.',
    activities: [
      'Rover Navigation: program & avoid lunar obstacles',
      'Resource Collection: operate robotic arms for ISRU samples',
      'Solar-Power Station: assemble & connect lunar energy',
      'Hands-on engineering, coding & systems thinking'
    ],
    leaflet: 'assets/leaflets/leaflet-z1.webp'
  },
  {
    id: 'z2',
    code: '04 / ZONE 2 • MOC',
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
      'Young mission teams step into Mission Control to monitor lunar systems, identify simulated faults, practice structured radio exchanges, and coordinate calm team responses.',
    activities: [
      'Systems monitoring & fault identification',
      'Structured radio-style crew communications',
      'Collaborative troubleshooting & verification',
      'Real-time mission control coordination'
    ],
    leaflet: 'assets/leaflets/leaflet-z2.webp'
  },
  {
    id: 'z3',
    code: '05 / ZONE 3 • GPBE',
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
      'Young Mission Agronomists compare Earth compost, lunar regolith simulant, and Martian regolith simulant, plant fast-germinating seeds, and tackle the child-safe Aqua Filtration challenge.',
    activities: [
      'Compare Earth, Lunar & Martian regolith simulants',
      'Make predictions & plant fast-germinating seeds',
      'Aqua Filtration: water recovery & reuse challenge',
      'Space biology & sustainable food systems'
    ],
    leaflet: 'assets/leaflets/leaflet-z3.webp'
  },
  {
    id: 'z4',
    code: '06 / ZONE 4 • MBM',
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
      'Teams collaborate to design and construct modular lunar habitats using simulated lunar resources, balancing life support, radiation shielding, and sustainable settlement planning.',
    activities: [
      'Lunar habitat design & modular construction',
      'Working with simulated lunar resources',
      'Life support & habitat systems integration',
      'Sustainable lunar settlement planning'
    ],
    leaflet: null
  },
  {
    id: 'aid',
    code: '07 / AID • ASTRONAUT HUB',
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
      'An inspirational encounter where young explorers meet an astronaut, ASCAN, or trained space representative, examine spacesuit life-support features up close, and ask questions about space careers.',
    activities: [
      'Meet an astronaut, ASCAN or space representative',
      'Explore a spacesuit or approved replica up close',
      'Interactive Q&A on training & life in space',
      'Connect JEZ missions to future space careers'
    ],
    leaflet: 'assets/leaflets/leaflet-aid.webp'
  }
];

function renderScrollStack() {
  const stack = document.getElementById('zoneScrollStack');
  if (!stack) return;

  stack.innerHTML = ZONES_LIST.map((z) => {
    const listHtml = z.activities.map((a) => `<li>${a}</li>`).join('');
    const leafletBtn = z.leaflet
      ? `<button type="button" class="btn btn--outline-light" style="padding:0.6rem 1.15rem;font-size:0.8rem;" data-lightbox="${z.leaflet}" data-caption="${z.name} — Official Activity Brief Leaflet">View Official Activity Brief ↗</button>`
      : `<span class="meta-chip">Activity Brief Coming Soon</span>`;

    const mascotImg = z.mascot
      ? `<img src="${z.mascot}" alt="${z.mascotName}" width="210" height="280" loading="lazy" />`
      : `<img src="${z.badge}" alt="${z.name} Badge" style="width:155px;border-radius:50%;" width="155" height="155" loading="lazy" />`;

    return `
      <article id="zone-${z.id}" class="stack-card" style="--card-accent:${z.accent};">
        <div>
          <div class="stack-card__head">
            <img src="${z.badge}" alt="${z.name} Badge" class="stack-card__badge" width="68" height="68" loading="lazy" />
            <div>
              <span class="stack-card__code">${z.code}</span>
              <h3>${z.name}</h3>
            </div>
          </div>
          <div class="stack-card__meta">
            <span class="meta-chip">${z.subtitle}</span>
            <span class="meta-chip">${z.cohort}</span>
            <span class="meta-chip">${z.duration}</span>
          </div>
          <p class="stack-card__desc">${z.description}</p>
          <ul class="stack-card__list">${listHtml}</ul>
          <div class="stack-card__actions">
            ${leafletBtn}
            <a href="#partner-cta" class="btn btn--glow" style="padding:0.6rem 1.15rem;font-size:0.8rem;">Sponsor This Zone</a>
          </div>
        </div>
        <div class="stack-card__mascot-box">
          ${mascotImg}
          <div class="speech-quote">
            <strong>${z.mascotName}</strong>
            <span>${z.speech}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindLightboxTriggers(stack);
}

function bindLightboxTriggers(scope = document) {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');

  scope.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.lightbox;
      lbImg.alt = btn.dataset.caption || 'JEZ Asset Preview';
      lbCap.textContent = btn.dataset.caption || '';
      lightbox.hidden = false;
    });
  });
}

function initLightboxAndMenu(lenis) {
  const lightbox = document.getElementById('lightbox');
  const closeLb = () => { lightbox.hidden = true; };
  document.getElementById('lightboxClose').addEventListener('click', closeLb);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });

  const menuBtn = document.getElementById('menuToggle');
  const menuOverlay = document.getElementById('menuOverlay');
  const setMenu = (open) => {
    menuOverlay.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn.addEventListener('click', () => setMenu(menuOverlay.hidden));
  menuOverlay.querySelectorAll('[data-close-menu]').forEach((a) => {
    a.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightbox.hidden) closeLb();
      if (!menuOverlay.hidden) setMenu(false);
    }
  });

  // Smooth anchor scrolling via Lenis when available
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
      }
    });
  });

  bindLightboxTriggers(document);
}

function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  if (!dot || window.innerWidth < 1024) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mx = -100, my = -100, cx = -100, cy = -100;
  let raf = null;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = '1';
  }, { passive: true });

  document.querySelectorAll('a, button, .flowing-row').forEach((el) => {
    el.addEventListener('mouseenter', () => dot.classList.add('is-active'));
    el.addEventListener('mouseleave', () => dot.classList.remove('is-active'));
  });

  const tick = () => {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    raf = requestAnimationFrame(tick);
  };
  tick();
  window.addEventListener('beforeunload', () => { if (raf) cancelAnimationFrame(raf); });
}

function initStarfield() {
  const canvas = document.getElementById('starfieldCanvas');
  if (!canvas) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  const count = window.innerWidth < 768 ? 55 : 130;
  let stars = [];
  let pointerX = 0, pointerY = 0;
  let raf = null;

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random() * 0.7 + 0.2,
      z: Math.random() * 0.8 + 0.2
    }));
  };

  window.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 18;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 18;
  }, { passive: true });

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      const px = s.x + pointerX * s.z;
      const py = s.y + pointerY * s.z;
      ctx.fillStyle = `rgba(226, 232, 240, ${s.a})`;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (!reduced) {
        s.y -= 0.12 * s.z;
        if (s.y < -10) s.y = canvas.height + 10;
      }
    }
    if (!reduced) raf = requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('beforeunload', () => { if (raf) cancelAnimationFrame(raf); });
}

function initChoreography() {
  const progressBar = document.getElementById('scrollProgressBar');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    if (typeof window.ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  if (!reduced && typeof window.gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero staggered entrance
    gsap.from('[data-hero-in]', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power3.out'
    });

    // Progressive reveal elements
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        }
      );
    });

    // Scroll-drawn SVG orbital arc
    const arcDraw = document.getElementById('missionArcDraw');
    if (arcDraw) {
      const len = arcDraw.getTotalLength();
      arcDraw.style.strokeDasharray = len;
      arcDraw.style.strokeDashoffset = len;
      gsap.to(arcDraw, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#mission',
          start: 'top 85%',
          end: 'top 25%',
          scrub: true
        }
      });
    }

    // 3D Perspective ScrollStack scaling on desktop
    if (window.innerWidth > 1024) {
      const cards = gsap.utils.toArray('.stack-card');
      cards.forEach((card, i) => {
        card.style.zIndex = String(i + 1);
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.93,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top 75%',
            end: 'top 20%',
            scrub: true
          }
        });
      });
    }
  }

  return lenis;
}

function initForm() {
  const form = document.getElementById('inquiryForm');
  const toast = document.getElementById('formToast');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = form.type.value;
    const name = form.name.value.trim();
    toast.hidden = false;
    toast.innerHTML = `<strong>Thank you, ${name || 'Explorer'}.</strong> Your <em>${type}</em> inquiry has been recorded for the SEF Qatar 2027 JEZ team.`;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderScrollStack();
  const lenis = initChoreography();
  initLightboxAndMenu(lenis);
  initCustomCursor();
  initStarfield();
  initForm();
});

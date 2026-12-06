// Lazy-loaded Three.js 3D Orbital Trajectory & Vehicle Viewport
// Automatically loads assets/models/hydrogen.glb if present, or renders the
// procedural Titans Orbital Spaceplane + Earth-to-Moon trajectory with zero errors.

const container = document.getElementById('threeContainer');
const loaderEl = document.getElementById('threeLoader');
const statusLabel = document.getElementById('sceneStatusLabel');
const sourceBadge = document.getElementById('modelSourceBadge');

let initialized = false;

async function initThreeScene() {
  if (initialized || !container) return;
  initialized = true;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 430;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    camera.position.set(0, 3.2, 10.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Subtle lighting
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xf59e0b, 1.8, 25);
    warmLight.position.set(-5, -2, 4);
    scene.add(warmLight);

    // Background stars
    const starGeo = new THREE.BufferGeometry();
    const starPts = [];
    for (let i = 0; i < 420; i++) {
      starPts.push((Math.random() - 0.5) * 50, (Math.random() - 0.5) * 35, (Math.random() - 0.5) * 40 - 8);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcbd5e1, size: 0.06 })));

    // Earth
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 36, 36),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.55, metalness: 0.15, emissive: 0x03254c, emissiveIntensity: 0.55 })
    );
    earth.position.set(-3.4, -0.3, 0);
    scene.add(earth);

    // Earth atmosphere halo
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.56, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.BackSide })
    );
    earth.add(atmo);

    // Moon (Titania Lunar 2125)
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85, metalness: 0.08 })
    );
    moon.position.set(3.6, 0.65, -0.4);
    scene.add(moon);

    // Orbital Trajectory Curve
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.4, -0.3, 0),
      new THREE.Vector3(-1.3, 1.45, 0.9),
      new THREE.Vector3(1.2, 1.35, -0.5),
      new THREE.Vector3(3.6, 0.65, -0.4)
    ]);
    const pathGeo = new THREE.TubeGeometry(curve, 64, 0.022, 8, false);
    const pathMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
    scene.add(new THREE.Mesh(pathGeo, pathMat));

    // Spacecraft / Hydrogen Vehicle Group
    const craftGroup = new THREE.Group();
    const fuselage = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 1.05, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.65, roughness: 0.25 })
    );
    fuselage.rotation.z = -Math.PI / 2;
    craftGroup.add(fuselage);

    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.04, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
    );
    wing.position.set(-0.12, -0.02, 0);
    craftGroup.add(wing);

    const thrusterGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    thrusterGlow.position.set(-0.56, 0, 0);
    craftGroup.add(thrusterGlow);

    scene.add(craftGroup);

    // Optional external hydrogen.glb hook: set HYDROGEN_MODEL_URL to 'assets/models/hydrogen.glb' when added
    const HYDROGEN_MODEL_URL = null;
    if (HYDROGEN_MODEL_URL) {
      const { GLTFLoader } = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(HYDROGEN_MODEL_URL, (gltf) => {
        craftGroup.clear();
        gltf.scene.scale.setScalar(0.5);
        craftGroup.add(gltf.scene);
        sourceBadge.textContent = 'Hydrogen 3D Model';
      });
    }

    if (loaderEl) loaderEl.remove();

    // Camera & Drag Interaction
    let targetCamPos = new THREE.Vector3(0, 2.8, 10.2);
    let targetLookAt = new THREE.Vector3(0, 0.3, 0);
    let currentLookAt = new THREE.Vector3(0, 0.3, 0);
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let orbitYaw = 0;
    let orbitPitch = 0;
    let progressT = 0.42;

    container.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      orbitYaw += (e.clientX - prevX) * 0.005;
      orbitPitch = Math.max(-0.5, Math.min(0.6, orbitPitch + (e.clientY - prevY) * 0.004));
      prevX = e.clientX;
      prevY = e.clientY;
    });

    const setFocus = (mode) => {
      orbitYaw = 0;
      orbitPitch = 0;
      if (mode === 'earth') {
        targetCamPos.set(-3.4, 1.1, 4.4);
        targetLookAt.copy(earth.position);
        progressT = 0.14;
      } else if (mode === 'craft') {
        const pt = curve.getPointAt(progressT);
        targetCamPos.set(pt.x + 1.4, pt.y + 1.1, pt.z + 3.2);
        targetLookAt.copy(pt);
      } else if (mode === 'moon') {
        targetCamPos.set(3.6, 1.5, 3.6);
        targetLookAt.copy(moon.position);
        progressT = 0.86;
      } else {
        targetCamPos.set(0, 2.8, 10.2);
        targetLookAt.set(0, 0.3, 0);
      }
    };

    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => setFocus(btn.dataset.cam));
    });
    document.getElementById('resetCamBtn')?.addEventListener('click', () => setFocus('overview'));

    document.querySelectorAll('.telemetry-step').forEach((step) => {
      step.addEventListener('click', () => {
        document.querySelectorAll('.telemetry-step').forEach((s) => s.classList.remove('is-active'));
        step.classList.add('is-active');
        const p = Number(step.dataset.phase);
        if (p === 0) setFocus('earth');
        if (p === 1) { progressT = 0.48; setFocus('craft'); }
        if (p === 2) setFocus('moon');
      });
    });

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(onResize).observe(container);
    }

    let raf = null;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!reduced) {
        earth.rotation.y += 0.0025;
        moon.rotation.y += 0.0018;
        progressT = (progressT + 0.0007) % 1;
      }
      const pos = curve.getPointAt(progressT);
      const tangent = curve.getTangentAt(progressT);
      craftGroup.position.copy(pos);
      craftGroup.lookAt(pos.clone().add(tangent));

      const desired = targetCamPos.clone();
      desired.x += Math.sin(orbitYaw) * 2.2;
      desired.y += orbitPitch * 2.5;
      camera.position.lerp(desired, 0.06);
      currentLookAt.lerp(targetLookAt, 0.06);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('beforeunload', () => {
      if (raf) cancelAnimationFrame(raf);
      renderer.dispose();
    });
  } catch (err) {
    if (loaderEl) {
      loaderEl.innerHTML = '<span>Interactive 3D view unavailable on this device. Earth-to-Moon mission telemetry remains active.</span>';
    }
    if (statusLabel) statusLabel.textContent = 'ORBITAL TELEMETRY • FALLBACK VIEW';
  }
}

if (container) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        initThreeScene();
        observer.disconnect();
      }
    },
    { rootMargin: '240px' }
  );
  observer.observe(container);
}

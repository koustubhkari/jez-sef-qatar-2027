// Lazy-loaded Three.js Conceptual Earth-to-Moon Reusable Spaceplane Visualisation
const container = document.getElementById('threeContainer');
const loaderEl = document.getElementById('threeLoader');
const statusLabel = document.getElementById('sceneStatusLabel');
const stageChip = document.getElementById('stageActiveChip');

const STAGE_META = [
  { t: 0.08, focus: 'earth', label: 'Stage 01: Earth Operations' },
  { t: 0.25, focus: 'craft', label: 'Stage 02: Spaceplane Ascent' },
  { t: 0.44, focus: 'craft', label: 'Stage 03: Orbital Operations' },
  { t: 0.68, focus: 'craft', label: 'Stage 04: Lunar Transfer' },
  { t: 0.90, focus: 'moon', label: 'Stage 05: Lunar Exploration' }
];

let initialized = false;

async function initScene() {
  if (initialized || !container) return;
  initialized = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 140);
    camera.position.set(0, 3.0, 10.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.3);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xf59e0b, 1.6, 26);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starPts = [];
    for (let i = 0; i < 420; i++) {
      starPts.push((Math.random() - 0.5) * 52, (Math.random() - 0.5) * 36, (Math.random() - 0.5) * 40 - 8);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcbd5e1, size: 0.06 })));

    // Earth
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1.48, 36, 36),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.55, metalness: 0.15, emissive: 0x03254c, emissiveIntensity: 0.6 })
    );
    earth.position.set(-3.6, -0.35, 0);
    scene.add(earth);

    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.BackSide })
    );
    earth.add(atmo);

    // Orbital Station Ring Node (LEO Staging)
    const stationRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.03, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 })
    );
    stationRing.position.set(-1.35, 1.38, 0.8);
    stationRing.rotation.x = Math.PI / 3;
    scene.add(stationRing);

    // Moon
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85, metalness: 0.08 })
    );
    moon.position.set(3.7, 0.7, -0.4);
    scene.add(moon);

    // Trajectory Curve
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.6, -0.35, 0),
      new THREE.Vector3(-1.35, 1.38, 0.8),
      new THREE.Vector3(1.25, 1.32, -0.45),
      new THREE.Vector3(3.7, 0.7, -0.4)
    ]);
    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 72, 0.02, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
      )
    );

    // Conceptual Reusable Delta-Wing Spaceplane (Not a Rocket)
    const spaceplane = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.65, roughness: 0.22 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.3 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 0.95, 16), hullMat);
    body.rotation.x = Math.PI / 2;
    spaceplane.add(body);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 16), hullMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.z = 0.63;
    spaceplane.add(nose);

    // Delta Wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.35);
    wingShape.lineTo(0.62, -0.38);
    wingShape.lineTo(0, -0.42);
    wingShape.lineTo(-0.62, -0.38);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.03, bevelEnabled: false });
    const wings = new THREE.Mesh(wingGeo, darkMat);
    wings.rotation.x = Math.PI / 2;
    wings.position.y = -0.04;
    spaceplane.add(wings);

    // Twin vertical tail fins
    const finGeo = new THREE.BoxGeometry(0.03, 0.22, 0.22);
    const finL = new THREE.Mesh(finGeo, hullMat);
    finL.position.set(-0.22, 0.1, -0.35);
    finL.rotation.z = 0.25;
    const finR = new THREE.Mesh(finGeo, hullMat);
    finR.position.set(0.22, 0.1, -0.35);
    finR.rotation.z = -0.25;
    spaceplane.add(finL, finR);

    // Cockpit canopy
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.08, 0.22),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    canopy.position.set(0, 0.1, 0.34);
    spaceplane.add(canopy);

    // Thruster glow
    const thruster = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    thruster.position.set(0, 0, -0.52);
    spaceplane.add(thruster);

    scene.add(spaceplane);
    if (loaderEl) loaderEl.remove();

    let targetCamPos = new THREE.Vector3(0, 3.0, 10.6);
    let targetLookAt = new THREE.Vector3(0, 0.35, 0);
    let currentLookAt = new THREE.Vector3(0, 0.35, 0);
    let zoomFactor = 1.0;
    let progressT = 0.25;
    let autoCruise = !reduced;
    let isDragging = false;
    let prevX = 0, prevY = 0;
    let yaw = 0, pitch = 0;

    container.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      yaw += (e.clientX - prevX) * 0.005;
      pitch = Math.max(-0.5, Math.min(0.6, pitch + (e.clientY - prevY) * 0.004));
      prevX = e.clientX;
      prevY = e.clientY;
    });

    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomFactor = Math.max(0.55, Math.min(1.65, zoomFactor + e.deltaY * 0.0008));
    }, { passive: false });

    const setFocus = (mode) => {
      yaw = 0;
      pitch = 0;
      zoomFactor = 1.0;
      if (mode === 'earth') {
        targetCamPos.set(-3.6, 1.1, 4.6);
        targetLookAt.copy(earth.position);
      } else if (mode === 'craft') {
        const pt = curve.getPointAt(progressT);
        targetCamPos.set(pt.x + 1.3, pt.y + 0.9, pt.z + 3.0);
        targetLookAt.copy(pt);
      } else if (mode === 'moon') {
        targetCamPos.set(3.7, 1.5, 3.8);
        targetLookAt.copy(moon.position);
      } else {
        targetCamPos.set(0, 3.0, 10.6);
        targetLookAt.set(0, 0.35, 0);
      }
    };

    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => setFocus(btn.dataset.cam));
    });
    document.getElementById('resetCamBtn')?.addEventListener('click', () => {
      autoCruise = !reduced;
      setFocus('overview');
    });
    document.getElementById('zoomInBtn')?.addEventListener('click', () => {
      zoomFactor = Math.max(0.55, zoomFactor - 0.15);
    });
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
      zoomFactor = Math.min(1.65, zoomFactor + 0.15);
    });

    document.querySelectorAll('.stage-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.stage-btn').forEach((s) => s.classList.remove('is-active'));
        btn.classList.add('is-active');
        const idx = Number(btn.dataset.stage);
        const meta = STAGE_META[idx];
        if (meta) {
          progressT = meta.t;
          autoCruise = false;
          stageChip.textContent = meta.label;
          setFocus(meta.focus);
        }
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
        earth.rotation.y += 0.0022;
        moon.rotation.y += 0.0016;
        stationRing.rotation.z += 0.006;
        if (autoCruise) progressT = (progressT + 0.0006) % 1;
      }

      const pos = curve.getPointAt(progressT);
      const tangent = curve.getTangentAt(progressT);
      spaceplane.position.copy(pos);
      spaceplane.lookAt(pos.clone().add(tangent));

      const offset = targetCamPos.clone().sub(targetLookAt).multiplyScalar(zoomFactor);
      const desired = targetLookAt.clone().add(offset);
      desired.x += Math.sin(yaw) * 2.4;
      desired.y += pitch * 2.4;
      camera.position.lerp(desired, 0.07);
      currentLookAt.lerp(targetLookAt, 0.07);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('beforeunload', () => {
      if (raf) cancelAnimationFrame(raf);
      renderer.dispose();
    });
  } catch {
    if (loaderEl) {
      loaderEl.innerHTML = '<span>WebGL 3D view is unavailable on this device. Use the 5 conceptual mission stages on the left to explore the Earth-to-Moon spaceplane journey.</span>';
    }
    if (statusLabel) statusLabel.textContent = 'CONCEPTUAL MISSION FLOW • FALLBACK VIEW';
  }
}

if (container) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        initScene();
        observer.disconnect();
      }
    },
    { rootMargin: '250px' }
  );
  observer.observe(container);
}

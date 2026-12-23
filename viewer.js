// Shared Three.js viewer for the home hero and project pages.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

// Replaces NaN/Inf pixels (from some exported materials) so bloom can't black out the frame.
const SafePass = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = min(max(c, vec4(0.0)), vec4(64.0)); }',
};

export const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
export const easeInOut = t => t*t*(3 - 2*t);

export function webglOK() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
  catch (e) { return false; }
}

// quality presets: pixel ratio cap, bloom, how many of the model's own lights stay on
export const QUALITY = {
  high:   { ratio: 1.6,  bloom: true,  lights: 16 },
  medium: { ratio: 1.0,  bloom: true,  lights: 12 },
  low:    { ratio: 0.75, bloom: false, lights: 6 },
};

export function createViewer(host, { filmShift = true, maxRatio = 1.6, bloom: useBloom = true, quality = 'auto' } = {}) {
  const small = matchMedia('(max-width:900px), (pointer:coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: !small, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 800);

  const hemi = new THREE.HemisphereLight(0xdfe6ff, 0x0b0d18, 0.25); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1de, 0.9); key.position.set(8,14,10); scene.add(key);
  const fill = new THREE.DirectionalLight(0x8aa2ff, 0.25); fill.position.set(-10,8,-6); scene.add(fill);
  const points = [[0,6,2,2.2],[-5.5,4,-1,1.2],[5.5,4,-1,1.2],[0,3.5,-3,1.0]].map(([x,y,z,i]) => {
    const l = new THREE.PointLight(0xfff0dd, i*5, 14, 2); l.position.set(x,y,z); scene.add(l); return l;
  });

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass(SafePass));
  // gentle bloom: only really bright pixels glow, so logos and LEDs keep their shape
  const bloom = new UnrealBloomPass(new THREE.Vector2(512,512), 0.18, 0.35, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enabled = false; controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.8; controls.panSpeed = 0.8;
  controls.minDistance = 0.6; controls.maxDistance = 140;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.zoomToCursor = true;

  // ---- quality ----
  let qName = quality, q = null, ratio = 1, lowFps = false, mood = null;
  function applyQuality(name) {
    qName = name;
    const auto = name === 'auto';
    q = QUALITY[auto ? (small ? 'medium' : 'high') : name];
    ratio = Math.min(devicePixelRatio, auto ? Math.min(q.ratio, maxRatio) : q.ratio);
    if (small && auto) ratio = Math.min(devicePixelRatio, 1.25);
    renderer.setPixelRatio(ratio); lowFps = false; fpsStep = 0; fpsT = -2;
    lightsOn(); resize();
    if (mood) bloom.enabled = useBloom && q.bloom && !mood.noBloom;
  }

  function resize() {
    const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    bloom.resolution.set(w/2, h/2);
    camera.aspect = w/h; camera.fov = w/h < 0.8 ? 58 : 42;
    camera.filmOffset = filmShift && w > 900 ? 5 : 0;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  const draco = new DRACOLoader().setDecoderPath(new URL('./draco/', import.meta.url).href).setDecoderConfig({ type: 'wasm' });
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).setDRACOLoader(draco);
  let current = null, roof = null, roofY = null, modelLights = [], bounds = null;

  function lightsOn() {
    const n = q ? q.lights : 12;
    modelLights.forEach((l, i) => { l.visible = i < n; l.intensity = l.userData.base * (i < n ? l.userData.boost[Math.min(n, 16)] || 1 : 1); });
  }

  function setMood(p) {
    mood = p;
    const day = p.mood === 'day';
    renderer.toneMappingExposure = p.exposure || 0.9;
    scene.background = new THREE.Color(day ? 0xcfd8e3 : 0x04060d);
    scene.fog = day ? new THREE.Fog(0xcfd8e3, 90, 260) : new THREE.Fog(0x04060d, 40, 160);
    scene.environmentIntensity = p.env ?? (day ? 0.9 : 0.4);
    hemi.intensity = day ? 1.1 : 0.25;
    key.intensity = day ? 2.6 : 0.9;
    key.position.set(day ? 30 : 8, day ? 40 : 14, day ? 20 : 10);
    points.forEach(l => l.visible = !day && !p.native);
    if (p.native) { hemi.intensity = day ? 0.5 : 0.12; key.intensity = day ? 1.2 : 0.35; fill.intensity = 0.1; }
    bloom.strength = p.bloom ?? (day ? 0.08 : 0.18);
    bloom.threshold = p.bloomThreshold ?? 1.0;
    bloom.enabled = useBloom && q.bloom && !p.noBloom && !lowFps;
  }

  function load(p, onProgress) {
    return new Promise((res, rej) => {
      loader.load(p.model, g => {
        const byName = {}; g.scene.traverse(o => { if (o.isMesh && !byName[o.material.name]) byName[o.material.name] = o.material; });
        g.scene.traverse(o => {
          if (!o.isMesh) return;
          const m = o.material;
          if (p.hideMats && new RegExp(p.hideMats, 'i').test(m.name)) { o.visible = false; return; }
          if (m.emissive && m.emissive.getHex() !== 0) m.emissiveIntensity = Math.min(m.emissiveIntensity, p.emiCap || (/LED|diffuser/i.test(m.name) ? 1.0 : 1.4));
          if (p.darkFloor && m.name === p.darkFloor) { m.color.set(0x2b2e36); m.roughness = 0.35; m.metalness = 0; }
          if (m.sheen) m.sheen = 0;
          if (p.matSwap && p.matSwap[m.name]) { const src = byName[p.matSwap[m.name]]; if (src) o.material = src; }
          // glass: clear, reflective, see-through (keeps its own textures)
          if (m.transmission > 0 || (/glass|glazing|vitrine/i.test(m.name) && m.transparent)) {
            m.transmission = 0; m.transparent = true; m.opacity = Math.min(m.opacity ?? 1, 0.2); m.roughness = Math.min(m.roughness, 0.05);
            m.metalness = 0; m.depthWrite = false; m.envMapIntensity = 1.6; o.userData.glass = true;
          } else if (m.metalness > 0.6) {
            // metals: stronger reflections, a little roughness so highlights don't sparkle
            m.envMapIntensity = 1.25; m.roughness = Math.max(m.roughness, 0.08);
          }
          if (p.matFix && p.matFix[m.name]) { m.map = null; m.color.set(p.matFix[m.name]); m.needsUpdate = true; }
        });
        // many punctual lights make shaders slow: keep the strongest ones, switchable by quality
        const lights = []; g.scene.traverse(o => { if (o.isLight) lights.push(o); });
        lights.sort((a, b) => b.intensity - a.intensity);
        const sumAll = lights.reduce((s, l) => s + l.intensity, 0);
        const boostFor = n => { const k = lights.slice(0, n).reduce((s, l) => s + l.intensity, 0); return n >= lights.length ? 1 : Math.min(2.5, Math.sqrt(sumAll / Math.max(k, 1e-6))); };
        const boost = { 6: boostFor(6), 12: boostFor(12), 16: boostFor(16) };
        lights.slice(16).forEach(l => l.parent && l.parent.remove(l));
        modelLights = lights.slice(0, 16);
        modelLights.forEach(l => { l.userData.base = l.intensity; l.userData.boost = boost; });
        res(g.scene);
      }, e => onProgress && onProgress(e), rej);
    });
  }

  function show(p, model) {
    if (current) scene.remove(current);
    current = model; scene.add(model);
    roof = model.getObjectByName('HALL_ROOF'); roofY = p.roofY;
    lightsOn();
    model.updateMatrixWorld(true);
    bounds = new THREE.Box3().setFromObject(model);
    if (p.bounds) bounds.set(new THREE.Vector3(...p.bounds[0]), new THREE.Vector3(...p.bounds[1]));
    fpsT = -3; fpsN = 0;  // ignore the first seconds while shaders compile
    setMood(p);
    colliders = null;
  }

  // ---- collision: BVH-accelerated raycasts against the model ----
  let colliders = null, solids = null;
  const rc = new THREE.Raycaster(); rc.firstHitOnly = true;
  async function prepareCollision(onProgress) {
    if (!current) return;
    const meshes = [];
    current.traverse(o => { if (o.isMesh && o.visible && !(o.material.opacity < 0.05)) meshes.push(o); });
    const seen = new Set(); let t0 = performance.now();
    for (let i = 0; i < meshes.length; i++) {
      const g = meshes[i].geometry;
      if (!seen.has(g)) { seen.add(g); if (!g.boundsTree) g.computeBoundsTree({ maxLeafTris: 10 }); }
      if (performance.now() - t0 > 24) { onProgress && onProgress(i / meshes.length); await new Promise(r => setTimeout(r)); t0 = performance.now(); }
    }
    colliders = meshes; solids = meshes.filter(m => !m.userData.glass && !(m.material.transparent && m.material.opacity < 0.5));
    onProgress && onProgress(1);
  }
  // nearest hit along a ray: {d, point, normal} or null
    // glass counts as a wall for walking, but cameras and paths may look and pass through it
  function hit(origin, dir, far = 1e4, glass = true) {
    if (!colliders) return null;
    rc.set(origin, dir); rc.near = 0; rc.far = far;
    const h = rc.intersectObjects(glass ? colliders : solids, false)[0];
    if (!h) return null;
    let normal = null;
    if (h.face) {
      const mw = h.object.matrixWorld.clone();
      if (h.instanceId != null) { const im = new THREE.Matrix4(); h.object.getMatrixAt(h.instanceId, im); mw.multiply(im); }
      normal = h.face.normal.clone().applyMatrix3(new THREE.Matrix3().getNormalMatrix(mw)).normalize();
    }
    return { d: h.distance, point: h.point, normal };
  }
  const _d = new THREE.Vector3();
  function clear(a, b, pad = 0.3) {
    if (!colliders) return true;
    _d.subVectors(b, a); const L = _d.length(); if (L < 1e-3) return true; _d.divideScalar(L);
    const h = hit(a, _d, L + pad, false);
    return !h;
  }

  let frameCb = null, running = true;
  // adaptive quality (auto only): if the device can't keep up, lower the resolution, then drop the bloom
  let fpsT = 0, fpsN = 0, fpsStep = 0;
  function watchFps(dt){
    if (qName !== 'auto') return;
    fpsT += dt; fpsN++;
    if (fpsT < 2) { if (fpsT < 0) fpsN = 0; return; }
    const fps = fpsN / fpsT; fpsT = 0; fpsN = 0;
    if (fps < 40 && fpsStep < 3) {
      fpsStep++;
      if (ratio > 1) { ratio = 1; renderer.setPixelRatio(1); resize(); }
      else if (bloom.enabled) { lowFps = true; bloom.enabled = false; }
      else if (ratio > 0.75) { ratio = 0.75; renderer.setPixelRatio(0.75); resize(); }
    }
  }
  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!running || !current) return;
    frameCb && frameCb(dt);
    watchFps(dt);
    if (roof) roof.visible = roofY == null || camera.position.y < roofY;
    composer.render();
  }

  applyQuality(quality);
  tick();

  return {
    THREE, camera, controls, renderer, load, show, resize, bloom, scene,
    prepareCollision, hit, clear,
    get ready() { return !!colliders; },
    get bounds() { return bounds; },
    get quality() { return qName; },
    setQuality: applyQuality,
    onFrame(cb) { frameCb = cb; },
    pause(v) { running = !v; },
  };
}

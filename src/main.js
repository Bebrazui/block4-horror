import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildLevel, isWalkable, worldToTile, TILE } from './level.js';
import { HorrorAudio } from './audio.js';
import { StalkerEntity } from './entity.js';
import {
  createFlashlightGoboTexture,
  createWallMaterials,
  createFloorMaterial,
  createCeilingMaterial,
  createRustMetalMaterial,
  createWoodMaterial,
  createTableTopMaterial,
  createBarrelMaterial,
  createLampHousingMaterial,
  createHazardDoorMaterial,
  createPuddleMaterial,
  createEdgeAOTexture,
  createFloorGrimeTexture,
} from './textures.js';
import { PhysicalDust } from './dust.js';
import { PhysicsWorld } from './physics.js';
import { NOTES, CHAPTERS } from './story.js';

// DOM-ссылки
const canvas = document.getElementById('game-canvas');
const loadingScreen = document.getElementById('loading-screen');
const loadingFill = document.getElementById('loading-fill');
const loadingStep = document.getElementById('loading-step');
const hud = document.getElementById('hud');
const crosshair = document.getElementById('crosshair');
const interactLabel = document.getElementById('interact-label');
const batteryFill = document.getElementById('battery-fill');
const fuseSlots = Array.from(document.querySelectorAll('#fuse-slots .fuse-slot'));
const hudCounter = document.getElementById('hud-counter');
const damageVignette = document.getElementById('damage-vignette');
const hideOverlay = document.getElementById('hide-overlay');

const noteOverlay = document.getElementById('note-overlay');
const noteCode = document.getElementById('note-code');
const noteDate = document.getElementById('note-date');
const noteTitle = document.getElementById('note-title');
const noteBody = document.getElementById('note-body');
const btnNoteClose = document.getElementById('btn-note-close');

const invOverlay = document.getElementById('inventory-overlay');
const invList = document.getElementById('inv-list');
const invCount = document.getElementById('inv-count');
const btnInvClose = document.getElementById('btn-inv-close');

const chapterCard = document.getElementById('chapter-card');
const chapterTitle = document.getElementById('chapter-title');
const chapterSubtitle = document.getElementById('chapter-subtitle');

const menuScreen = document.getElementById('menu-screen');
const menuTitle = document.getElementById('menu-title');
const menuSubtitle = document.getElementById('menu-subtitle');
const menuMain = document.getElementById('menu-main');
const panelControls = document.getElementById('panel-controls');
const panelSaves = document.getElementById('panel-saves');
const savesList = document.getElementById('saves-list');
const panelDebug = document.getElementById('panel-debug');
const debugInfo = document.getElementById('debug-info');
const panelSettings = document.getElementById('panel-settings');

const btnStart = document.getElementById('btn-start');
const btnStartText = document.getElementById('btn-start-text');
const btnSaves = document.getElementById('btn-saves');
const btnSavesBack = document.getElementById('btn-saves-back');
const btnDebugOpen = document.getElementById('btn-debug-open');
const btnDebugBack = document.getElementById('btn-debug-back');
const dbgGod = document.getElementById('dbg-god');
const dbgFreeze = document.getElementById('dbg-freeze');
const dbgBright = document.getElementById('dbg-bright');
const dbgBattery = document.getElementById('dbg-battery');
const dbgFuses = document.getElementById('dbg-fuses');
const dbgStones = document.getElementById('dbg-stones');
const dbgOpenDoor = document.getElementById('dbg-open-door');
const dbgWake = document.getElementById('dbg-wake');
const dbgKill = document.getElementById('dbg-kill');
const dbgTpButtons = Array.from(document.querySelectorAll('.dbg-tp'));
const btnControls = document.getElementById('btn-controls');
const btnControlsBack = document.getElementById('btn-controls-back');
const btnSettings = document.getElementById('btn-settings');
const btnSettingsBack = document.getElementById('btn-settings-back');
const btnRestart = document.getElementById('btn-restart');
const btnToMenu = document.getElementById('btn-to-menu');
const btnEndMenu = document.getElementById('btn-end-menu');

const optSensitivity = document.getElementById('opt-sensitivity');
const valSensitivity = document.getElementById('val-sensitivity');
const optGamma = document.getElementById('opt-gamma');
const valGamma = document.getElementById('val-gamma');
const optVolume = document.getElementById('opt-volume');
const valVolume = document.getElementById('val-volume');
const optInvertY = document.getElementById('opt-invert-y');
const optGfxPreset = document.getElementById('opt-gfx-preset');
const presetBtns = optGfxPreset ? Array.from(optGfxPreset.querySelectorAll('.seg-btn')) : [];
const optResScale = document.getElementById('opt-res-scale');
const valResScale = document.getElementById('val-res-scale');
const optShadows = document.getElementById('opt-shadows');
const optDust = document.getElementById('opt-dust');
const optBloom = document.getElementById('opt-bloom');
const rowOptBloom = document.getElementById('row-opt-bloom');
const optFps60 = document.getElementById('opt-fps60');

const fadeCurtain = document.getElementById('fade-curtain');
const calibScreen = document.getElementById('calibration-screen');
const optCalibGamma = document.getElementById('opt-calib-gamma');
const valCalibGamma = document.getElementById('val-calib-gamma');
const btnCalibDone = document.getElementById('btn-calib-done');
const calibBoxes = [
  document.getElementById('calib-box-1'),
  document.getElementById('calib-box-2'),
  document.getElementById('calib-box-3'),
];

const endScreen = document.getElementById('end-screen');
const endPanel = document.getElementById('end-panel');
const endTitle = document.getElementById('end-title');
const endSubtitle = document.getElementById('end-subtitle');
const endStats = document.getElementById('end-stats');
const btnRetry = document.getElementById('btn-retry');

const touchJoystick = document.getElementById('touch-joystick');
const touchStick = document.getElementById('touch-stick');
const btnTouchPause = document.getElementById('btn-touch-pause');
const btnTouchInv = document.getElementById('btn-touch-inv');
const btnTouchThrow = document.getElementById('btn-touch-throw');
const btnTouchInteract = document.getElementById('btn-touch-interact');
const btnTouchFlashlight = document.getElementById('btn-touch-flashlight');
const btnTouchCrouch = document.getElementById('btn-touch-crouch');
const btnTouchSprint = document.getElementById('btn-touch-sprint');

const coarseMQ = window.matchMedia('(pointer: coarse)');
let isTouch = coarseMQ.matches;
let mobileRenderRefs = null;
const syncTouchClass = () => {
  isTouch = coarseMQ.matches;
  document.documentElement.classList.toggle('is-touch', isTouch);
  if (mobileRenderRefs) {
    if (mobileRenderRefs.bloomPass) mobileRenderRefs.bloomPass.enabled = !isTouch && settings.bloom;
    mobileRenderRefs.flashlight.castShadow = settings.shadows;
    renderer.setPixelRatio(getRenderPixelRatio());
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
};
syncTouchClass();
if (coarseMQ.addEventListener) coarseMQ.addEventListener('change', syncTouchClass);

const touchState = {
  joyId: null,
  joyOriginX: 0,
  joyOriginY: 0,
  joyX: 0,
  joyY: 0,
  lookId: null,
  lookLastX: 0,
  lookLastY: 0,
  crouch: false,
  sprint: false,
};

function resetTouchState() {
  touchState.joyId = null;
  touchState.joyX = 0;
  touchState.joyY = 0;
  touchState.lookId = null;
  touchState.crouch = false;
  touchState.sprint = false;
  if (touchStick) touchStick.style.transform = '';
  syncTouchButtons();
}

const lastTouchBtnState = { flash: null, crouch: null, sprint: null, interact: null, thrw: null };
function syncTouchButtons() {
  if (!btnTouchFlashlight) return;
  const f = Boolean(game.flashlightOn);
  const c = Boolean(touchState.crouch);
  const s = Boolean(touchState.sprint);
  const it = Boolean(game.activeTarget);
  const th = game.inventory.stones > 0;
  if (lastTouchBtnState.flash !== f) { lastTouchBtnState.flash = f; btnTouchFlashlight.classList.toggle('active', f); }
  if (lastTouchBtnState.crouch !== c) { lastTouchBtnState.crouch = c; btnTouchCrouch.classList.toggle('active', c); }
  if (lastTouchBtnState.sprint !== s) { lastTouchBtnState.sprint = s; btnTouchSprint.classList.toggle('active', s); }
  if (lastTouchBtnState.interact !== it) { lastTouchBtnState.interact = it; btnTouchInteract.classList.toggle('ready', it); }
  if (lastTouchBtnState.thrw !== th && btnTouchThrow) { lastTouchBtnState.thrw = th; btnTouchThrow.classList.toggle('ready', th); }
}

// Настройки (с сохранением)
const SETTINGS_KEY = 'block4_settings_v1';
const settings = {
  sensitivity: 1.2,
  volume: 0.85,
  invertY: false,
  gamma: 1.0,
  calibrated: false,
  gfxPreset: isTouch ? 'medium' : 'high',
  resScale: 1.0,
  shadows: !isTouch,
  dust: true,
  bloom: !isTouch,
  fps60: isTouch,
};

const GFX_PRESETS = {
  low: (touch) => ({ resScale: 0.75, shadows: false, dust: false, bloom: false, fps60: true }),
  medium: (touch) => ({ resScale: 1.0, shadows: !touch, dust: true, bloom: !touch, fps60: touch }),
  high: (touch) => ({ resScale: touch ? 1.2 : 1.05, shadows: true, dust: true, bloom: !touch, fps60: false }),
};

try {
  const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
  if (saved && typeof saved === 'object') {
    if (typeof saved.sensitivity === 'number') settings.sensitivity = Math.max(0.4, Math.min(3.0, saved.sensitivity));
    if (typeof saved.volume === 'number') settings.volume = Math.max(0, Math.min(1, saved.volume));
    if (typeof saved.invertY === 'boolean') settings.invertY = saved.invertY;
    if (typeof saved.gamma === 'number') settings.gamma = Math.max(0.65, Math.min(1.65, saved.gamma));
    if (typeof saved.calibrated === 'boolean') settings.calibrated = saved.calibrated;
    if (typeof saved.gfxPreset === 'string' && GFX_PRESETS[saved.gfxPreset]) settings.gfxPreset = saved.gfxPreset;
    if (typeof saved.resScale === 'number') settings.resScale = Math.max(0.6, Math.min(1.4, saved.resScale));
    if (typeof saved.shadows === 'boolean') settings.shadows = saved.shadows;
    if (typeof saved.dust === 'boolean') settings.dust = saved.dust;
    if (typeof saved.bloom === 'boolean') settings.bloom = saved.bloom;
    if (typeof saved.fps60 === 'boolean') settings.fps60 = saved.fps60;
  }
} catch {}

let fadeBusy = false;
function fadeTransition(midFn, outMs = 240, inMs = 280) {
  if (fadeBusy || !fadeCurtain) { midFn(); return; }
  fadeBusy = true;
  fadeCurtain.classList.add('active');
  setTimeout(() => {
    midFn();
    setTimeout(() => {
      fadeCurtain.classList.remove('active');
      setTimeout(() => { fadeBusy = false; }, inMs);
    }, 30);
  }, outMs);
}

function updateCalibBoxes() {
  const g = settings.gamma;
  const bases = [13, 30, 58];
  const bg = 5;
  calibBoxes.forEach((box, i) => {
    if (!box) return;
    const v = Math.max(bg, Math.min(220, Math.round(bg + (bases[i] - bg) * Math.pow(g, 1.9))));
    box.style.color = `rgb(${v}, ${v}, ${Math.max(bg, v - 1)})`;
  });
}

function syncSettingsUI() {
  optSensitivity.value = String(settings.sensitivity);
  valSensitivity.textContent = settings.sensitivity.toFixed(1);
  if (optGamma) { optGamma.value = String(settings.gamma); valGamma.textContent = settings.gamma.toFixed(2); }
  if (optCalibGamma) { optCalibGamma.value = String(settings.gamma); valCalibGamma.textContent = settings.gamma.toFixed(2); }
  optVolume.value = String(settings.volume);
  valVolume.textContent = `${Math.round(settings.volume * 100)}%`;
  optInvertY.checked = settings.invertY;
  if (optResScale) { optResScale.value = String(settings.resScale); valResScale.textContent = `${Math.round(settings.resScale * 100)}%`; }
  if (optShadows) optShadows.checked = settings.shadows;
  if (optDust) optDust.checked = settings.dust;
  if (optBloom) optBloom.checked = settings.bloom;
  if (rowOptBloom) rowOptBloom.classList.toggle('hidden', isTouch);
  if (optFps60) optFps60.checked = settings.fps60;
  presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.preset === settings.gfxPreset));
  updateCalibBoxes();
}
syncSettingsUI();

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
}

// Инициализация Three.js
// На мобилке: до 1.35x * resScale + нативный аппаратный MSAA без EffectComposer + пул 3 PointLight
// На ПК: до 1.25x * resScale + half-res Bloom + FXAA
const getRenderPixelRatio = () => Math.max(0.5, Math.min(2.0, Math.min(window.devicePixelRatio || 1, isTouch ? 1.35 : 1.25) * settings.resScale));
const useNativeMobileAA = isTouch;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: useNativeMobileAA,
  powerPreference: useNativeMobileAA ? 'high-performance' : 'default',
});
renderer.setPixelRatio(getRenderPixelRatio());
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = settings.shadows;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04 * settings.gamma;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
// Туман заметно темнее ближнего освещённого плана — дальний коридор уходит в мглу, а не превращается в серое «окно»
scene.background = new THREE.Color(0x080a0b);
scene.fog = new THREE.FogExp2(0x080a0b, 0.068);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.08, 45);
camera.rotation.order = 'YXZ';
scene.add(camera);

const hemiLight = new THREE.HemisphereLight(0x525d62, 0x262926, 0.56);
scene.add(hemiLight);

const flashlightTarget = new THREE.Object3D();
scene.add(flashlightTarget);

const flashlight = new THREE.SpotLight(0xf2e4cc, 16.5, 24, 0.74, 0.88, 1.55);
flashlight.castShadow = settings.shadows;
const initShadowSz = settings.gfxPreset === 'high' && !isTouch ? 1024 : 512;
flashlight.shadow.mapSize.set(initShadowSz, initShadowSz);
flashlight.shadow.camera.near = 0.15;
flashlight.shadow.camera.far = 18;
flashlight.shadow.bias = -0.0006;
flashlight.shadow.normalBias = 0.04;
flashlight.shadow.radius = 2.2;
flashlight.target = flashlightTarget;
scene.add(flashlight);

// На мобилке рендерим напрямую через hardware MSAA, на ПК — через composer (Bloom + FXAA, без эффектов линзы/камеры)
let composer = null;
let bloomPass = null;
let fxaaPass = null;
const updateFxaaRes = () => {
  if (!fxaaPass) return;
  const pr = getRenderPixelRatio();
  fxaaPass.material.uniforms.resolution.value.set(1 / (window.innerWidth * pr), 1 / (window.innerHeight * pr));
};

if (!useNativeMobileAA) {
  composer = new EffectComposer(renderer);
  composer.setPixelRatio(getRenderPixelRatio());
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5))),
    0.14,
    0.36,
    0.88
  );
  bloomPass.enabled = settings.bloom;
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  // Анти-бандинг дизеринг (±0.75/255 IGN) прямо в существующем FXAA-проходе — убирает ступеньки в тёмном тумане за 0 лишних проходов
  const ditheredFXAA = {
    ...FXAAShader,
    fragmentShader: FXAAShader.fragmentShader.replace(
      'gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );',
      `vec4 _fx = ApplyFXAA( tDiffuse, resolution.xy, vUv );
      float _ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
      gl_FragColor = vec4(clamp(_fx.rgb + _ign * (1.0 / 255.0), 0.0, 1.0), _fx.a);`
    ),
  };
  fxaaPass = new ShaderPass(ditheredFXAA);
  updateFxaaRes();
  composer.addPass(fxaaPass);
}

const renderFrame = () => {
  // На бюджетных ПК (пресет «Низкое» + выключенный bloom) обходим весь EffectComposer для +30–60% FPS
  if (isTouch || !composer || (!settings.bloom && settings.gfxPreset === 'low')) {
    renderer.render(scene, camera);
    return;
  }
  composer.render();
};

mobileRenderRefs = { bloomPass, flashlight };

const nearGlow = new THREE.PointLight(0xd9cdb4, 0.58, 6.4, 1.75);
scene.add(nearGlow);
const bounceTargetTmp = new THREE.Vector3();
const bounceColorWarm = new THREE.Color(0xdcc29a);
const bounceColorCool = new THREE.Color(0x9cb2b8);
const bounceColorTmp = new THREE.Color();
let curExposureMult = 1.0;

// Лёгкий объёмный конус луча фонарика (мягкий Fresnel и быстрое затухание, без резких полос при пересечении со стеной)
const beamGeo = new THREE.CylinderGeometry(0.05, 1.65, 5.6, 32, 1, true);
beamGeo.translate(0, -2.8, 0);
beamGeo.rotateX(-Math.PI * 0.5);
const beamMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.FrontSide,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uColor: { value: new THREE.Color(0xefe4cc) },
    uOpacity: { value: 0.024 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vNormalV;
    varying vec3 vViewDir;
    void main() {
      vUv = uv;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vNormalV = normalize(normalMatrix * normal);
      vViewDir = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor;
    uniform float uOpacity;
    varying vec2 vUv;
    varying vec3 vNormalV;
    varying vec3 vViewDir;
    void main() {
      float along = smoothstep(0.0, 0.22, 1.0 - vUv.y) * pow(max(0.0, vUv.y), 1.85);
      float fresnel = pow(max(0.0, abs(dot(vNormalV, vViewDir))), 2.8);
      gl_FragColor = vec4(uColor, along * fresnel * uOpacity);
    }
  `,
});
const flashBeam = new THREE.Mesh(beamGeo, beamMat);
flashBeam.frustumCulled = false;
scene.add(flashBeam);

// Мягкая текстура для частиц пара и искр (убирает квадратные спрайты)
function createSoftParticleTexture(soft = true) {
  const sz = 64;
  const c = document.createElement('canvas');
  c.width = c.height = sz;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, soft ? 2 : 0, 32, 32, 32);
  if (soft) {
    g.addColorStop(0.0, 'rgba(215, 222, 218, 0.72)');
    g.addColorStop(0.42, 'rgba(182, 188, 185, 0.34)');
    g.addColorStop(0.76, 'rgba(150, 155, 152, 0.08)');
    g.addColorStop(1.0, 'rgba(150, 155, 152, 0)');
  } else {
    g.addColorStop(0.0, 'rgba(255, 232, 175, 1)');
    g.addColorStop(0.4, 'rgba(240, 168, 72, 0.7)');
    g.addColorStop(1.0, 'rgba(220, 120, 30, 0)');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, sz, sz);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Пул искр у мигающих ламп (24 частицы, 0 аллокаций каждый кадр)
const SPARK_COUNT = 24;
const sparkPos = new Float32Array(SPARK_COUNT * 3);
const sparkVel = new Float32Array(SPARK_COUNT * 3);
const sparkLife = new Float32Array(SPARK_COUNT);
for (let i = 0; i < SPARK_COUNT; i++) sparkPos[i * 3 + 1] = -99;
const sparkGeo = new THREE.BufferGeometry();
sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
const sparkPoints = new THREE.Points(
  sparkGeo,
  new THREE.PointsMaterial({
    map: createSoftParticleTexture(false),
    color: 0xe6b468,
    size: 0.068,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
);
sparkPoints.frustumCulled = false;
scene.add(sparkPoints);
let sparkCooldown = 1.4;

// Пул пара у вентилей (Глава 2, 24 мягкие частицы без квадратных краёв)
const STEAM_COUNT = 24;
const steamPos = new Float32Array(STEAM_COUNT * 3);
const steamVel = new Float32Array(STEAM_COUNT * 3);
const steamLife = new Float32Array(STEAM_COUNT);
for (let i = 0; i < STEAM_COUNT; i++) steamPos[i * 3 + 1] = -99;
const steamGeo = new THREE.BufferGeometry();
steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPos, 3));
const steamPoints = new THREE.Points(
  steamGeo,
  new THREE.PointsMaterial({
    map: createSoftParticleTexture(true),
    color: 0xc2c8c4,
    size: 0.56,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  })
);
steamPoints.frustumCulled = false;
scene.add(steamPoints);
let steamCooldown = 0.25;

function updateAtmosphereFX(dt) {
  if (!level) return;
  let sDirty = false;
  sparkCooldown -= dt;
  if (sparkCooldown <= 0) {
    sparkCooldown = 1.6 + Math.random() * 2.8;
    let flickerCount = 0;
    for (let i = 0; i < level.lamps.length; i++) {
      if (level.lamps[i].flicker && level.lamps[i].isOn) flickerCount++;
    }
    if (flickerCount > 0) {
      let pick = Math.floor(Math.random() * flickerCount);
      let lamp = null;
      for (let i = 0; i < level.lamps.length; i++) {
        const l = level.lamps[i];
        if (l.flicker && l.isOn) {
          if (pick === 0) { lamp = l; break; }
          pick--;
        }
      }
      if (!lamp) return;
      let spawned = 0;
      for (let i = 0; i < SPARK_COUNT && spawned < 5; i++) {
        if (sparkLife[i] <= 0) {
          sparkLife[i] = 0.25 + Math.random() * 0.35;
          sparkPos[i * 3] = lamp.pos.x + (Math.random() - 0.5) * 0.55;
          sparkPos[i * 3 + 1] = lamp.pos.y + 0.14;
          sparkPos[i * 3 + 2] = lamp.pos.z + (Math.random() - 0.5) * 0.18;
          sparkVel[i * 3] = (Math.random() - 0.5) * 1.6;
          sparkVel[i * 3 + 1] = -0.3 + Math.random() * 0.9;
          sparkVel[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
          spawned++;
          sDirty = true;
        }
      }
    }
  }
  for (let i = 0; i < SPARK_COUNT; i++) {
    if (sparkLife[i] <= 0) continue;
    sparkLife[i] -= dt;
    if (sparkLife[i] <= 0) {
      sparkPos[i * 3 + 1] = -99;
    } else {
      sparkVel[i * 3 + 1] -= 7.8 * dt;
      sparkPos[i * 3] += sparkVel[i * 3] * dt;
      sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1] * dt;
      sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2] * dt;
    }
    sDirty = true;
  }
  if (sDirty) sparkGeo.attributes.position.needsUpdate = true;

  let tDirty = false;
  if (level.valves && level.valves.length > 0) {
    steamCooldown -= dt;
    if (steamCooldown <= 0) {
      steamCooldown = 0.22 + Math.random() * 0.2;
      const v = level.valves[Math.floor(Math.random() * level.valves.length)];
      for (let i = 0; i < STEAM_COUNT; i++) {
        if (steamLife[i] <= 0) {
          steamLife[i] = 1.6 + Math.random() * 1.2;
          steamPos[i * 3] = v.hitPos.x + (Math.random() - 0.5) * 0.18;
          steamPos[i * 3 + 1] = v.hitPos.y + 0.15;
          steamPos[i * 3 + 2] = v.hitPos.z + (Math.random() - 0.5) * 0.18;
          steamVel[i * 3] = (Math.random() - 0.5) * 0.16;
          steamVel[i * 3 + 1] = 0.42 + Math.random() * 0.22;
          steamVel[i * 3 + 2] = (Math.random() - 0.5) * 0.16;
          tDirty = true;
          break;
        }
      }
    }
  }
  for (let i = 0; i < STEAM_COUNT; i++) {
    if (steamLife[i] <= 0) continue;
    steamLife[i] -= dt;
    if (steamLife[i] <= 0) {
      steamPos[i * 3 + 1] = -99;
    } else {
      steamPos[i * 3] += steamVel[i * 3] * dt;
      steamPos[i * 3 + 1] += steamVel[i * 3 + 1] * dt;
      steamPos[i * 3 + 2] += steamVel[i * 3 + 2] * dt;
    }
    tDirty = true;
  }
  if (tDirty) steamGeo.attributes.position.needsUpdate = true;
}

// Фиксированный пул из 3 PointLight на всю сцену с плавным переключением (без резких «прыжков» света при ходьбе!)
const lampLightPool = [0, 1, 2].map(() => {
  const pl = new THREE.PointLight(0x949186, 0, 11, 2.05);
  pl.userData.curPos = null;
  scene.add(pl);
  return pl;
});
// Предвыделенные слоты под кандидатов ламп — ноль GC-аллокаций каждый кадр
const lampCandPool = Array.from({ length: 16 }, () => ({ pos: null, color: null, intensity: 0, distance: 10, dSq: 0 }));
const lampCandActive = [];
let lampSmoothLastTime = -1;

let lastAppliedShadows = settings.shadows;
function applyGraphicsSettings() {
  const pr = getRenderPixelRatio();
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) {
    composer.setPixelRatio(pr);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  if (bloomPass) {
    bloomPass.enabled = settings.bloom;
    bloomPass.setSize(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5)));
  }
  updateFxaaRes();

  const shadowSz = settings.gfxPreset === 'high' && !isTouch ? 1024 : 512;
  if (flashlight.shadow.mapSize.x !== shadowSz) {
    flashlight.shadow.mapSize.set(shadowSz, shadowSz);
    if (flashlight.shadow.map) {
      flashlight.shadow.map.dispose();
      flashlight.shadow.map = null;
    }
  }
  if (lastAppliedShadows !== settings.shadows) {
    lastAppliedShadows = settings.shadows;
    renderer.shadowMap.enabled = settings.shadows;
    flashlight.castShadow = settings.shadows;
    scene.traverse((obj) => {
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => { m.needsUpdate = true; });
        else obj.material.needsUpdate = true;
      }
    });
  }
  if (dust && dust.points) {
    dust.points.visible = settings.dust;
  }
}

// Отложенные ссылки (заполняются поэтапно в bootstrap() за экраном загрузки)
let appReady = false;
let level = null;
const audio = new HorrorAudio();
audio.setVolume(settings.volume);
let entity = null;
let dust = null;
let lastEntityDist = 999;

function triggerNearbySensor(pos, range = 6.5, loudness = 1.9) {
  if (!level || !level.sensors || !entity) return;
  for (const s of level.sensors) {
    if (s.cooldown > 0) continue;
    const dist = Math.hypot(s.pos.x - pos.x, s.pos.z - pos.z);
    if (dist <= range) {
      s.alertTimer = 3.2;
      s.cooldown = 5.5;
      s.ledMat.color.setHex(0xc4322b);
      if (s.ledMat.emissive) s.ledMat.emissive.setHex(0xa8221b);
      audio.playSensorBeep(s.pos);
      entity.hearNoise(s.pos, loudness, 'sensor', game.pos);
    }
  }
}

const physics = new PhysicsWorld(audio, (pos, loudness) => {
  if (!entity) return;
  const v = new THREE.Vector3(pos.x, 0, pos.z);
  entity.hearNoise(v, loudness, 'echo', game.pos);
  triggerNearbySensor(v, 7.0, Math.max(1.8, loudness));
});

const game = {
  phase: 'menu', // 'menu' | 'playing' | 'paused' | 'note' | 'transition' | 'jumpscare' | 'ended'
  stage: 1,
  nextStage: 2,
  hasStarted: false,
  hidingInLocker: null,
  ridingElevator: false,
  rideTimer: 0,
  rideSwapped: false,
  rideClunk: 0,
  echoTrail: [],
  echoReplayTimer: 16,
  notesRead: new Set(),
  inventory: { batteries: 0, stones: 0, notes: [] },
  transitionTimer: 0,
  pos: new THREE.Vector3(3.6, 1.66, 3.6),
  yaw: -Math.PI * 0.5,
  pitch: 0,
  targetYaw: -Math.PI * 0.5,
  targetPitch: 0,
  eyeHeight: 1.66,
  stamina: 1.0,
  battery: 1.0,
  flashlightOn: true,
  fusesCarried: 0,
  fusesInstalled: 0,
  crouching: false,
  wasCrouching: false,
  crouchVel: 0,
  crouchDipPitch: 0,
  lastCrouchSound: 0,
  sprinting: false,
  bobTime: 0,
  bobBlend: 0,
  lastBobSign: 1,
  stepSide: 1,
  stepDip: 0,
  stepDipVel: 0,
  stepRoll: 0,
  stepRollVel: 0,
  stepPitch: 0,
  stepPitchVel: 0,
  stepLat: 0,
  stepLatVel: 0,
  strafeRoll: 0,
  movePitch: 0,
  camRollSway: 0,
  camRollVel: 0,
  camPitchLag: 0,
  stompShake: 0,
  stompSign: 1,
  heartPulse: 0,
  prevEntityMode: 'patrol',
  threatCharge: 0,
  spawnGrace: 2.5,
  godMode: false,
  freezeEntity: false,
  fullBright: false,
  scareTimer: 0,
  scareBasePos: new THREE.Vector3(),
  scareFwd: new THREE.Vector3(),
  elapsed: 0,
  activeTarget: null,
  endType: null,
  menuOrbit: 0,
};

const keys = new Set();
const flashPosTmp = new THREE.Vector3();
const flashLookTmp = new THREE.Vector3();
const flashDirCur = new THREE.Vector3(1, 0, 0);
const forwardTmp = new THREE.Vector3();
const rightTmp = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);

function disposeLevel(oldLevel) {
  if (!oldLevel) return;
  scene.remove(oldLevel.levelGroup);
  const geos = new Set();
  oldLevel.levelGroup.traverse((obj) => {
    if (obj.geometry && !(obj.geometry.userData && obj.geometry.userData.shared)) geos.add(obj.geometry);
  });
  geos.forEach((g) => g.dispose());
  if (oldLevel.disposableMats) {
    for (const m of oldLevel.disposableMats) m.dispose();
  }
}

function loadStage(stage, keepElapsed = false) {
  disposeLevel(level);
  game.stage = stage;
  level = buildLevel(scene, stage);

  if (stage === 2) {
    scene.background.setHex(0x070a0d);
    scene.fog.color.setHex(0x070a0d);
    scene.fog.density = 0.072;
    hemiLight.color.setHex(0x495a66);
    hemiLight.groundColor.setHex(0x20262a);
    beamMat.uniforms.uColor.value.setHex(0xdce8ee);
  } else {
    scene.background.setHex(0x080a0b);
    scene.fog.color.setHex(0x080a0b);
    scene.fog.density = 0.068;
    hemiLight.color.setHex(0x525d62);
    hemiLight.groundColor.setHex(0x262926);
    beamMat.uniforms.uColor.value.setHex(0xf0e3ca);
  }

  game.pos.set(level.spawnPlayer.x, 1.66, level.spawnPlayer.z);
  game.yaw = level.spawnPlayer.yaw;
  game.pitch = 0;
  game.targetYaw = level.spawnPlayer.yaw;
  game.targetPitch = 0;
  game.eyeHeight = 1.66;
  game.stamina = 1.0;
  game.fusesCarried = 0;
  game.fusesInstalled = 0;
  game.officeUnlocked = false;
  game.surgeBlackout = 0;
  game.crouching = false;
  game.wasCrouching = false;
  game.crouchVel = 0;
  game.crouchDipPitch = 0;
  game.sprinting = false;
  game.bobTime = 0;
  game.bobBlend = 0;
  game.lastBobSign = 1;
  game.stepSide = 1;
  game.stepDip = 0;
  game.stepDipVel = 0;
  game.stepRoll = 0;
  game.stepRollVel = 0;
  game.stepPitch = 0;
  game.stepPitchVel = 0;
  game.stepLat = 0;
  game.stepLatVel = 0;
  game.strafeRoll = 0;
  game.movePitch = 0;
  game.camRollSway = 0;
  game.camRollVel = 0;
  game.camPitchLag = 0;
  game.stompShake = 0;
  game.heartPulse = 0;
  game.prevEntityMode = 'patrol';
  game.threatCharge = 0;
  game.spawnGrace = 2.5;
  game.hidingInLocker = null;
  if (hideOverlay) hideOverlay.classList.add('hidden');
  game.echoTrail = [];
  game.echoReplayTimer = 16;
  game.ridingElevator = false;
  game.rideTimer = 0;
  lastEntityDist = 999;
  game.activeTarget = null;
  damageVignette.style.background = '';
  resetTouchState();

  if (!keepElapsed) {
    game.elapsed = 0;
    game.battery = 1.0;
    game.flashlightOn = true;
    game.notesRead.clear();
    game.inventory.batteries = 0;
    game.inventory.stones = 0;
    game.inventory.notes = [];
  }

  entity.patrolTiles = level.patrolTiles;
  entity.reset(level.spawnEntity);
  physics.loadLevelPhysics(level.wallBoxes, level.physicsSpecs);
  if (audio.initialized) {
    audio.registerFlickerLamps(level.lamps);
    if (audio.powerHumGain) audio.powerHumGain.gain.value = 0;
  }
  updateHUD();
}

function resetGameState() {
  game.scareTimer = 0;
  game.transitionTimer = 0;
  game.endType = null;
  noteOverlay.classList.add('hidden');
  invOverlay.classList.add('hidden');
  chapterCard.classList.add('hidden');
  loadStage(1, false);
}

let lastBatteryPct = -1;
let lastVigOp = '';
let lastVigBg = '';
function setVignetteOpacity(v) {
  const s = v.toFixed(2);
  if (s !== lastVigOp) {
    lastVigOp = s;
    damageVignette.style.opacity = s;
  }
}
function setVignetteBackground(bg) {
  if (bg !== lastVigBg) {
    lastVigBg = bg;
    damageVignette.style.background = bg;
  }
}

function updateHUD(force = false) {
  const pct = Math.max(0, Math.min(100, Math.round(game.battery * 100)));
  if (force || pct !== lastBatteryPct) {
    lastBatteryPct = pct;
    batteryFill.style.width = `${pct}%`;
    batteryFill.classList.toggle('low', game.battery < 0.22);
  }

  if (game.stage === 1) {
    hudCounter.title = 'Предохранители';
    const filled = game.fusesCarried + game.fusesInstalled;
    fuseSlots.forEach((slot, idx) => {
      slot.classList.remove('hidden');
      slot.classList.toggle('filled', idx < filled);
    });
  } else {
    hudCounter.title = 'Вентили';
    const turned = level.valves.filter((v) => v.turned).length;
    fuseSlots.forEach((slot, idx) => {
      slot.classList.toggle('hidden', idx >= 2);
      slot.classList.toggle('filled', idx < turned);
    });
  }
}

function updateBatteryHUD() {
  const pct = Math.max(0, Math.min(100, Math.round(game.battery * 100)));
  if (pct !== lastBatteryPct) {
    lastBatteryPct = pct;
    batteryFill.style.width = `${pct}%`;
    batteryFill.classList.toggle('low', game.battery < 0.22);
  }
}

function isInPuddle(x, z) {
  for (const p of level.puddles) {
    const dx = x - p.x;
    const dz = z - p.z;
    if (dx * dx + dz * dz < p.radius * p.radius) return true;
  }
  return false;
}

function resolveCollisions(pos, radius = 0.42) {
  for (const box of level.colliders) {
    if (box.disabled) continue;
    const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
    const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        const toLeft = Math.abs(pos.x - box.minX);
        const toRight = Math.abs(box.maxX - pos.x);
        const toTop = Math.abs(pos.z - box.minZ);
        const toBot = Math.abs(box.maxZ - pos.z);
        const m = Math.min(toLeft, toRight, toTop, toBot);
        if (m === toLeft) pos.x = box.minX - radius;
        else if (m === toRight) pos.x = box.maxX + radius;
        else if (m === toTop) pos.z = box.minZ - radius;
        else pos.z = box.maxZ + radius;
      }
    }
  }
}

function requestLock() {
  if (isTouch) return;
  try {
    const res = canvas.requestPointerLock({ unadjustedMovement: true });
    if (res && typeof res.catch === 'function') {
      res.catch(() => {
        try {
          const r2 = canvas.requestPointerLock();
          if (r2 && typeof r2.catch === 'function') r2.catch(() => {});
        } catch {}
      });
    }
  } catch {
    try {
      const r2 = canvas.requestPointerLock();
      if (r2 && typeof r2.catch === 'function') r2.catch(() => {});
    } catch {}
  }
}

function showMenuSubPanel(which) {
  menuMain.classList.toggle('hidden', which !== 'main');
  panelSaves.classList.toggle('hidden', which !== 'saves');
  panelDebug.classList.toggle('hidden', which !== 'debug');
  panelControls.classList.toggle('hidden', which !== 'controls');
  panelSettings.classList.toggle('hidden', which !== 'settings');
}

function syncDebugPanel() {
  if (dbgGod) {
    dbgGod.textContent = `Бессмертие: ${game.godMode ? 'вкл' : 'выкл'}`;
    dbgGod.classList.toggle('active', game.godMode);
  }
  if (dbgFreeze) {
    dbgFreeze.textContent = `Эхо: ${game.freezeEntity ? 'пауза' : 'активно'}`;
    dbgFreeze.classList.toggle('active', game.freezeEntity);
  }
  if (dbgBright) {
    dbgBright.textContent = `Свет: ${game.fullBright ? 'макс' : 'норма'}`;
    dbgBright.classList.toggle('active', game.fullBright);
  }
  if (debugInfo && level) {
    const t = worldToTile(game.pos.x, game.pos.z);
    const ed = lastEntityDist < 900 ? `${lastEntityDist.toFixed(1)} м` : '—';
    const modeMap = { dormant: 'спит', investigate: 'ищет', chase: 'охота', retreat: 'уходит' };
    const mStr = entity ? (modeMap[entity.mode] || entity.mode) : '—';
    debugInfo.textContent = `Глава ${game.stage} · ${t.col},${t.row} · Эхо: ${mStr} (${ed})`;
  }
}

function debugTeleport(stage, col, row, yaw) {
  audio.init();
  audio.resume();
  const doTp = () => {
    noteOverlay.classList.add('hidden');
    invOverlay.classList.add('hidden');
    chapterCard.classList.add('hidden');
    endScreen.classList.add('hidden');
    if (game.stage !== stage || !level) {
      loadStage(stage, true);
    }
    game.hasStarted = true;
    game.pos.set(col * 3.6, game.crouching ? 1.04 : 1.66, row * 3.6);
    game.yaw = yaw;
    game.targetYaw = yaw;
    game.pitch = 0;
    game.targetPitch = 0;
    game.threatCharge = 0;
    game.spawnGrace = 2.5;
    audio.registerFlickerLamps(level.lamps);
    audio.setPaused(false);
    updateHUD(true);
    game.phase = 'playing';
    window.__block4Playing = true;
    lastTime = performance.now();
    menuScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    btnStartText.textContent = 'Продолжить';
    btnRestart.classList.remove('hidden');
    if (btnToMenu) btnToMenu.classList.remove('hidden');
    showMenuSubPanel('main');
    requestLock();
  };
  fadeTransition(doTp, 120, 180);
}

// Автосохранение и 3 ручных слота в localStorage
const SAVE_KEY = 'block4_saves_v1';
const SAVE_SLOTS = [
  { id: 'autosave', title: 'Автосохранение', auto: true },
  { id: 'manual_1', title: 'Слот 1', auto: false },
  { id: 'manual_2', title: 'Слот 2', auto: false },
  { id: 'manual_3', title: 'Слот 3', auto: false },
];
let autoSaveTimer = 0;

function readSaves() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function writeSaves(obj) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(obj));
  } catch {}
}

function formatSaveTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function buildSaveSnapshot() {
  const collectedIds = [];
  for (const item of level.interactables) {
    if (!item.collected) continue;
    const key = item.id || item.noteId;
    if (key) collectedIds.push(key);
  }
  const turnedValves = level.valves ? level.valves.filter((v) => v.turned).map((v) => v.id) : [];
  const openedLockers = level.lockers ? level.lockers.filter((lk) => lk.open).map((lk) => lk.id) : [];
  const openedOfficeDoors = level.officeDoors ? level.officeDoors.filter((od) => od.open).map((od) => od.id) : [];
  const panelInstalled = level.panelTarget ? level.panelTarget.installed : 0;
  const summary = game.stage === 1
    ? `Секция II · предохранителей: ${panelInstalled}/3`
    : `Верхний шлюз · вентилей: ${turnedValves.length}/2`;
  return {
    stage: game.stage,
    player: {
      x: game.pos.x,
      z: game.pos.z,
      yaw: game.yaw,
      pitch: game.pitch,
      crouching: game.crouching,
    },
    entity: {
      x: entity.pos.x,
      z: entity.pos.z,
      mode: entity.mode,
    },
    elapsed: game.elapsed,
    battery: game.battery,
    flashlightOn: game.flashlightOn,
    fusesCarried: game.fusesCarried,
    fusesInstalled: game.fusesInstalled,
    notesRead: Array.from(game.notesRead),
    inventory: {
      batteries: game.inventory.batteries,
      stones: game.inventory.stones,
      notes: game.inventory.notes.slice(),
    },
    collectedIds,
    turnedValves,
    openedLockers,
    openedOfficeDoors,
    officeUnlocked: Boolean(game.officeUnlocked),
    panelInstalled,
    savedAt: Date.now(),
    summary,
  };
}

function saveGame(slotId, silent = false) {
  if (!level || !entity) return false;
  const saves = readSaves();
  saves[slotId] = buildSaveSnapshot();
  writeSaves(saves);
  if (!silent) renderSavesPanel();
  return true;
}

function deleteSave(slotId) {
  const saves = readSaves();
  delete saves[slotId];
  writeSaves(saves);
  renderSavesPanel();
}

function openElevatorImmediate() {
  const indHex = game.stage === 1 ? 0x6f8a68 : 0x8e989c;
  level.elevIndicatorMat.color.setHex(indHex);
  if (level.elevIndicatorMat.emissive) level.elevIndicatorMat.emissive.setHex(indHex);
  const col = game.stage === 1 ? 0x6f8a68 : 0x9ca8ad;
  level.elevatorLamp.baseColor.setHex(col);
  level.elevatorLamp.light.color.setHex(col);
  if (level.elevatorLamp.bulbMat.uniforms) level.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(col);
  if (level.elevatorLamp.haloMat) level.elevatorLamp.haloMat.color.setHex(col);
  if (level.elevatorLamp.coneMat) {
    if (level.elevatorLamp.coneMat.uniforms) level.elevatorLamp.coneMat.uniforms.uColor.value.setHex(col);
    else level.elevatorLamp.coneMat.color.setHex(col);
  }
  if (level.exitTarget) {
    level.exitTarget.open = true;
    level.exitTarget.openProgress = 1;
    level.exitTarget.mesh.position.y = level.exitTarget.baseY + 2.55;
  }
  level.elevatorTarget.open = true;
  level.elevatorTarget.openProgress = 1;
  if (level.elevatorTarget.closedCollider) level.elevatorTarget.closedCollider.disabled = true;
  if (level.elevatorTarget.btn2Mat) {
    level.elevatorTarget.btn2Mat.emissive.setHex(0x6f8a68);
    level.elevatorTarget.btn2Mat.emissiveIntensity = 1.1;
  }
  if (level.elevatorTarget.leafL && level.elevatorTarget.leafR) {
    level.elevatorTarget.leafL.position.z = level.elevatorTarget.baseZL - level.elevatorTarget.slideDist;
    level.elevatorTarget.leafR.position.z = level.elevatorTarget.baseZR + level.elevatorTarget.slideDist;
  }
}

function loadSave(slotId) {
  const saves = readSaves();
  const save = saves[slotId];
  if (!save || (save.stage !== 1 && save.stage !== 2) || !save.player) return;

  audio.init();
  audio.resume();

  fadeTransition(() => {
    noteOverlay.classList.add('hidden');
    invOverlay.classList.add('hidden');
    chapterCard.classList.add('hidden');
    endScreen.classList.add('hidden');
    game.scareTimer = 0;
    game.transitionTimer = 0;
    game.endType = null;

    loadStage(save.stage, true);
    game.hasStarted = true;
    game.elapsed = typeof save.elapsed === 'number' ? save.elapsed : 0;
    game.battery = typeof save.battery === 'number' ? Math.max(0, Math.min(1, save.battery)) : 1.0;
    game.flashlightOn = Boolean(save.flashlightOn);
    game.fusesCarried = typeof save.fusesCarried === 'number' ? save.fusesCarried : 0;
    game.fusesInstalled = typeof save.fusesInstalled === 'number' ? save.fusesInstalled : 0;
    game.notesRead = new Set(Array.isArray(save.notesRead) ? save.notesRead : []);
    game.inventory.batteries = save.inventory && typeof save.inventory.batteries === 'number' ? save.inventory.batteries : 0;
    game.inventory.stones = save.inventory && typeof save.inventory.stones === 'number' ? save.inventory.stones : 0;
    game.inventory.notes = save.inventory && Array.isArray(save.inventory.notes) ? save.inventory.notes.slice() : [];

    const crouch = Boolean(save.player.crouching);
    const eyeH = crouch ? 1.04 : 1.66;
    game.crouching = crouch;
    game.wasCrouching = crouch;
    game.eyeHeight = eyeH;
    game.pos.set(save.player.x, eyeH, save.player.z);
    game.yaw = typeof save.player.yaw === 'number' ? save.player.yaw : level.spawnPlayer.yaw;
    game.targetYaw = game.yaw;
    game.pitch = typeof save.player.pitch === 'number' ? Math.max(-1.42, Math.min(1.42, save.player.pitch)) : 0;
    game.targetPitch = game.pitch;

    const collectedSet = new Set(Array.isArray(save.collectedIds) ? save.collectedIds : []);
    for (const item of level.interactables) {
      const key = item.id || item.noteId;
      if (!key || !collectedSet.has(key)) continue;
      item.collected = true;
      if (item.group) item.group.visible = false;
      if (item.halo) item.halo.visible = false;
    }

    if (save.stage === 1 && level.panelTarget && save.panelInstalled > 0) {
      const n = Math.min(3, save.panelInstalled);
      level.panelTarget.installed = n;
      game.fusesInstalled = n;
      for (let i = 0; i < n; i++) {
        level.panelTarget.slotMeshes[i].emissive.setHex(0x6f8a68);
        level.panelTarget.slotMeshes[i].emissiveIntensity = 1.25;
      }
      if (n >= 3) {
        level.panelTarget.panelLight.color.setHex(0x6f8a68);
        openElevatorImmediate();
      }
    }

    if (save.stage === 2 && Array.isArray(save.turnedValves)) {
      const vSet = new Set(save.turnedValves);
      let turnedCount = 0;
      for (const v of level.valves) {
        if (!vSet.has(v.id)) continue;
        v.turned = true;
        v.turnProgress = 1;
        v.wheel.rotation.z = Math.PI * 2.5;
        v.valveRed.color.setHex(0x52684b);
        v.valveRed.emissive.setHex(0x21301d);
        v.light.color.setHex(0x6f8a68);
        turnedCount++;
      }
      if (turnedCount >= 2) openElevatorImmediate();
    }

    if (level.lockers && Array.isArray(save.openedLockers)) {
      const lSet = new Set(save.openedLockers);
      for (const lk of level.lockers) {
        if (!lSet.has(lk.id)) continue;
        lk.open = true;
        lk.openProgress = 1;
        lk.doorL.rotation.y = -1.65;
        lk.doorR.rotation.y = 1.55;
      }
    }
    if (level.officeDoors && Array.isArray(save.openedOfficeDoors)) {
      const oSet = new Set(save.openedOfficeDoors);
      for (const od of level.officeDoors) {
        if (!oSet.has(od.id)) continue;
        od.open = true;
        od.openProgress = 1;
        od.pivot.rotation.y = 1.58;
        od.closedCollider.disabled = true;
      }
    }
    game.officeUnlocked = Boolean(save.officeUnlocked) || save.stage === 2 || save.panelInstalled > 0;
    if (level.officeTerminal && game.officeUnlocked) {
      level.officeTerminal.unlocked = true;
      level.officeTerminal.screenMesh.material = level.officeTerminal.unlockedMat;
      level.officeTerminal.ledMat.color.setHex(0x4b7444);
      level.officeTerminal.ledMat.emissive.setHex(0x3b6334);
    }

    if (save.entity && typeof save.entity.x === 'number' && typeof save.entity.z === 'number') {
      entity.reset({ x: save.entity.x, z: save.entity.z });
      const em = save.entity.mode;
      if (em === 'chase' || em === 'investigate') {
        entity.mode = em;
        entity.root.visible = true;
      } else {
        entity.mode = 'dormant';
        entity.root.visible = false;
      }
    }

    game.spawnGrace = 2.0;
    game.threatCharge = 0;
    autoSaveTimer = 0;
    audio.registerFlickerLamps(level.lamps);
    audio.setPaused(false);
    updateHUD(true);

    game.phase = 'playing';
    window.__block4Playing = true;
    lastTime = performance.now();
    menuScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    btnStartText.textContent = 'Продолжить';
    btnRestart.classList.remove('hidden');
    if (btnToMenu) btnToMenu.classList.remove('hidden');
    showMenuSubPanel('main');
    requestLock();
  }, 220, 300);
}

function renderSavesPanel() {
  if (!savesList) return;
  savesList.innerHTML = '';
  const saves = readSaves();
  const canSaveHere = game.phase === 'paused' && game.hasStarted;

  for (const slot of SAVE_SLOTS) {
    const data = saves[slot.id];
    const row = document.createElement('div');
    row.className = 'save-row';

    const head = document.createElement('div');
    head.className = 'save-head';
    const name = document.createElement('div');
    name.className = 'inv-row-name';
    name.textContent = slot.title;
    const time = document.createElement('div');
    time.className = 'inv-row-sub';
    time.textContent = data ? formatSaveTime(data.savedAt) : 'Пусто';
    head.appendChild(name);
    head.appendChild(time);
    row.appendChild(head);

    if (data && data.summary) {
      const sub = document.createElement('div');
      sub.className = 'inv-row-sub';
      sub.textContent = data.summary;
      row.appendChild(sub);
    }

    const actions = document.createElement('div');
    actions.className = 'save-actions';
    if (canSaveHere && !slot.auto) {
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'inv-action';
      saveBtn.textContent = 'Сохранить';
      saveBtn.addEventListener('click', () => saveGame(slot.id, false));
      actions.appendChild(saveBtn);
    }
    if (data) {
      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'inv-action';
      loadBtn.textContent = 'Загрузить';
      loadBtn.addEventListener('click', () => loadSave(slot.id));
      actions.appendChild(loadBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'inv-action';
      delBtn.textContent = 'Удалить';
      delBtn.addEventListener('click', () => deleteSave(slot.id));
      actions.appendChild(delBtn);
    }
    if (actions.children.length > 0) row.appendChild(actions);
    savesList.appendChild(row);
  }
}

function applyGamma(val) {
  settings.gamma = Math.max(0.65, Math.min(1.65, val));
  renderer.toneMappingExposure = 1.04 * settings.gamma;
  syncSettingsUI();
  saveSettings();
}

function startGame() {
  audio.init();
  audio.resume();
  audio.registerFlickerLamps(level.lamps);

  const isFirstStart = !game.hasStarted;
  const doStart = () => {
    if (isFirstStart) {
      game.hasStarted = true;
      updateHUD(true);
    }
    game.phase = 'playing';
    window.__block4Playing = true;
    lastTime = performance.now();
    audio.setPaused(false);
    menuScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    showMenuSubPanel('main');
    requestLock();
  };

  if (isFirstStart) fadeTransition(doStart, 220, 300);
  else doStart();
}

function pauseGame() {
  if (game.phase !== 'playing') return;
  game.phase = 'paused';
  window.__block4Playing = false;
  keys.clear();
  resetTouchState();
  audio.setPaused(true);
  hud.classList.add('hidden');
  menuTitle.textContent = 'Пауза';
  menuSubtitle.textContent = `${CHAPTERS[game.stage].title} · ${CHAPTERS[game.stage].subtitle}`;
  btnStartText.textContent = 'Продолжить';
  btnRestart.classList.remove('hidden');
  if (btnToMenu) btnToMenu.classList.remove('hidden');
  showMenuSubPanel('main');
  menuScreen.classList.remove('hidden');
}

function returnToMainMenu() {
  fadeTransition(() => {
    resetGameState();
    game.hasStarted = false;
    game.phase = 'menu';
    window.__block4Playing = false;
    keys.clear();
    resetTouchState();
    if (document.pointerLockElement === canvas) {
      try { document.exitPointerLock(); } catch {}
    }
    audio.setPaused(true);
    hud.classList.add('hidden');
    endScreen.classList.add('hidden');
    menuTitle.textContent = 'Блок 4';
    menuSubtitle.textContent = 'Подземный технический ярус';
    btnStartText.textContent = 'Новая игра';
    btnRestart.classList.add('hidden');
    if (btnToMenu) btnToMenu.classList.add('hidden');
    showMenuSubPanel('main');
    menuScreen.classList.remove('hidden');
  }, 220, 280);
}

function openNote(noteId) {
  const data = NOTES[noteId];
  if (!data) return;
  game.notesRead.add(noteId);
  game.phase = 'note';
  keys.clear();
  resetTouchState();
  audio.playPaper();
  if (document.pointerLockElement === canvas) {
    try { document.exitPointerLock(); } catch {}
  }
  hud.classList.add('hidden');
  noteCode.textContent = data.code;
  noteDate.textContent = data.date;
  noteTitle.textContent = data.title;
  noteBody.innerHTML = '';
  for (const para of data.body) {
    const p = document.createElement('p');
    p.textContent = para;
    noteBody.appendChild(p);
  }
  noteOverlay.classList.remove('hidden');
}

function closeNote() {
  if (game.phase !== 'note') return;
  noteOverlay.classList.add('hidden');
  game.phase = 'playing';
  hud.classList.remove('hidden');
  audio.playPaper();
  requestLock();
}

const sharedThrownStoneGeo = new THREE.DodecahedronGeometry(0.068, 0);
sharedThrownStoneGeo.userData.shared = true;

function throwCarriedStone() {
  if (game.inventory.stones <= 0 || !level) return;
  game.inventory.stones -= 1;
  camera.getWorldDirection(forwardTmp);
  const rawX = camera.position.x + forwardTmp.x * 0.42;
  const rawZ = camera.position.z + forwardTmp.z * 0.42;
  const tile = worldToTile(rawX, rawZ);
  const safeStart = isWalkable(tile.col, tile.row);
  const origin = {
    x: safeStart ? rawX : camera.position.x,
    y: Math.max(0.28, camera.position.y - 0.12 + forwardTmp.y * 0.35),
    z: safeStart ? rawZ : camera.position.z,
  };
  const { wallMat } = createWallMaterials();
  const stoneMesh = new THREE.Mesh(sharedThrownStoneGeo, wallMat);
  level.levelGroup.add(stoneMesh);
  physics.throwStone(stoneMesh, origin, forwardTmp, 7.6);
  audio.playThrow();
  if (isTouch) syncTouchButtons();
}

const INV_ICONS = {
  fuse: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',
  battery: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',
  stone: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',
  note: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>',
};

function renderInventory() {
  invList.innerHTML = '';
  const total = game.fusesCarried + game.inventory.batteries + game.inventory.stones + game.inventory.notes.length;
  invCount.textContent = String(total);

  if (total === 0) {
    const empty = document.createElement('div');
    empty.className = 'inv-empty';
    empty.textContent = 'Пусто';
    invList.appendChild(empty);
    return;
  }

  const addRow = (iconSvg, name, sub, actionLabel, onAction) => {
    const row = document.createElement('div');
    row.className = 'inv-row';
    const iconWrap = document.createElement('span');
    iconWrap.innerHTML = iconSvg;
    row.appendChild(iconWrap);

    const info = document.createElement('div');
    info.className = 'inv-row-info';
    const nm = document.createElement('div');
    nm.className = 'inv-row-name';
    nm.textContent = name;
    const sb = document.createElement('div');
    sb.className = 'inv-row-sub';
    sb.textContent = sub;
    info.appendChild(nm);
    info.appendChild(sb);
    row.appendChild(info);

    if (actionLabel && onAction) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'inv-action';
      btn.textContent = actionLabel;
      btn.addEventListener('click', onAction);
      row.appendChild(btn);
    }
    invList.appendChild(row);
  };

  if (game.fusesCarried > 0) {
    addRow(INV_ICONS.fuse, 'Предохранитель', `${game.fusesCarried} шт. · для щитка`, null, null);
  }
  if (game.inventory.batteries > 0) {
    addRow(INV_ICONS.battery, 'Батарейка', `${game.inventory.batteries} шт. · +55% заряда`, 'Использовать', () => {
      if (game.inventory.batteries <= 0 || game.battery >= 0.99) return;
      game.inventory.batteries -= 1;
      game.battery = Math.min(1.0, game.battery + 0.55);
      audio.playPickup('battery');
      updateBatteryHUD();
      renderInventory();
    });
  }
  if (game.inventory.stones > 0) {
    addRow(INV_ICONS.stone, 'Камень', `${game.inventory.stones} шт. · отвлекает по звуку`, 'Бросить', () => {
      closeInventory();
      throwCarriedStone();
    });
  }
  for (const noteId of game.inventory.notes) {
    const data = NOTES[noteId];
    if (!data) continue;
    addRow(INV_ICONS.note, data.title, data.code, 'Открыть', () => {
      invOverlay.classList.add('hidden');
      openNote(noteId);
    });
  }
}

function openInventory() {
  if (game.phase !== 'playing') return;
  game.phase = 'inventory';
  keys.clear();
  resetTouchState();
  if (document.pointerLockElement === canvas) {
    try { document.exitPointerLock(); } catch {}
  }
  hud.classList.add('hidden');
  renderInventory();
  invOverlay.classList.remove('hidden');
}

function closeInventory() {
  if (game.phase !== 'inventory') return;
  invOverlay.classList.add('hidden');
  game.phase = 'playing';
  hud.classList.remove('hidden');
  requestLock();
}

function startChapterTransition(nextStage) {
  game.phase = 'transition';
  game.transitionTimer = 0;
  game.nextStage = nextStage;
  keys.clear();
  hud.classList.add('hidden');
  chapterTitle.textContent = CHAPTERS[nextStage].title;
  chapterSubtitle.textContent = CHAPTERS[nextStage].subtitle;
  chapterCard.classList.remove('hidden');
  audio.playElevatorRide();
}

function triggerJumpscare() {
  game.phase = 'jumpscare';
  game.scareTimer = 0;
  keys.clear();
  resetTouchState();
  hud.classList.add('hidden');
  game.scareBasePos.copy(camera.position);
  camera.getWorldDirection(game.scareFwd);
  game.scareFwd.y = 0;
  if (game.scareFwd.lengthSq() < 0.001) game.scareFwd.set(0, 0, -1);
  game.scareFwd.normalize();
  audio.playCaughtScare();
}

function endGame(type) {
  game.phase = 'ended';
  window.__block4Playing = false;
  game.endType = type;
  keys.clear();
  resetTouchState();
  if (document.pointerLockElement === canvas) {
    try { document.exitPointerLock(); } catch {}
  }
  hud.classList.add('hidden');
  menuScreen.classList.add('hidden');
  noteOverlay.classList.add('hidden');
  invOverlay.classList.add('hidden');
  chapterCard.classList.add('hidden');
  endScreen.classList.remove('hidden');

  const sec = Math.floor(game.elapsed);
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  const timeStr = `${String(m).padStart(2, '0')}:${s}`;
  const isWin = type === 'win';
  if (endPanel) endPanel.classList.toggle('is-win', isWin);

  if (isWin) {
    audio.playWindExit();
    endTitle.textContent = 'Выход';
    endSubtitle.textContent = 'Шлюз закрылся за спиной.';
  } else {
    endTitle.textContent = 'Вы погибли';
    endSubtitle.textContent = entity && entity.lastCause === 'sensor'
      ? 'Сработал датчик тревоги.'
      : 'Эхо оказалось слишком близко.';
  }

  if (endStats) {
    endStats.innerHTML = '';
    const rows = game.stage === 1
      ? [
        ['Сектор', 'Секция II'],
        ['Предохранители', `${game.fusesInstalled} / 3`],
      ]
      : [
        ['Сектор', 'Верхний шлюз'],
        ['Вентили', `${level.valves.filter((v) => v.turned).length} / 2`],
      ];
    rows.push(['Записки', `${game.notesRead.size} / 3`]);
    rows.push(['Время', timeStr]);
    for (const [k, v] of rows) {
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      endStats.appendChild(dt);
      endStats.appendChild(dd);
    }
  }
}

function findInteractTarget() {
  camera.getWorldDirection(forwardTmp);
  let best = null;
  let bestScore = -1;

  for (const item of level.interactables) {
    if (item.collected) continue;
    if (item.requiresOpenLocker && !item.requiresOpenLocker.open) continue;
    if (item.requiresOpenElevator && (!level.elevatorTarget || !level.elevatorTarget.open || game.ridingElevator)) continue;
    const hp = item.type === 'debris' && !item.requiresOpenLocker ? item.group.position : item.hitPos;
    const dx = hp.x - camera.position.x;
    const dy = hp.y - camera.position.y;
    const dz = hp.z - camera.position.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist > 2.65) continue;

    const dot = (dx * forwardTmp.x + dy * forwardTmp.y + dz * forwardTmp.z) / Math.max(dist, 0.001);
    if (dot < 0.87) continue;

    const score = dot - dist * 0.08;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best;
}

function getInteractLabel(item) {
  if (!item) return '';
  if (item.type === 'fuse') return 'Предохранитель для щитка';
  if (item.type === 'battery') return 'Взять батарейку';
  if (item.type === 'debris') return item.label || 'Подобрать камень';
  if (item.type === 'note') return 'Взять и прочитать журнал';
  if (item.type === 'locker') return item.open ? 'Закрыть шкаф' : 'Открыть шкаф';
  if (item.type === 'office_door') return item.open ? 'Закрыть дверь' : 'Открыть дверь';
  if (item.type === 'office_terminal') return item.unlocked ? 'Блокировка щитка снята' : 'Снять блокировку щитка';
  if (item.type === 'locker_hide') return 'Спрятаться';
  if (item.type === 'valve') {
    return item.turned ? 'Давление сброшено' : 'Сбросить давление';
  }
  if (item.type === 'panel') {
    if (item.installed >= 3) return 'Питание подано';
    if (!game.officeUnlocked) return 'Заблокировано · терминал в офисе 104';
    if (game.fusesCarried > 0) {
      const toInsert = Math.min(3 - item.installed, game.fusesCarried);
      return toInsert > 1
        ? `Вставить все предохранители (${toInsert} шт.)`
        : `Вставить предохранитель (${item.installed}/3)`;
    }
    return `Нужны предохранители (${item.installed}/3)`;
  }
  if (item.type === 'elevator') {
    if (game.stage === 1) {
      if (!level.panelTarget || level.panelTarget.installed < 3) return 'Нет питания';
      return item.open ? 'Войдите в лифт' : 'Вызвать лифт';
    }
    return item.open ? 'Выход на 2 этаж' : 'Лифт закрыт';
  }
  if (item.type === 'exit_airlock') {
    const turned = level.valves.filter((v) => v.turned).length;
    if (turned < 2) return `Шлюз под давлением (${turned}/2)`;
    return 'Выйти наружу';
  }
  if (item.type === 'elevator_btn2') return 'Этаж 2';
  return item.label || '';
}

function exitHidingLocker() {
  const lk = game.hidingInLocker;
  if (!lk) return;
  game.hidingInLocker = null;
  if (hideOverlay) hideOverlay.classList.add('hidden');
  lk.open = true;
  game.pos.set(lk.exitPos.x, 1.66, lk.exitPos.z);
  game.eyeHeight = 1.66;
  game.crouching = false;
  game.wasCrouching = false;
  audio.playLockerDoor(true, lk.hitPos);
}

function performInteract() {
  if (game.hidingInLocker) {
    exitHidingLocker();
    return;
  }
  const item = game.activeTarget;
  if (!item) return;

  if (item.type === 'note') {
    item.collected = true;
    item.group.visible = false;
    if (!game.inventory.notes.includes(item.noteId)) {
      game.inventory.notes.push(item.noteId);
    }
    openNote(item.noteId);
    saveGame('autosave', true);
    return;
  }

  if (item.type === 'office_door') {
    item.open = !item.open;
    if (item.closedCollider) item.closedCollider.disabled = item.open;
    audio.playLockerDoor(item.open, item.hitPos);
    entity.hearNoise(item.hitPos, item.open ? 0.95 : 0.85, 'echo', game.pos);
    return;
  }
  if (item.type === 'office_terminal') {
    if (!item.unlocked) {
      item.unlocked = true;
      game.officeUnlocked = true;
      item.screenMesh.material = item.unlockedMat;
      item.ledMat.color.setHex(0x4b7444);
      item.ledMat.emissive.setHex(0x3b6334);
      audio.playInstallFuse(1);
      // Громкий щелчок реле — заскриптованный подход «Эхо» к стеклу двери Офиса 104 по открытому коридору (11,3) -> (9,3)!
      if (entity) {
        if (entity.mode === 'dormant') {
          entity.pos.set(11 * TILE, 0, 3 * TILE);
          entity.root.position.set(entity.pos.x, 0, entity.pos.z);
          entity.root.visible = true;
        }
        entity.wakeUp(new THREE.Vector3(9 * TILE, 0, 3 * TILE), null, 15, 'echo');
      }
      audio.playEchoFootstep(new THREE.Vector3(10 * TILE, 0, 3 * TILE));
      saveGame('autosave', true);
    }
    return;
  }
  if (item.type === 'locker') {
    item.open = !item.open;
    audio.playLockerDoor(item.open, item.hitPos);
    entity.hearNoise(item.hitPos, item.open ? 0.95 : 0.78, 'echo', game.pos);
    return;
  }
  if (item.type === 'locker_hide' && item.locker) {
    const lk = item.locker;
    game.hidingInLocker = lk;
    lk.open = false;
    game.flashlightOn = false;
    keys.clear();
    resetTouchState();
    game.pos.set(lk.insidePos.x, 1.52, lk.insidePos.z);
    game.eyeHeight = 1.52;
    game.yaw = lk.outYaw;
    game.targetYaw = lk.outYaw;
    game.pitch = 0;
    game.targetPitch = 0;
    if (hideOverlay) hideOverlay.classList.remove('hidden');
    audio.playLockerDoor(false, lk.hitPos);
    return;
  }

  if (item.type === 'debris') {
    item.collected = true;
    item.group.visible = false;
    if (!item.requiresOpenLocker) physics.pickupDebris(item.group);
    game.inventory.stones += 1;
    audio.playPickup('stone');
    if (isTouch) syncTouchButtons();
    return;
  }

  if (item.type === 'fuse') {
    item.collected = true;
    item.group.visible = false;
    if (item.halo) item.halo.visible = false;
    game.fusesCarried += 1;
    audio.playPickup('fuse');
    entity.hearNoise(game.pos, 0.65);
    updateHUD();
    saveGame('autosave', true);
  } else if (item.type === 'battery') {
    item.collected = true;
    item.group.visible = false;
    if (item.halo) item.halo.visible = false;
    game.inventory.batteries += 1;
    audio.playPickup('battery');
  } else if (item.type === 'valve') {
    if (!item.turned) {
      item.turned = true;
      item.valveRed.color.setHex(0x52684b);
      item.valveRed.emissive.setHex(0x21301d);
      item.light.color.setHex(0x6f8a68);
      audio.playValveTurn();
      entity.hearNoise(item.hitPos, 3.6, 'echo', game.pos);
      triggerNearbySensor(item.hitPos, 9.0, 2.4);
      updateHUD();

      const turnedCount = level.valves.filter((v) => v.turned).length;
      if (turnedCount >= 2) {
        level.elevIndicatorMat.color.setHex(0x8e989c);
        if (level.elevIndicatorMat.emissive) level.elevIndicatorMat.emissive.setHex(0x768288);
        level.elevatorLamp.baseColor.setHex(0x9ca8ad);
        level.elevatorLamp.light.color.setHex(0x9ca8ad);
        if (level.elevatorLamp.bulbMat.uniforms) level.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(0x9ca8ad);
        if (level.elevatorLamp.haloMat) level.elevatorLamp.haloMat.color.setHex(0x9ca8ad);
        if (level.elevatorLamp.coneMat) {
          if (level.elevatorLamp.coneMat.uniforms) level.elevatorLamp.coneMat.uniforms.uColor.value.setHex(0x9ca8ad);
          else level.elevatorLamp.coneMat.color.setHex(0x9ca8ad);
        }
        if (level.exitTarget) level.exitTarget.open = true;
        setTimeout(() => audio.playElevatorOpen(), 450);
        entity.hearNoise(level.exitTarget ? level.exitTarget.hitPos : level.elevatorTarget.hitPos, 4.0);
      }
      saveGame('autosave', true);
    }
  } else if (item.type === 'panel') {
    if (!game.officeUnlocked) {
      audio.playFlashlightClick(false);
      return;
    }
    if (item.installed < 3 && game.fusesCarried > 0) {
      const countToInsert = Math.min(3 - item.installed, game.fusesCarried);
      for (let k = 0; k < countToInsert; k++) {
        const idx = item.installed;
        game.fusesCarried -= 1;
        item.installed += 1;
        game.fusesInstalled = item.installed;
        item.slotMeshes[idx].emissive.setHex(0x6f8a68);
        item.slotMeshes[idx].emissiveIntensity = 1.25;
        const stepCount = item.installed;
        setTimeout(() => audio.playInstallFuse(stepCount), k * 190);
      }
      entity.hearNoise(item.hitPos, 1.85, 'echo', game.pos);
      triggerNearbySensor(item.hitPos, 8.0, 2.2);
      updateHUD();

      if (item.installed === 2 && game.stage === 1) {
        // Короткая просадка/перегорание автомата при вставке 2-го предохранителя
        game.surgeBlackout = 2.1;
        audio.playSpark(item.hitPos);
      }
      if (item.installed >= 3) {
        item.panelLight.color.setHex(0x6f8a68);
        level.elevIndicatorMat.color.setHex(0x6f8a68);
        if (level.elevIndicatorMat.emissive) level.elevIndicatorMat.emissive.setHex(0x526f4c);
        level.elevatorLamp.baseColor.setHex(0x6f8a68);
        level.elevatorLamp.light.color.setHex(0x6f8a68);
        if (level.elevatorLamp.bulbMat.uniforms) level.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(0x6f8a68);
        if (level.elevatorLamp.haloMat) level.elevatorLamp.haloMat.color.setHex(0x6f8a68);
        if (level.elevatorLamp.coneMat) {
          if (level.elevatorLamp.coneMat.uniforms) level.elevatorLamp.coneMat.uniforms.uColor.value.setHex(0x6f8a68);
          else level.elevatorLamp.coneMat.color.setHex(0x6f8a68);
        }
        level.elevatorTarget.open = true;
        if (level.elevatorTarget.closedCollider) level.elevatorTarget.closedCollider.disabled = true;
        if (level.elevatorTarget.btn2Mat) {
          level.elevatorTarget.btn2Mat.emissive.setHex(0x6f8a68);
          level.elevatorTarget.btn2Mat.emissiveIntensity = 1.1;
        }
        setTimeout(() => audio.playElevatorOpen(), countToInsert * 190 + 120);
        entity.hearNoise(level.elevatorTarget.hitPos, 4.0);
      }
      saveGame('autosave', true);
    }
  } else if (item.type === 'elevator_btn2') {
    if (game.stage === 1 && level.elevatorTarget.open && !game.ridingElevator) {
      game.ridingElevator = true;
      game.rideTimer = 0;
      game.rideSwapped = false;
      game.rideClunk = 0;
      game.spawnGrace = 8.0;
      level.elevatorTarget.open = false;
      if (level.elevatorTarget.closedCollider) level.elevatorTarget.closedCollider.disabled = false;
      audio.playFlashlightClick(true);
      audio.playElevatorRide();
    }
  } else if (item.type === 'exit_airlock') {
    if (game.stage === 2 && item.open) {
      endGame('win');
    }
  } else if (item.type === 'elevator') {
    // На 2-м этаже лифт уже открыт при прибытии
  }
}

// Обработчики UI
btnStart.addEventListener('click', startGame);
btnNoteClose.addEventListener('click', closeNote);
btnInvClose.addEventListener('click', closeInventory);
btnSaves.addEventListener('click', () => {
  renderSavesPanel();
  showMenuSubPanel('saves');
});
btnSavesBack.addEventListener('click', () => showMenuSubPanel('main'));
if (btnDebugOpen) {
  btnDebugOpen.addEventListener('click', () => {
    syncDebugPanel();
    showMenuSubPanel('debug');
  });
}
if (btnDebugBack) btnDebugBack.addEventListener('click', () => showMenuSubPanel('main'));
if (dbgGod) {
  dbgGod.addEventListener('click', () => {
    game.godMode = !game.godMode;
    if (game.godMode) game.threatCharge = 0;
    syncDebugPanel();
  });
}
if (dbgFreeze) {
  dbgFreeze.addEventListener('click', () => {
    game.freezeEntity = !game.freezeEntity;
    if (entity && entity.root) entity.root.visible = !game.freezeEntity;
    syncDebugPanel();
  });
}
if (dbgBright) {
  dbgBright.addEventListener('click', () => {
    game.fullBright = !game.fullBright;
    hemiLight.intensity = game.fullBright ? 1.85 : 0.56;
    scene.environmentIntensity = game.fullBright ? 0.55 : 0.20;
    renderer.toneMappingExposure = game.fullBright ? 1.35 * settings.gamma : 1.04 * settings.gamma * curExposureMult;
    syncDebugPanel();
  });
}
if (dbgBattery) {
  dbgBattery.addEventListener('click', () => {
    game.battery = 1.0;
    game.flashlightOn = true;
    updateBatteryHUD();
    syncDebugPanel();
  });
}
if (dbgFuses) {
  dbgFuses.addEventListener('click', () => {
    game.fusesCarried = Math.min(3, game.fusesCarried + 3);
    updateHUD(true);
    syncDebugPanel();
  });
}
if (dbgStones) {
  dbgStones.addEventListener('click', () => {
    game.inventory.stones += 5;
    if (isTouch) syncTouchButtons();
    syncDebugPanel();
  });
}
if (dbgOpenDoor) {
  dbgOpenDoor.addEventListener('click', () => {
    if (!level) return;
    if (game.stage === 1 && level.panelTarget) {
      game.officeUnlocked = true;
      if (level.officeTerminal && !level.officeTerminal.unlocked) {
        level.officeTerminal.unlocked = true;
        level.officeTerminal.screenMesh.material = level.officeTerminal.unlockedMat;
        level.officeTerminal.ledMat.color.setHex(0x4b7444);
        level.officeTerminal.ledMat.emissive.setHex(0x3b6334);
      }
      level.panelTarget.installed = 3;
      game.fusesInstalled = 3;
      level.panelTarget.slotMeshes.forEach((m) => {
        m.emissive.setHex(0x6f8a68);
        m.emissiveIntensity = 1.25;
      });
      level.panelTarget.panelLight.color.setHex(0x6f8a68);
    } else if (game.stage === 2 && level.valves) {
      for (const v of level.valves) {
        v.turned = true;
        v.turnProgress = 1;
        v.wheel.rotation.z = Math.PI * 2.5;
        v.valveRed.color.setHex(0x52684b);
        v.valveRed.emissive.setHex(0x21301d);
        v.light.color.setHex(0x6f8a68);
      }
    }
    openElevatorImmediate();
    updateHUD(true);
    syncDebugPanel();
  });
}
if (dbgWake) {
  dbgWake.addEventListener('click', () => {
    if (entity) {
      game.freezeEntity = false;
      entity.wakeUp(game.pos, game.pos, 18, 'echo');
      audio.playSpotStinger();
    }
    syncDebugPanel();
  });
}
if (dbgKill) {
  dbgKill.addEventListener('click', () => {
    menuScreen.classList.add('hidden');
    endGame('caught');
  });
}
dbgTpButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const st = Number(btn.dataset.stage) || 1;
    const c = Number(btn.dataset.c) || 1;
    const r = Number(btn.dataset.r) || 1;
    const yaw = Number(btn.dataset.yaw) || 0;
    debugTeleport(st, c, r, yaw);
  });
});
btnControls.addEventListener('click', () => showMenuSubPanel('controls'));
btnControlsBack.addEventListener('click', () => showMenuSubPanel('main'));
btnSettings.addEventListener('click', () => showMenuSubPanel('settings'));
btnSettingsBack.addEventListener('click', () => showMenuSubPanel('main'));

btnRestart.addEventListener('click', () => {
  fadeTransition(() => {
    resetGameState();
    startGame();
  }, 220, 280);
});

btnRetry.addEventListener('click', () => {
  fadeTransition(() => {
    resetGameState();
    startGame();
  }, 220, 280);
});

if (btnToMenu) btnToMenu.addEventListener('click', returnToMainMenu);
if (btnEndMenu) btnEndMenu.addEventListener('click', returnToMainMenu);

if (optGamma) {
  optGamma.addEventListener('input', () => applyGamma(parseFloat(optGamma.value)));
}
if (optCalibGamma) {
  optCalibGamma.addEventListener('input', () => applyGamma(parseFloat(optCalibGamma.value)));
}
if (btnCalibDone) {
  btnCalibDone.addEventListener('click', () => {
    settings.calibrated = true;
    saveSettings();
    fadeTransition(() => {
      calibScreen.classList.add('hidden');
      menuScreen.classList.remove('hidden');
    }, 220, 300);
  });
}

optSensitivity.addEventListener('input', () => {
  settings.sensitivity = parseFloat(optSensitivity.value);
  valSensitivity.textContent = settings.sensitivity.toFixed(1);
  saveSettings();
});

optVolume.addEventListener('input', () => {
  settings.volume = parseFloat(optVolume.value);
  valVolume.textContent = `${Math.round(settings.volume * 100)}%`;
  audio.setVolume(settings.volume);
  saveSettings();
});

optInvertY.addEventListener('change', () => {
  settings.invertY = optInvertY.checked;
  saveSettings();
});

presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const p = btn.dataset.preset;
    if (!GFX_PRESETS[p]) return;
    settings.gfxPreset = p;
    Object.assign(settings, GFX_PRESETS[p](isTouch));
    syncSettingsUI();
    applyGraphicsSettings();
    saveSettings();
  });
});

if (optResScale) {
  optResScale.addEventListener('input', () => {
    settings.resScale = parseFloat(optResScale.value);
    settings.gfxPreset = 'custom';
    valResScale.textContent = `${Math.round(settings.resScale * 100)}%`;
    presetBtns.forEach((b) => b.classList.remove('active'));
    applyGraphicsSettings();
    saveSettings();
  });
}
if (optShadows) {
  optShadows.addEventListener('change', () => {
    settings.shadows = optShadows.checked;
    settings.gfxPreset = 'custom';
    presetBtns.forEach((b) => b.classList.remove('active'));
    applyGraphicsSettings();
    saveSettings();
  });
}
if (optDust) {
  optDust.addEventListener('change', () => {
    settings.dust = optDust.checked;
    settings.gfxPreset = 'custom';
    presetBtns.forEach((b) => b.classList.remove('active'));
    applyGraphicsSettings();
    saveSettings();
  });
}
if (optBloom) {
  optBloom.addEventListener('change', () => {
    settings.bloom = optBloom.checked;
    settings.gfxPreset = 'custom';
    presetBtns.forEach((b) => b.classList.remove('active'));
    applyGraphicsSettings();
    saveSettings();
  });
}
if (optFps60) {
  optFps60.addEventListener('change', () => {
    settings.fps60 = optFps60.checked;
    saveSettings();
  });
}

document.addEventListener('pointerlockchange', () => {
  if (isTouch) return;
  const locked = document.pointerLockElement === canvas;
  if (!locked && game.phase === 'playing') {
    pauseGame();
  }
});

document.addEventListener('mousemove', (e) => {
  if (isTouch || game.phase !== 'playing' || document.pointerLockElement !== canvas) return;
  if (Math.abs(e.movementX) > 280 || Math.abs(e.movementY) > 280) return;

  const baseSens = 0.00215 * settings.sensitivity;
  const invert = settings.invertY ? -1 : 1;
  game.targetYaw -= e.movementX * baseSens;
  game.targetPitch -= e.movementY * baseSens * invert;
  game.targetPitch = Math.max(-1.42, Math.min(1.42, game.targetPitch));
});

canvas.addEventListener('mousedown', (e) => {
  if (isTouch || game.phase !== 'playing') return;
  if (document.pointerLockElement !== canvas) {
    requestLock();
    return;
  }
  if (e.button === 0) performInteract();
});

// Сенсорный обзор по экрану + левый виртуальный джойстик + кнопки действий
const updateJoystickFromPointer = (clientX, clientY) => {
  const maxR = 36;
  const dx = clientX - touchState.joyOriginX;
  const dy = clientY - touchState.joyOriginY;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(maxR, dist);
  const nx = dist > 0.001 ? dx / dist : 0;
  const ny = dist > 0.001 ? dy / dist : 0;
  const raw = clamped / maxR;
  const dead = raw < 0.12 ? 0 : (raw - 0.12) / 0.88;
  touchState.joyX = nx * dead;
  touchState.joyY = ny * dead;
  touchStick.style.transform = `translate3d(${(nx * clamped).toFixed(1)}px, ${(ny * clamped).toFixed(1)}px, 0)`;
};

touchJoystick.addEventListener('pointerdown', (e) => {
  if (game.phase !== 'playing' || touchState.joyId !== null) return;
  e.preventDefault();
  e.stopPropagation();
  const rect = touchJoystick.getBoundingClientRect();
  touchState.joyId = e.pointerId;
  touchState.joyOriginX = rect.left + rect.width * 0.5;
  touchState.joyOriginY = rect.top + rect.height * 0.5;
  try { touchJoystick.setPointerCapture(e.pointerId); } catch {}
  updateJoystickFromPointer(e.clientX, e.clientY);
});

touchJoystick.addEventListener('pointermove', (e) => {
  if (e.pointerId !== touchState.joyId) return;
  e.preventDefault();
  updateJoystickFromPointer(e.clientX, e.clientY);
});

const releaseJoystick = (e) => {
  if (e.pointerId !== touchState.joyId) return;
  touchState.joyId = null;
  touchState.joyX = 0;
  touchState.joyY = 0;
  touchStick.style.transform = '';
};
touchJoystick.addEventListener('pointerup', releaseJoystick);
touchJoystick.addEventListener('pointercancel', releaseJoystick);

canvas.addEventListener('pointerdown', (e) => {
  if (!isTouch || game.phase !== 'playing' || touchState.lookId !== null) return;
  e.preventDefault();
  touchState.lookId = e.pointerId;
  touchState.lookLastX = e.clientX;
  touchState.lookLastY = e.clientY;
});

window.addEventListener('pointermove', (e) => {
  if (!isTouch || e.pointerId !== touchState.lookId || game.phase !== 'playing') return;
  const dx = e.clientX - touchState.lookLastX;
  const dy = e.clientY - touchState.lookLastY;
  touchState.lookLastX = e.clientX;
  touchState.lookLastY = e.clientY;
  if (Math.abs(dx) > 160 || Math.abs(dy) > 160) return;

  const touchSens = 0.0044 * settings.sensitivity;
  const invert = settings.invertY ? -1 : 1;
  game.targetYaw -= dx * touchSens;
  game.targetPitch -= dy * touchSens * invert;
  game.targetPitch = Math.max(-1.42, Math.min(1.42, game.targetPitch));
});

const releaseLook = (e) => {
  if (e.pointerId !== touchState.lookId) return;
  touchState.lookId = null;
};
window.addEventListener('pointerup', releaseLook);
window.addEventListener('pointercancel', releaseLook);

const bindTouchBtn = (el, onTap) => {
  el.addEventListener('pointerdown', (e) => {
    if (game.phase !== 'playing') return;
    e.preventDefault();
    e.stopPropagation();
    onTap();
    syncTouchButtons();
  });
};

bindTouchBtn(btnTouchPause, pauseGame);
bindTouchBtn(btnTouchInv, openInventory);
bindTouchBtn(btnTouchThrow, throwCarriedStone);
bindTouchBtn(btnTouchInteract, performInteract);
bindTouchBtn(btnTouchFlashlight, () => {
  if (game.battery > 0.01) {
    game.flashlightOn = !game.flashlightOn;
    audio.playFlashlightClick(game.flashlightOn);
  } else {
    audio.playFlashlightClick(false);
  }
});
bindTouchBtn(btnTouchCrouch, () => {
  touchState.crouch = !touchState.crouch;
  if (touchState.crouch) touchState.sprint = false;
});
bindTouchBtn(btnTouchSprint, () => {
  touchState.sprint = !touchState.sprint;
  if (touchState.sprint) touchState.crouch = false;
});

window.addEventListener('keydown', (e) => {
  if ((e.code === 'Backquote' || e.code === 'F9') && !e.repeat) {
    e.preventDefault();
    if (game.phase === 'playing') {
      pauseGame();
      syncDebugPanel();
      showMenuSubPanel('debug');
    } else if (game.phase === 'paused' || game.phase === 'menu') {
      const opening = panelDebug.classList.contains('hidden');
      if (opening) {
        syncDebugPanel();
        showMenuSubPanel('debug');
      } else {
        showMenuSubPanel('main');
      }
    }
    return;
  }

  if (e.code === 'Escape') {
    if (game.phase === 'note') {
      closeNote();
    } else if (game.phase === 'inventory') {
      closeInventory();
    } else if (game.phase === 'playing') {
      pauseGame();
    }
    return;
  }

  if ((e.code === 'KeyI' || e.code === 'Tab') && !e.repeat) {
    if (game.phase === 'playing') {
      e.preventDefault();
      openInventory();
      return;
    }
    if (game.phase === 'inventory') {
      e.preventDefault();
      closeInventory();
      return;
    }
  }

  keys.add(e.code);

  if (game.phase === 'note' && e.code === 'KeyE' && !e.repeat) {
    closeNote();
    return;
  }

  if (game.phase === 'playing') {
    if (e.code === 'KeyQ' && !e.repeat) {
      throwCarriedStone();
    }
    if (e.code === 'KeyF' && !e.repeat) {
      if (game.battery > 0.01) {
        game.flashlightOn = !game.flashlightOn;
        audio.playFlashlightClick(game.flashlightOn);
      } else {
        audio.playFlashlightClick(false);
      }
    }
    if (e.code === 'KeyE' && !e.repeat) {
      performInteract();
    }
    if (game.hidingInLocker && (e.code === 'Space' || e.code === 'KeyC') && !e.repeat) {
      exitHidingLocker();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

window.addEventListener('resize', () => {
  const pr = getRenderPixelRatio();
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) {
    composer.setPixelRatio(pr);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  if (bloomPass) {
    bloomPass.setSize(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5)));
  }
  updateFxaaRes();
});

// Вспомогательные обновления сцены
let lastTime = performance.now();

function updateLamps(time, anomalyPos = null, forceBlackout = false) {
  for (const lamp of level.lamps) {
    if (lamp.sway && lamp.fixtureGroup) {
      lamp.fixtureGroup.rotation.z = Math.sin(time * 0.95 + lamp.phase) * 0.035;
      lamp.fixtureGroup.rotation.x = Math.cos(time * 0.65 + lamp.phase * 1.3) * 0.016;
    }
    const u = lamp.bulbMat.uniforms;
    if (u) u.uTime.value = time;

    if (forceBlackout) {
      lamp.isOn = false;
      lamp.light.intensity = 0.02;
      if (u) { u.uColor.value.copy(lamp.baseColor); u.uPower.value = 0.0; }
      if (lamp.haloMat) lamp.haloMat.opacity = 0.0;
      if (lamp.coneMat) {
        if (lamp.coneMat.uniforms) lamp.coneMat.uniforms.uOpacity.value = 0.0;
        else lamp.coneMat.opacity = 0.0;
      }
      if (lamp.poolFloorMat) lamp.poolFloorMat.opacity = 0.0;
      continue;
    }

    let empMult = 1.0;
    let empOff = false;
    if (anomalyPos) {
      const d = Math.hypot(lamp.pos.x - anomalyPos.x, lamp.pos.z - anomalyPos.z);
      if (d < 4.8) {
        if (d < 2.9) {
          empOff = true;
        } else {
          const w = Math.sin(time * 47.0 + lamp.phase) * Math.sin(time * 19.3 + lamp.phase * 1.7);
          const norm = (d - 2.9) / 1.9;
          empOff = w < 0.35 * (1 - norm);
          empMult = 0.25 + 0.75 * norm;
        }
      }
    }

    if (empOff) {
      lamp.isOn = false;
      lamp.light.intensity = 0.04;
      if (u) { u.uColor.value.copy(lamp.baseColor); u.uPower.value = 0.0; }
      if (lamp.haloMat) lamp.haloMat.opacity = 0.0;
      if (lamp.coneMat) {
        if (lamp.coneMat.uniforms) lamp.coneMat.uniforms.uOpacity.value = 0.0;
        else lamp.coneMat.opacity = 0.0;
      }
      if (lamp.poolFloorMat) lamp.poolFloorMat.opacity = 0.0;
      continue;
    }

    if (!lamp.flicker) {
      lamp.light.intensity = lamp.baseIntensity * empMult;
      if (u) { u.uColor.value.copy(lamp.baseColor); u.uPower.value = empMult; }
      if (lamp.haloMat) lamp.haloMat.opacity = 0.24 * empMult;
      if (lamp.coneMat) {
        if (lamp.coneMat.uniforms) lamp.coneMat.uniforms.uOpacity.value = 0.068 * empMult;
        else lamp.coneMat.opacity = 0.068 * empMult;
      }
      if (lamp.poolFloorMat) lamp.poolFloorMat.opacity = 0.045 * empMult;
      lamp.isOn = true;
      continue;
    }
    const wave =
      Math.sin(time * 9.5 + lamp.phase) *
      Math.sin(time * 23.1 + lamp.phase * 0.7) *
      Math.sin(time * 3.2 + lamp.phase * 1.9);
    const on = wave > -0.32;
    lamp.isOn = on;
    const f = (0.75 + 0.25 * Math.sin(time * 40 + lamp.phase)) * empMult;
    lamp.light.intensity = on ? lamp.baseIntensity * f : 0.05;
    if (u) { u.uColor.value.copy(lamp.baseColor); u.uPower.value = on ? f : 0.0; }
    if (lamp.haloMat) lamp.haloMat.opacity = on ? 0.24 * f : 0.0;
    if (lamp.coneMat) {
      if (lamp.coneMat.uniforms) lamp.coneMat.uniforms.uOpacity.value = on ? 0.068 * f : 0.0;
      else lamp.coneMat.opacity = on ? 0.068 * f : 0.0;
    }
    if (lamp.poolFloorMat) lamp.poolFloorMat.opacity = on ? 0.045 * f : 0.0;
  }

  // Назначаем 3 ближайшие активные лампы/щиток/вентиль в фиксированный пул без аллокаций
  let candCount = 0;
  lampCandActive.length = 0;
  const cx = camera.position.x;
  const cz = camera.position.z;
  const pushCand = (pos, color, intensity, distance) => {
    if (candCount >= lampCandPool.length) return;
    const dx = pos.x - cx;
    const dz = pos.z - cz;
    const slot = lampCandPool[candCount++];
    slot.pos = pos;
    slot.color = color;
    slot.intensity = intensity;
    slot.distance = distance;
    slot.dSq = dx * dx + dz * dz;
    lampCandActive.push(slot);
  };
  for (let i = 0; i < level.lamps.length; i++) {
    const l = level.lamps[i];
    if (l.light.intensity <= 0.03) continue;
    pushCand(l.pos, l.light.color, l.light.intensity, l.light.distance);
  }
  if (!forceBlackout && level.panelTarget && level.panelTarget.panelLight) {
    const pl = level.panelTarget.panelLight;
    pushCand(pl.pos, pl.color, pl.intensity, pl.distance);
  }
  if (!forceBlackout && level.officeDeskLight) {
    const dl = level.officeDeskLight;
    pushCand(dl.pos, dl.color, dl.intensity, dl.distance);
  }
  if (level.elevatorTarget && level.elevatorTarget.cabGlow) {
    const cg = level.elevatorTarget.cabGlow;
    pushCand(cg.pos, cg.color, cg.intensity, cg.distance);
  }
  if (!forceBlackout && level.valves) {
    for (let i = 0; i < level.valves.length; i++) {
      const vl = level.valves[i].light;
      pushCand(vl.pos, vl.color, vl.intensity, vl.distance);
    }
  }
  lampCandActive.sort((a, b) => a.dSq - b.dSq);
  const dtL = lampSmoothLastTime < 0 ? 1 : Math.min(0.1, Math.max(0.001, time - lampSmoothLastTime));
  lampSmoothLastTime = time;
  const poolLerp = Math.min(1, dtL * 7.5);
  for (let i = 0; i < lampLightPool.length; i++) {
    const pl = lampLightPool[i];
    const c = lampCandActive[i];
    if (c && c.dSq < 256) {
      const dist = Math.sqrt(c.dSq);
      const fade = dist > 10 ? Math.max(0, 1 - (dist - 10) / 6) : 1;
      const targetI = c.intensity * fade;
      if (pl.userData.curPos !== c.pos) {
        if (pl.intensity > 0.12 && pl.userData.curPos) {
          // Плавно гасим старый слот перед перепрыгиванием на новый источник
          pl.intensity = Math.max(0, pl.intensity - dtL * 7.0);
          continue;
        }
        pl.userData.curPos = c.pos;
        pl.position.copy(c.pos);
        pl.color.copy(c.color);
        pl.distance = c.distance;
        pl.intensity = targetI * 0.25;
      } else {
        pl.position.copy(c.pos);
        pl.color.lerp(c.color, poolLerp);
        pl.distance += (c.distance - pl.distance) * poolLerp;
        pl.intensity += (targetI - pl.intensity) * poolLerp;
      }
    } else {
      pl.intensity = Math.max(0, pl.intensity - dtL * 6.0);
      if (pl.intensity <= 0.01) pl.userData.curPos = null;
    }
  }
}

function updateFlashlight(dt, time) {
  if (game.flashlightOn && game.battery > 0) {
    game.battery = Math.max(0, game.battery - dt * 0.0085);
    if (game.battery === 0) {
      game.flashlightOn = false;
      audio.playFlashlightClick(false);
    }
    updateBatteryHUD();
  }

  let intensity = game.flashlightOn ? 16.5 : 0;
  if (game.flashlightOn && game.battery < 0.22) {
    const fl = Math.sin(time * 38) * Math.sin(time * 13.7);
    intensity = fl > -0.25 ? 10.2 * (0.4 + game.battery * 2.5) : 0.45;
  }

  // Наводки от «Эха» на фонарь при сближении (< 5.5 м)
  let empJitter = 0;
  if (game.flashlightOn && lastEntityDist < 5.5) {
    const emp = Math.pow(1 - lastEntityDist / 5.5, 1.35);
    const glitch = Math.sin(time * 53) * Math.sin(time * 17.9 + 0.8);
    if (glitch < -0.55 + emp * 0.72) {
      intensity *= 0.08;
    } else {
      intensity *= 1.0 - emp * 0.48 * Math.abs(Math.sin(time * 31));
    }
    empJitter = emp * 0.04;
  }

  flashlight.intensity = intensity;

  camera.getWorldDirection(forwardTmp);
  const follow = 1 - Math.exp(-15 * dt);
  flashDirCur.lerp(forwardTmp, follow).normalize();

  rightTmp.crossVectors(forwardTmp, worldUp).normalize();
  flashPosTmp.copy(camera.position).addScaledVector(rightTmp, 0.16);
  flashPosTmp.y -= 0.12;
  if (empJitter > 0) {
    flashPosTmp.x += Math.sin(time * 61) * empJitter;
    flashPosTmp.y += Math.cos(time * 47) * empJitter * 0.6;
  }
  flashlight.position.copy(flashPosTmp);

  // Реальный отскок света (псевдо-GI): двигаем nearGlow к ближайшей стене/полу по лучу фонаря
  let hitDist = 4.8;
  if (game.flashlightOn && level) {
    for (let d = 0.5; d <= 4.8; d += 0.35) {
      const rx = flashPosTmp.x + flashDirCur.x * d;
      const ry = flashPosTmp.y + flashDirCur.y * d;
      const rz = flashPosTmp.z + flashDirCur.z * d;
      const t = worldToTile(rx, rz);
      if (ry < 0.16 || ry > 3.22 || !isWalkable(t.col, t.row)) {
        hitDist = d;
        break;
      }
    }
    const bounceDist = Math.max(0.32, hitDist - 0.45);
    bounceTargetTmp.copy(flashPosTmp).addScaledVector(flashDirCur, bounceDist);
    bounceTargetTmp.y = Math.max(0.35, Math.min(2.95, bounceTargetTmp.y));
    const closeness = Math.max(0, 1 - (hitDist - 0.6) / 4.2);
    const targetBounce = Math.min(1.48, (intensity / 16.5) * (0.38 + closeness * 0.96));
    nearGlow.intensity += (targetBounce - nearGlow.intensity) * Math.min(1, dt * 8);
    // Тёплый отскок от ближней стены/пола и холодный в открытом коридоре
    bounceColorTmp.copy(bounceColorCool).lerp(bounceColorWarm, Math.min(1, 0.25 + closeness * 0.75));
    nearGlow.color.lerp(bounceColorTmp, Math.min(1, dt * 6));
  } else {
    bounceTargetTmp.copy(camera.position);
    nearGlow.intensity += (0.44 - nearGlow.intensity) * Math.min(1, dt * 6);
    nearGlow.color.lerp(bounceColorCool, Math.min(1, dt * 4));
  }
  nearGlow.position.lerp(bounceTargetTmp, Math.min(1, dt * 10));

  // Плавная адаптация зрения/экспозиции (приглушается на ярких стенах/под лампами, чуть открывает тени в темноте)
  let lampBoost = 0;
  if (level && level.lamps) {
    for (let i = 0; i < level.lamps.length; i++) {
      const l = level.lamps[i];
      if (!l.isOn) continue;
      const ld = Math.hypot(l.pos.x - camera.position.x, l.pos.z - camera.position.z);
      if (ld < 3.2) lampBoost = Math.max(lampBoost, (1 - ld / 3.2) * 0.14);
    }
  }
  const wallGlare = game.flashlightOn && intensity > 4 ? Math.max(0, 1 - (hitDist - 0.5) / 2.2) * 0.14 : 0;
  const darkBoost = !game.flashlightOn ? 0.16 : (hitDist > 3.6 ? 0.08 : 0);
  const targetMult = Math.max(0.80, Math.min(1.16, 1.0 + darkBoost - wallGlare - lampBoost));
  curExposureMult += (targetMult - curExposureMult) * Math.min(1, dt * 1.45);
  if (game.fullBright) {
    renderer.toneMappingExposure = 1.35 * settings.gamma;
  } else {
    renderer.toneMappingExposure = 1.04 * settings.gamma * curExposureMult;
  }

  flashLookTmp.copy(flashPosTmp).addScaledVector(flashDirCur, 6);
  flashlightTarget.position.copy(flashLookTmp);

  // Синхронизируем объёмный конус луча в тумане с позицией, направлением и ЭМИ-помехами фонаря
  flashBeam.visible = game.flashlightOn && intensity > 0.3 && game.phase !== 'jumpscare';
  if (flashBeam.visible) {
    flashBeam.position.copy(flashPosTmp);
    flashBeam.lookAt(flashLookTmp);
    beamMat.uniforms.uOpacity.value = Math.min(0.028, (intensity / 15.5) * 0.024);
  }
}

function animate(now) {
  requestAnimationFrame(animate);
  if (!appReady) return;
  if (settings.fps60 && now - lastTime < 15.8) return;
  const dt = Math.min(0.05, (now - lastTime) * 0.001);
  lastTime = now;
  const time = now * 0.001;

  if (game.surgeBlackout > 0) game.surgeBlackout = Math.max(0, game.surgeBlackout - dt);
  const surgeOff = game.surgeBlackout > 0 && Math.sin(time * 38.0) > -0.45;
  updateLamps(
    time,
    game.phase === 'playing' ? entity.pos : null,
    (game.phase === 'jumpscare' && game.scareTimer > 0.18) || surgeOff
  );

  // Живой фон в стартовом меню (хорошо видны коридор, лампы, трубы и глубина)
  if (game.phase === 'menu' && !game.hasStarted) {
    game.menuOrbit += dt * 0.12;
    const basePos = level.spawnPlayer;
    camera.position.set(
      basePos.x + Math.sin(game.menuOrbit) * 0.16,
      1.66 + Math.sin(game.menuOrbit * 1.9) * 0.025,
      basePos.z + 0.15 + Math.cos(game.menuOrbit * 0.8) * 0.14
    );
    camera.rotation.set(
      -0.02 + Math.sin(game.menuOrbit * 1.1) * 0.025,
      basePos.yaw + 0.18 + Math.sin(game.menuOrbit * 0.55) * 0.16,
      0
    );
    damageVignette.style.opacity = '0.50';
    lastVigOp = '0.50';
    updateFlashlight(dt, time);
    if (settings.dust) dust.update(dt, time, camera, camera.position, game.flashlightOn, flashlight.intensity, flashlight.position, flashDirCur, level.lamps);
    renderFrame();
    return;
  }

  // Переход между Главами 1 и 2 (подъём в кабине лифта)
  if (game.phase === 'transition') {
    game.transitionTimer += dt;
    if (game.transitionTimer >= 3.4) {
      loadStage(game.nextStage, true);
      saveGame('autosave', true);
      autoSaveTimer = 0;
      chapterCard.classList.add('hidden');
      game.phase = 'playing';
      hud.classList.remove('hidden');
      requestLock();
    }
    return;
  }

  // Резкая сцена перехвата невидимой аномалией (1.65 с): вырубает свет -> бросает на пол набок -> темнота
  if (game.phase === 'jumpscare') {
    game.scareTimer += dt;
    const dur = 1.65;
    const el = game.scareTimer;
    const p = Math.min(1, el / dur);

    let camY = game.scareBasePos.y;
    let roll = 0;
    let back = 0;
    let yawJerk = 0;
    let pitchDrop = 0;

    if (el < 0.24) {
      // Резкий невидимый толчок вбок/назад
      const t = el / 0.24;
      back = t * 0.26;
      camY = game.scareBasePos.y - t * 0.2;
      roll = t * 0.38;
      yawJerk = Math.sin(time * 52) * 0.12 * (1 - t * 0.4) + t * 0.35;
      pitchDrop = t * 0.28;
      camera.fov = 72 - t * 8;
    } else if (el < 0.85) {
      // Падение плашмя на бетон с коротким отскоком (удар на 0.62 с)
      const ft = Math.min(1, (el - 0.24) / 0.38);
      const drop = Math.pow(ft, 2.2);
      const bounce = el > 0.62 ? Math.sin((el - 0.62) * 20) * Math.exp(-(el - 0.62) * 8) * 0.075 : 0;
      back = 0.26 + drop * 0.46;
      camY = game.scareBasePos.y - 0.2 - drop * (game.scareBasePos.y - 0.26) + bounce;
      roll = 0.38 + drop * 0.96; // завал на бок ~76°
      yawJerk = 0.35 - drop * 0.12;
      pitchDrop = 0.28 - drop * 0.4;
      camera.fov = 64 + drop * 16;
    } else {
      const fadeT = (el - 0.85) / (dur - 0.85);
      back = 0.72 + fadeT * 0.04;
      camY = 0.26;
      roll = 1.34 + Math.sin(time * 2.5) * 0.025;
      yawJerk = 0.23;
      pitchDrop = -0.12;
      camera.fov = 80 + fadeT * 6;
    }

    rightTmp.crossVectors(game.scareFwd, worldUp).normalize();
    camera.position.set(
      game.scareBasePos.x - game.scareFwd.x * back,
      camY,
      game.scareBasePos.z - game.scareFwd.z * back
    );
    const lookX = game.scareBasePos.x + game.scareFwd.x * 2.2 + rightTmp.x * Math.sin(yawJerk) * 1.1;
    const lookZ = game.scareBasePos.z + game.scareFwd.z * 2.2 + rightTmp.z * Math.sin(yawJerk) * 1.1;
    camera.lookAt(lookX, Math.max(0.28, camY + pitchDrop), lookZ);
    camera.rotation.z += roll;
    camera.updateProjectionMatrix();

    // Вырубающийся фонарь на полу мигает пару раз и гаснет в полную темноту
    flashBeam.visible = false;
    const lightFade = p < 0.42 ? 1 : Math.max(0, 1 - (p - 0.42) / 0.42);
    const flicker = Math.sin(time * 48) * Math.sin(time * 19) > -0.15 ? 1.0 : 0.06;
    flashlight.position.set(
      camera.position.x + rightTmp.x * 0.42,
      0.14,
      camera.position.z + rightTmp.z * 0.42
    );
    flashlightTarget.position.set(lookX, 0.25, lookZ);
    flashlight.intensity = 3.8 * lightFade * flicker;
    nearGlow.intensity = 0.16 * lightFade;

    const blackout = el > 0.78 ? Math.min(1, (el - 0.78) / 0.8) : 0;
    damageVignette.style.background = `radial-gradient(circle at center, rgba(0, 0, 0, ${(blackout * 0.99).toFixed(2)}) ${Math.max(0, 28 - blackout * 28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12, 78 - blackout * 66)}%)`;
    damageVignette.style.opacity = '1';

    if (el >= dur) {
      camera.fov = 72;
      camera.updateProjectionMatrix();
      endGame('caught');
    }
    renderFrame();
    return;
  }

  if (game.phase === 'playing') {
    game.elapsed += dt;
    autoSaveTimer += dt;
    if (autoSaveTimer >= 25) {
      autoSaveTimer = 0;
      saveGame('autosave', true);
    }

    // Плавный бархатный обзор мышью
    const lookAlpha = 1 - Math.exp(-19 * dt);
    game.yaw += (game.targetYaw - game.yaw) * lookAlpha;
    game.pitch += (game.targetPitch - game.pitch) * lookAlpha;

    // Внутри шкафа можно только осматриваться сквозь щели, управлять фонарём и выйти по E
    let moveFwd = 0;
    let moveSide = 0;
    let moveMag = 0;
    let isMoving = false;
    if (!game.hidingInLocker) {
      const kbFwd = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      const kbSide = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
      moveFwd = Math.max(-1, Math.min(1, kbFwd - touchState.joyY));
      moveSide = Math.max(-1, Math.min(1, kbSide + touchState.joyX));
      moveMag = Math.min(1, Math.hypot(moveFwd, moveSide));
      isMoving = moveMag > 0.04;
    }

    game.crouching = keys.has('KeyC') || keys.has('ControlLeft') || keys.has('ControlRight') || touchState.crouch;
    if (game.crouching !== game.wasCrouching) {
      game.wasCrouching = game.crouching;
      if (time - game.lastCrouchSound > 0.28) {
        game.lastCrouchSound = time;
        audio.playCrouch(game.crouching);
      }
    }
    const dipTarget = game.crouching ? -0.018 : 0;
    game.crouchDipPitch += (dipTarget - game.crouchDipPitch) * (1 - Math.exp(-8 * dt));

    const wantsSprint = (keys.has('ShiftLeft') || keys.has('ShiftRight') || touchState.sprint) && !game.crouching && isMoving;
    game.sprinting = wantsSprint && game.stamina > 0.05;

    if (game.sprinting) {
      game.stamina = Math.max(0, game.stamina - dt * 0.3);
    } else {
      game.stamina = Math.min(1, game.stamina + dt * (isMoving ? 0.11 : 0.24));
    }

    const speed = (game.crouching ? 1.8 : (game.sprinting ? 4.55 : 2.98)) * moveMag;
    forwardTmp.set(-Math.sin(game.yaw), 0, -Math.cos(game.yaw));
    rightTmp.set(Math.cos(game.yaw), 0, -Math.sin(game.yaw));

    if (isMoving) {
      const len = Math.hypot(moveFwd, moveSide);
      const vx = (forwardTmp.x * moveFwd + rightTmp.x * moveSide) / len;
      const vz = (forwardTmp.z * moveFwd + rightTmp.z * moveSide) / len;
      game.pos.x += vx * speed * dt;
      game.pos.z += vz * speed * dt;
      resolveCollisions(game.pos, 0.26);
    }

    // Критически демпфированная пружина приседания (ζ = 1.0 — плавно, тяжело, БЕЗ дёрганья и отскока!)
    const targetEye = game.crouching ? 1.04 : 1.66;
    const stiffness = 49;
    const damping = 14;
    const accel = (targetEye - game.eyeHeight) * stiffness - game.crouchVel * damping;
    game.crouchVel += accel * dt;
    game.eyeHeight += game.crouchVel * dt;

    // Обновление физики cannon-es + выталкивание игрока (отключено пока игрок внутри шкафа!)
    physics.updatePlayer(game.pos, game.crouching);
    physics.step(dt);
    if (!game.hidingInLocker) {
      physics.resolvePlayerAgainstBodies(game.pos, 0.26);
      resolveCollisions(game.pos, 0.26);
    }

    const targetBlend = isMoving ? moveMag : 0;
    game.bobBlend += (targetBlend - game.bobBlend) * Math.min(1, dt * 7);

    if (isMoving) {
      const freq = (game.crouching ? 4.4 : (game.sprinting ? 8.6 : 6.1)) * (0.62 + 0.38 * moveMag);
      game.bobTime += dt * freq;

      const sign = Math.sin(game.bobTime) >= 0 ? 1 : -1;
      if (sign !== game.lastBobSign) {
        game.lastBobSign = sign;
        game.stepSide *= -1;
        const puddle = isInPuddle(game.pos.x, game.pos.z);
        audio.playFootstep(puddle, game.sprinting, game.crouching);
        if (game.sprinting || puddle) {
          entity.hearNoise(game.pos, game.sprinting ? 1.25 : 0.68);
          triggerNearbySensor(game.pos, game.sprinting ? 6.5 : 4.6, game.sprinting ? 1.95 : 1.45);
        }

        // Реальный импульс удара пятки на каждый шаг (с лёгкой живой вариацией, без синусоидального «робота»)
        const rnd = 0.86 + Math.random() * 0.28;
        const power = (game.crouching ? 0.42 : (game.sprinting ? 1.48 : 0.92)) * moveMag * rnd;
        game.stepDipVel -= 0.48 * power;
        game.stepPitchVel -= 0.16 * power;
        game.stepRollVel += game.stepSide * 0.145 * power;
        game.stepLatVel += game.stepSide * 0.19 * power;
      }
    }

    // Демпфированные пружины шага (резкий удар пятки вниз -> мягкий возврат на коленях)
    game.stepDipVel += (-game.stepDip * 92 - game.stepDipVel * 13.5) * dt;
    game.stepDip += game.stepDipVel * dt;

    game.stepPitchVel += (-game.stepPitch * 78 - game.stepPitchVel * 12.0) * dt;
    game.stepPitch += game.stepPitchVel * dt;

    game.stepRollVel += (-game.stepRoll * 64 - game.stepRollVel * 10.5) * dt;
    game.stepRoll += game.stepRollVel * dt;

    game.stepLatVel += (-game.stepLat * 58 - game.stepLatVel * 10.0) * dt;
    game.stepLat += game.stepLatVel * dt;

    // Лёгкий наклон корпуса при стрейфе и движении вперёд/назад
    const strafeTarget = -moveSide * (game.sprinting ? 0.036 : 0.024);
    game.strafeRoll += (strafeTarget - game.strafeRoll) * Math.min(1, dt * 7.5);
    const movePitchTarget = -moveFwd * (game.sprinting ? 0.022 : 0.01);
    game.movePitch += (movePitchTarget - game.movePitch) * Math.min(1, dt * 6.5);

    // Едва заметное базовое переваливание (фон к основным физическим импульсам пятки)
    const baseAmp = (game.crouching ? 0.008 : (game.sprinting ? 0.018 : 0.012)) * game.bobBlend;
    const bobY = (Math.sin(game.bobTime * 2.0) * 0.72 + Math.sin(game.bobTime * 4.0) * 0.18) * baseAmp + game.stepDip;
    const bobX = (Math.cos(game.bobTime) * 0.85) * baseAmp * 0.9 + game.stepLat;

    // Анимация двери/гермозатвора и вращения вентилей
    if (level.elevatorTarget.open && level.elevatorTarget.openProgress < 1) {
      level.elevatorTarget.openProgress = Math.min(1, level.elevatorTarget.openProgress + dt * 0.52);
      const ease = 1 - Math.pow(1 - level.elevatorTarget.openProgress, 2.2);
      if (level.elevatorTarget.leafL && level.elevatorTarget.leafR) {
        level.elevatorTarget.leafL.position.z = level.elevatorTarget.baseZL - ease * level.elevatorTarget.slideDist;
        level.elevatorTarget.leafR.position.z = level.elevatorTarget.baseZR + ease * level.elevatorTarget.slideDist;
      }
    } else if (!level.elevatorTarget.open && level.elevatorTarget.openProgress > 0) {
      level.elevatorTarget.openProgress = Math.max(0, level.elevatorTarget.openProgress - dt * 0.65);
      const ease = 1 - Math.pow(1 - level.elevatorTarget.openProgress, 2.2);
      if (level.elevatorTarget.leafL && level.elevatorTarget.leafR) {
        level.elevatorTarget.leafL.position.z = level.elevatorTarget.baseZL - ease * level.elevatorTarget.slideDist;
        level.elevatorTarget.leafR.position.z = level.elevatorTarget.baseZR + ease * level.elevatorTarget.slideDist;
      }
    }
    if (level.exitTarget && level.exitTarget.open && level.exitTarget.openProgress < 1) {
      level.exitTarget.openProgress = Math.min(1, level.exitTarget.openProgress + dt * 0.48);
      level.exitTarget.mesh.position.y = level.exitTarget.baseY + level.exitTarget.openProgress * 2.55;
    }
    if (game.ridingElevator) {
      game.rideTimer += dt;
      game.rideClunk += dt;
      // Живая вибрация подъёма кабины: стартовый толчок, гул рельсов и лёгкое мигание плафона
      if (game.rideTimer > 0.75 && game.rideTimer < 4.55) {
        const vib = Math.sin(time * 28.0) * 0.008 + Math.sin(time * 43.0) * 0.005;
        game.stompShake = Math.max(game.stompShake, 0.12 + Math.abs(vib) * 8.0);
        if (level.elevatorTarget.cabGlow) {
          level.elevatorTarget.cabGlow.intensity = 1.6 + Math.sin(time * 19.0) * 0.25;
        }
        if (game.rideClunk >= 1.15) {
          game.rideClunk = 0;
          game.stepDipVel -= 0.18;
        }
      }
      // На середине подъёма за закрытыми дверями бесшовно меняем 1-й этаж на 2-й!
      if (!game.rideSwapped && game.rideTimer >= 2.65) {
        game.rideSwapped = true;
        const keepX = game.pos.x;
        const keepZ = game.pos.z;
        const keepYaw = game.yaw;
        const keepPitch = game.pitch;
        const keepCrouch = game.crouching;
        loadStage(2, true);
        game.pos.set(keepX, keepCrouch ? 1.04 : 1.66, keepZ);
        game.yaw = keepYaw;
        game.targetYaw = keepYaw;
        game.pitch = keepPitch;
        game.targetPitch = keepPitch;
        game.crouching = keepCrouch;
        game.wasCrouching = keepCrouch;
        game.eyeHeight = keepCrouch ? 1.04 : 1.66;
        game.ridingElevator = true;
        game.rideSwapped = true;
        game.rideTimer = 2.65;
        game.spawnGrace = 4.0;
        level.elevatorTarget.open = false;
        level.elevatorTarget.openProgress = 0;
        if (level.elevatorTarget.closedCollider) level.elevatorTarget.closedCollider.disabled = false;
      }
      // Прибытие на 2-й этаж: толчок тормоза -> двери открываются прямо в новый зал насосной!
      if (game.rideTimer >= 4.7) {
        game.ridingElevator = false;
        game.stepDipVel -= 0.34;
        game.stompShake = Math.max(game.stompShake, 0.48);
        level.elevatorTarget.open = true;
        if (level.elevatorTarget.closedCollider) level.elevatorTarget.closedCollider.disabled = true;
        audio.playElevatorOpen();
        saveGame('autosave', true);
      }
    }
    if (level.valves) {
      for (const v of level.valves) {
        if (v.turned && v.turnProgress < 1) {
          v.turnProgress = Math.min(1, v.turnProgress + dt * 0.72);
          v.wheel.rotation.z = v.turnProgress * Math.PI * 2.5;
        }
      }
    }
    if (level.lockers) {
      for (let i = 0; i < level.lockers.length; i++) {
        const lk = level.lockers[i];
        const target = lk.open ? 1 : 0;
        if (Math.abs(lk.openProgress - target) > 0.002) {
          lk.openProgress += (target - lk.openProgress) * Math.min(1, dt * 6.5);
          lk.doorL.rotation.y = -lk.openProgress * 1.65;
          lk.doorR.rotation.y = lk.openProgress * 1.55;
        }
      }
    }
    if (level.officeDoors) {
      for (let i = 0; i < level.officeDoors.length; i++) {
        const od = level.officeDoors[i];
        const target = od.open ? 1 : 0;
        if (Math.abs(od.openProgress - target) > 0.002) {
          od.openProgress += (target - od.openProgress) * Math.min(1, dt * 6.0);
          od.pivot.rotation.y = od.openProgress * 1.58;
        }
      }
    }

    // Обновление акустических датчиков изоляции
    if (level.sensors) {
      for (const s of level.sensors) {
        if (s.cooldown > 0) s.cooldown = Math.max(0, s.cooldown - dt);
        if (s.alertTimer > 0) {
          s.alertTimer = Math.max(0, s.alertTimer - dt);
          if (s.alertTimer === 0) {
            s.ledMat.color.setHex(0x4f7848);
            if (s.ledMat.emissive) s.ledMat.emissive.setHex(0x3b6334);
          }
        }
      }
    }

    // Живая капель с потолка в лужи: растянутая капля + двойная затухающая рябь + пространственный звук
    if (level.drips) {
      for (let i = 0; i < level.drips.length; i++) {
        const dr = level.drips[i];
        if (!dr.falling) {
          dr.timer -= dt;
          if (dr.timer <= 0) {
            dr.falling = true;
            dr.y = 3.2;
            dr.vy = 0;
            dr.drop.position.y = dr.y;
            dr.drop.scale.set(0.8, 1.0, 0.8);
            dr.drop.visible = true;
          }
        } else {
          dr.vy += 9.4 * dt;
          dr.y -= dr.vy * dt;
          dr.drop.position.y = dr.y;
          dr.drop.scale.set(0.7, 1.0 + Math.min(2.6, dr.vy * 0.36), 0.7);
          if (dr.y <= 0.02) {
            dr.falling = false;
            dr.drop.visible = false;
            dr.timer = dr.period * (0.78 + Math.random() * 0.44);
            dr.rippleAge = 0;
            dr.ripple.visible = true;
            dr.ripple.scale.set(0.28, 0.28, 1);
            dr.rMat.opacity = 0.0;
            if (dr.ripple2) {
              dr.ripple2.visible = false;
              dr.rMat2.opacity = 0.0;
            }
            if (Math.hypot(dr.pos.x - game.pos.x, dr.pos.z - game.pos.z) < 13) {
              audio.playWaterDrip(dr.pos);
            }
          }
        }
        if (dr.rippleAge < 1.15) {
          dr.rippleAge += dt;
          const t1 = Math.min(1, dr.rippleAge / 0.92);
          const e1 = 1 - Math.pow(1 - t1, 2.0);
          dr.ripple.scale.set(0.25 + e1 * 1.45, 0.25 + e1 * 1.45, 1);
          dr.rMat.opacity = Math.sin(t1 * Math.PI) * 0.36 * (1 - t1 * 0.45);
          if (t1 >= 1) dr.ripple.visible = false;

          if (dr.ripple2) {
            const age2 = dr.rippleAge - 0.18;
            if (age2 > 0 && age2 < 0.92) {
              dr.ripple2.visible = true;
              const t2 = age2 / 0.92;
              const e2 = 1 - Math.pow(1 - t2, 2.0);
              dr.ripple2.scale.set(0.22 + e2 * 1.15, 0.22 + e2 * 1.15, 1);
              dr.rMat2.opacity = Math.sin(t2 * Math.PI) * 0.24 * (1 - t2 * 0.5);
            } else {
              dr.ripple2.visible = false;
            }
          }
        }
      }
    }

    let valvesTurned = 0;
    if (level.valves) {
      for (let i = 0; i < level.valves.length; i++) {
        if (level.valves[i].turned) valvesTurned++;
      }
    }
    // Записываем след шагов игрока для редкого «акустического эха» в фазе тишины
    if (isMoving && !game.hidingInLocker) {
      if (game.echoTrail.length === 0 || Math.hypot(game.pos.x - game.echoTrail[game.echoTrail.length - 1].x, game.pos.z - game.echoTrail[game.echoTrail.length - 1].z) > 1.2) {
        game.echoTrail.push({ x: game.pos.x, z: game.pos.z, t: game.elapsed });
        if (game.echoTrail.length > 18) game.echoTrail.shift();
      }
    }
    if (entity && entity.mode === 'dormant' && game.echoTrail.length >= 3) {
      game.echoReplayTimer -= dt;
      if (game.echoReplayTimer <= 0) {
        game.echoReplayTimer = 18 + Math.random() * 14;
        const past = game.echoTrail[0];
        if (past && Math.hypot(past.x - game.pos.x, past.z - game.pos.z) > 2.8) {
          audio.playEchoFootstep(new THREE.Vector3(past.x, 0, past.z));
        }
      }
    }

    const entState = game.freezeEntity
      ? { dist: 999, canSee: false, mode: 'dormant', stepped: false, lunging: false }
      : entity.update(
        dt,
        game.pos,
        {
          flashlightOn: game.flashlightOn,
          crouching: game.crouching,
          hiding: Boolean(game.hidingInLocker),
          fusesInstalled: game.stage === 1 ? game.fusesInstalled : valvesTurned + 1,
          officeDoors: level.officeDoors,
        },
        audio
      );
    lastEntityDist = entState.dist;
    if (!game.freezeEntity) physics.applyAnomalyPush(entity.pos, entState.mode === 'chase' ? 1.4 : 0.75);

    // Мягкий пульс игрока при сближении с «Эхо» или в темноте перегрузки щитка
    const distStress = entState.dist < 8.5 ? Math.pow(1 - entState.dist / 8.5, 1.35) : 0;
    const surgeStress = game.surgeBlackout > 0 ? 0.55 : 0;
    audio.updatePlayerStress(Math.min(1, Math.max(distStress, surgeStress)), dt);

    // Периодические искры у повреждённого кабеля щитка, пока питание не восстановлено
    if (level.sparks && game.stage === 1 && (!level.panelTarget || level.panelTarget.installed < 3)) {
      const sk = level.sparks;
      sk.timer -= dt;
      if (sk.timer <= 0) {
        sk.timer = 2.2 + Math.random() * 3.8;
        const near = Math.hypot(sk.origin.x - game.pos.x, sk.origin.z - game.pos.z) < 12;
        if (near) {
          audio.playSpark(sk.origin);
          for (let i = 0; i < sk.items.length; i++) {
            const p = sk.items[i];
            p.sp.position.copy(sk.origin);
            p.vx = (Math.random() - 0.5) * 1.9;
            p.vy = -0.3 + Math.random() * 1.1;
            p.vz = -0.4 - Math.random() * 1.2;
            p.life = 0.24 + Math.random() * 0.28;
            p.mat.opacity = 0.95;
            p.sp.visible = true;
          }
        }
      }
      for (let i = 0; i < sk.items.length; i++) {
        const p = sk.items[i];
        if (p.life <= 0) continue;
        p.life -= dt;
        p.vy -= 7.8 * dt;
        p.sp.position.x += p.vx * dt;
        p.sp.position.y += p.vy * dt;
        p.sp.position.z += p.vz * dt;
        p.mat.opacity = Math.max(0, p.life * 2.4);
        if (p.life <= 0 || p.sp.position.y < 0.05) p.sp.visible = false;
      }
    }

    if (game.spawnGrace > 0) game.spawnGrace = Math.max(0, game.spawnGrace - dt);

    // Плавный буфер угрозы вместо мгновенной непонятной смерти (отключается в тестовом бессмертии)
    if (!game.godMode && !game.hidingInLocker && game.spawnGrace <= 0 && entState.dist < 2.2) {
      game.threatCharge = Math.min(1, game.threatCharge + dt * (entState.dist < 1.15 ? 1.85 : 0.95));
      if (game.threatCharge >= 1) {
        triggerJumpscare();
        renderFrame();
        return;
      }
    } else if (game.threatCharge > 0) {
      game.threatCharge = Math.max(0, game.threatCharge - dt * 0.75);
    }

    // Тряска работает ТОЛЬКО когда монстр рядом (< 8.5–9 м) или в рывке
    const danger = Math.max(0, Math.min(1, 1 - (entState.dist - 1.8) / 11));
    const nearThreat = Math.max(0, Math.min(1, 1 - (entState.dist - 1.5) / 7.5));

    if (entState.stepped && entState.dist < 8.5) {
      const falloff = Math.pow(1 - entState.dist / 8.5, 1.9);
      game.stompShake = Math.min(0.7, game.stompShake + falloff * (entState.lunging ? 0.62 : 0.36));
      game.stompSign *= -1;
    }
    game.stompShake *= Math.exp(-6.5 * dt);

    if (entState.mode === 'chase' && game.prevEntityMode !== 'chase' && entState.dist < 10) {
      game.stompShake = Math.min(0.65, game.stompShake + 0.45);
      game.heartPulse = 0.85;
    }
    game.prevEntityMode = entState.mode;

    const tremorAmp = nearThreat > 0 ? Math.pow(nearThreat, 1.5) * (entState.lunging ? 1.45 : 1.0) : 0;
    const tremorX = tremorAmp * (Math.sin(time * 3.8) * 0.014 + Math.sin(time * 9.3) * 0.005);
    const tremorY = tremorAmp * (Math.sin(time * 5.9 + 1.1) * 0.011 + Math.cos(time * 10.7) * 0.004);
    const tremorRoll = tremorAmp * Math.sin(time * 2.6) * 0.028;

    const stompDip = -game.stompShake * 0.042;
    const stompRoll = game.stompShake * game.stompSign * 0.022;
    const stompPitch = -game.stompShake * 0.016;

    game.heartPulse *= Math.exp(-5.5 * dt);
    const chaseFov = entState.mode === 'chase' ? -3.0 * nearThreat : 0;
    const fovPulse = game.heartPulse * 1.4 * nearThreat;
    const targetFov = (game.sprinting ? 76 : (game.crouching ? 70 : 72)) + chaseFov + fovPulse;
    if (Math.abs(camera.fov - targetFov) > 0.04) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6.5);
      camera.updateProjectionMatrix();
    }

    // Инерция поворота и несинхронное дыхание/тремор нагрудной камеры bodycam
    const yawDiff = game.targetYaw - game.yaw;
    const pitchDiff = game.targetPitch - game.pitch;
    const yawSpeed = Math.max(-3.0, Math.min(3.0, (yawDiff / Math.max(dt, 0.016)) * 0.16));
    const targetRoll = -Math.max(-0.082, Math.min(0.082, yawSpeed * 0.032));
    const rAccel = (targetRoll - game.camRollSway) * 48 - game.camRollVel * 10.5;
    game.camRollVel += rAccel * dt;
    game.camRollSway += game.camRollVel * dt;

    const pitchLagTarget = Math.max(-0.028, Math.min(0.028, pitchDiff * 0.25));
    game.camPitchLag += (pitchLagTarget - game.camPitchLag) * Math.min(1, dt * 9.5);

    const exert = game.sprinting ? 1.55 : (1.0 + (1 - game.stamina) * 0.9);
    const turnEnergy = Math.min(1, (Math.abs(yawDiff) + Math.abs(pitchDiff)) * 2.4);
    const bodycamDriftX = (Math.sin(time * 0.87) * 0.006 + Math.sin(time * 1.93) * 0.0028) * exert;
    const bodycamDriftY = (Math.sin(time * 1.31 + 0.7) * 0.007 + Math.sin(time * 2.47) * 0.0022) * exert - turnEnergy * 0.014;
    const bodycamRoll = (Math.sin(time * 0.69) * 0.0045 + Math.sin(time * 1.73 + 1.2) * 0.0025) * exert + game.camRollSway;
    const stepYaw = game.stepRoll * 0.34;

    camera.position.set(
      game.pos.x + rightTmp.x * (bobX + tremorX + bodycamDriftX),
      game.eyeHeight + bobY + tremorY + stompDip + bodycamDriftY,
      game.pos.z + rightTmp.z * (bobX + tremorX + bodycamDriftX)
    );
    camera.rotation.set(
      game.pitch + game.crouchDipPitch + game.movePitch + game.stepPitch + game.camPitchLag + tremorY * 1.2 + stompPitch,
      game.yaw + stepYaw + tremorX * 0.9,
      game.stepRoll + game.strafeRoll + bodycamRoll + tremorRoll + stompRoll
    );

    const vigOp = 0.54 + danger * 0.36 + (1 - game.stamina) * 0.12 + game.heartPulse * 0.12 + game.threatCharge * 0.25;
    if (game.threatCharge > 0.02 || danger > 0.45) {
      const redAmt = Math.min(0.88, game.threatCharge * 0.78 + Math.max(0, danger - 0.45) * 0.35);
      setVignetteBackground(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${redAmt.toFixed(2)}) 100%)`);
    } else {
      setVignetteBackground('');
    }
    setVignetteOpacity(Math.min(0.96, vigOp));

    const target = game.hidingInLocker ? null : findInteractTarget();
    game.activeTarget = target;
    if (game.hidingInLocker) {
      crosshair.classList.add('active');
      interactLabel.textContent = 'Выйти из шкафа';
      interactLabel.classList.remove('hidden');
    } else if (target) {
      crosshair.classList.add('active');
      interactLabel.textContent = getInteractLabel(target);
      interactLabel.classList.remove('hidden');
    } else {
      crosshair.classList.remove('active');
      interactLabel.classList.add('hidden');
    }
    if (isTouch) syncTouchButtons();

    updateFlashlight(dt, time);
    updateAtmosphereFX(dt);
    if (settings.dust) dust.update(dt, time, camera, game.pos, game.flashlightOn, flashlight.intensity, flashlight.position, flashDirCur, level.lamps);
    audio.updateListener(camera);
    const beat = audio.update(dt, {
      paused: false,
      ended: false,
      playerPos: game.pos,
      entityPos: entity.pos,
      entityDist: entState.dist,
      entityMode: entState.mode,
      entityMoving: entity.moving,
      entityStepped: entState.stepped,
      stamina: game.stamina,
    });
    if (beat > 0) {
      game.heartPulse = Math.max(game.heartPulse, beat * 0.85);
    }
  }

  renderFrame();
}

// Поэтапная асинхронная загрузка (экран загрузки сразу виден, прогресс не висит чёрным!)
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
const setLoadProgress = (pct, label) => {
  if (loadingFill) loadingFill.style.width = `${pct}%`;
  if (loadingStep) loadingStep.textContent = label;
};

async function bootstrap() {
  setLoadProgress(6, 'Звуковые буферы');
  const audioPrewarm = audio.prewarm();

  setLoadProgress(12, 'Освещение и среда');
  await nextFrame();
  // Собственная индустриальная среда для PBR-отражений (лужи, ржавый металл, эмаль) вместо яркой белой студии RoomEnvironment
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x161b1e);
  const envGeo = new THREE.BoxGeometry(10, 4, 10);
  const envRoomMat = new THREE.MeshBasicMaterial({ color: 0x2a3032, side: THREE.BackSide });
  const envStripMat = new THREE.MeshBasicMaterial({ color: 0xaabeb6 });
  const envEmergencyMat = new THREE.MeshBasicMaterial({ color: 0x763026 });
  const envFloorMat = new THREE.MeshBasicMaterial({ color: 0x3a322a });
  const envRoom = new THREE.Mesh(envGeo, envRoomMat);
  const envFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), envFloorMat);
  envFloor.rotation.x = -Math.PI * 0.5;
  envFloor.position.y = -1.98;
  const envStripA = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 0.9), envStripMat);
  envStripA.rotation.x = Math.PI * 0.5;
  envStripA.position.set(0, 1.97, -1.8);
  const envStripB = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.8), envEmergencyMat);
  envStripB.rotation.x = Math.PI * 0.5;
  envStripB.position.set(0, 1.97, 2.2);
  envScene.add(envRoom, envFloor, envStripA, envStripB);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(envScene, 0.045).texture;
  scene.environmentIntensity = 0.20;
  pmrem.dispose();
  envGeo.dispose();
  envFloor.geometry.dispose();
  envStripA.geometry.dispose();
  envStripB.geometry.dispose();
  envRoomMat.dispose();
  envStripMat.dispose();
  envEmergencyMat.dispose();
  envFloorMat.dispose();
  flashlight.map = createFlashlightGoboTexture();

  setLoadProgress(28, 'Текстуры стен');
  await nextFrame();
  createWallMaterials();

  setLoadProgress(48, 'Текстуры пола и потолка');
  await nextFrame();
  createFloorMaterial();
  createCeilingMaterial();

  setLoadProgress(66, 'Текстуры материалов');
  await nextFrame();
  createRustMetalMaterial([70, 68, 63]);
  createWoodMaterial(0);
  createWoodMaterial(1);
  createWoodMaterial(2);
  createTableTopMaterial();
  createBarrelMaterial('olive');
  createBarrelMaterial('red');
  createLampHousingMaterial();
  createHazardDoorMaterial();
  createPuddleMaterial();
  createEdgeAOTexture();
  createFloorGrimeTexture();

  setLoadProgress(80, 'Геометрия уровня');
  await nextFrame();
  level = buildLevel(scene, 1);

  setLoadProgress(90, 'Физика и частицы');
  await nextFrame();
  entity = new StalkerEntity(scene, level.spawnEntity, level.patrolTiles);
  dust = new PhysicalDust(scene, isTouch ? 90 : 220);
  if (dust.points) dust.points.visible = settings.dust;
  physics.loadLevelPhysics(level.wallBoxes, level.physicsSpecs);
  game.pos.set(level.spawnPlayer.x, 1.66, level.spawnPlayer.z);
  game.yaw = level.spawnPlayer.yaw;
  game.targetYaw = level.spawnPlayer.yaw;

  setLoadProgress(96, 'Компиляция шейдеров');
  await nextFrame();
  renderer.compile(scene, camera);
  await audioPrewarm;
  lastTime = performance.now();

  setLoadProgress(100, 'Готово');
  appReady = true;
  if (loadingScreen) {
    loadingScreen.classList.add('is-fading-out');
    setTimeout(() => loadingScreen.classList.add('hidden'), 280);
  }

  const shotMode = new URLSearchParams(window.location.search).get('shot');
  if (shotMode) {
    menuScreen.classList.add('hidden');
    if (calibScreen) calibScreen.classList.add('hidden');
    hud.classList.toggle('hidden', shotMode === 'scare');
    damageVignette.style.opacity = shotMode === 'scare' ? '0.52' : '0.14';
    hemiLight.intensity = 1.4;
    scene.environmentIntensity = 0.8;
    renderer.toneMappingExposure = 1.45;
    scene.fog.density = 0.055;
    game.hasStarted = true;
    game.phase = 'paused';
  window.__block4Playing = false;

    if (shotMode === 'corridor') {
      camera.position.set(1.2 * 3.6, 1.62, 1.0 * 3.6);
      camera.lookAt(3.6 * 3.6, 1.4, 1.0 * 3.6);
      flashlight.position.copy(camera.position);
      flashlightTarget.position.set(3.6 * 3.6, 1.3, 1.0 * 3.6);
      flashlight.intensity = 18;
      renderFrame();
    } else if (shotMode === 'props') {
      camera.position.set(1.0 * 3.6 + 0.9, 1.48, 2.0 * 3.6 - 0.5);
      camera.lookAt(1.0 * 3.6 - 0.9, 0.58, 2.0 * 3.6 + 1.0);
      flashlight.position.copy(camera.position);
      flashlightTarget.position.set(1.0 * 3.6 - 0.9, 0.58, 2.0 * 3.6 + 1.0);
      flashlight.intensity = 18;
      renderFrame();
    } else if (shotMode === 'scare') {
      camera.position.set(6.0 * 3.6, 0.28, 5.0 * 3.6 + 2.1);
      camera.lookAt(6.0 * 3.6 + 0.6, 0.4, 5.0 * 3.6);
      camera.rotation.z += 1.28;
      flashlight.position.set(camera.position.x + 0.45, 0.14, camera.position.z);
      flashlightTarget.position.set(6.0 * 3.6 + 0.6, 0.35, 5.0 * 3.6);
      flashlight.intensity = 5.5;
      damageVignette.style.background = 'radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)';
      damageVignette.style.opacity = '0.9';
      renderFrame();
    }
  } else if (!settings.calibrated && calibScreen) {
    calibScreen.classList.remove('hidden');
  } else {
    menuScreen.classList.remove('hidden');
  }

  requestAnimationFrame(animate);
}

bootstrap();

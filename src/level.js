import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  createWallMaterials,
  createFloorMaterial,
  createCeilingMaterial,
  createRustMetalMaterial,
  createWoodMaterial,
  createTableTopMaterial,
  createBatteryLabelMaterial,
  createFuseBodyMaterial,
  createBarrelMaterial,
  createLampHousingMaterial,
  createLampTubeShaderMaterial,
  createHazardDoorMaterial,
  createPuddleMaterial,
  createLightConeTexture,
  createLightHaloTexture,
  createContactShadowTexture,
  createEdgeAOTexture,
  createFloorGrimeTexture,
  createWaterRippleTexture,
  createSensorFaceMaterial,
  createMicGrilleMaterial,
  createNotePaperMaterial,
  createVentGrilleMaterial,
  createPanelFaceMaterial,
  createBrokenConcreteMaterial,
  createRebarMaterial,
  createCallPanelMaterial,
  createCabinPanelMaterial,
  createDiamondPlateMaterial,
  createEmergencyPhoneMaterial,
  createNoticeBoardMaterial,
  createOfficeSignMaterial,
  createOfficeDoorMaterial,
  createOfficeWallMaterial,
  createOfficeFloorMaterial,
  createClockFaceMaterial,
  createMonitorScreenMaterial,
  createKeyboardMaterial,
  createBinderSpineMaterial,
  createFolderCoverMaterial,
  createDoorMatMaterial,
  createArchiveBoxMaterial,
  createCabinetMetalMaterial,
  createChairFabricMaterial,
  createTrashBinMaterial,
} from './textures.js';

export const TILE = 3.6;
export const WALL_H = 3.35;

// Две карты 13x11: Глава 1 (Секция II) и Глава 2 (Насосная / Верхний шлюз)
const MAPS = {
  1: [
    '#############',
    '#...#...#...#',
    '#...#.#.#.###',
    '#.#...#.#...#',
    '#.#.###.#.#.#',
    '#...#...#...#',
    '###.#.#.#.#.#',
    '#...#.#.#...#',
    '#.#...#...#.#',
    '#...#...#...#',
    '#############',
  ],
  2: [
    '#############',
    '#...#...#...#',
    '#.#...#...#.#',
    '#...#####...#',
    '#.###...###.#',
    '#.....#.....#',
    '#.###...###.#',
    '#...........#',
    '#.###.#.###.#',
    '#...........#',
    '#############',
  ],
};

let ACTIVE_MAP = MAPS[1];

export const MAP_ROWS = MAPS[1].length;
export const MAP_COLS = MAPS[1][0].length;

export function tileToWorld(col, row) {
  return new THREE.Vector3(col * TILE, 0, row * TILE);
}

export function worldToTile(x, z) {
  return {
    col: Math.max(0, Math.min(MAP_COLS - 1, Math.round(x / TILE))),
    row: Math.max(0, Math.min(MAP_ROWS - 1, Math.round(z / TILE))),
  };
}

export function isWalkable(col, row) {
  if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return false;
  return ACTIVE_MAP[row][col] !== '#';
}

// Подсчёт отдельных бетонных стен между двумя точками (для акустической окклюзии звука)
export function countWallsBetween(ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.6) return 0;
  const steps = Math.min(48, Math.ceil(dist / 0.45));
  let walls = 0;
  let lastWallKey = -1;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const tile = worldToTile(ax + dx * t, az + dz * t);
    if (!isWalkable(tile.col, tile.row)) {
      const k = tile.row * MAP_COLS + tile.col;
      if (k !== lastWallKey) {
        walls++;
        lastWallKey = k;
        if (walls >= 3) return 3;
      }
    } else {
      lastWallKey = -1;
    }
  }
  return walls;
}

export function findPath(startCol, startRow, goalCol, goalRow) {
  if (!isWalkable(goalCol, goalRow)) return [];
  const key = (c, r) => `${c},${r}`;
  const queue = [{ c: startCol, r: startRow }];
  const cameFrom = new Map();
  cameFrom.set(key(startCol, startRow), null);

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let found = false;

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.c === goalCol && cur.r === goalRow) {
      found = true;
      break;
    }
    for (const [dc, dr] of dirs) {
      const nc = cur.c + dc;
      const nr = cur.r + dr;
      const nk = key(nc, nr);
      if (isWalkable(nc, nr) && !cameFrom.has(nk)) {
        cameFrom.set(nk, cur);
        queue.push({ c: nc, r: nr });
      }
    }
  }

  if (!found) return [];
  const path = [];
  let cur = { c: goalCol, r: goalRow };
  while (cur) {
    path.push(cur);
    cur = cameFrom.get(key(cur.c, cur.r));
  }
  path.reverse();
  if (path.length > 1) path.shift();
  return path;
}

// Небольшой проработанный технический столик (ножки, царги, полка, бортик, мелочи на столешнице)
function createSmallTable(wx, wz, mats, rotY = 0, height = 0.78, width = 0.86, depth = 0.58) {
  const g = new THREE.Group();
  g.position.set(wx, 0, wz);
  g.rotation.y = rotY;

  const legX = width * 0.5 - 0.055;
  const legZ = depth * 0.5 - 0.055;
  const legGeo = new THREE.BoxGeometry(0.042, height - 0.03, 0.042);
  const footGeo = new THREE.BoxGeometry(0.068, 0.024, 0.068);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, mats.darkMetalMat);
      leg.position.set(sx * legX, (height - 0.03) * 0.5 + 0.012, sz * legZ);
      leg.castShadow = true;
      leg.receiveShadow = true;
      g.add(leg);

      // Резиновая/металлическая пятка
      const foot = new THREE.Mesh(footGeo, mats.rubberMat);
      foot.position.set(sx * legX, 0.012, sz * legZ);
      g.add(foot);
    }
  }

  // Верхние царги (каркас под столешницей)
  const railFrontGeo = new THREE.BoxGeometry(width - 0.09, 0.048, 0.022);
  const railSideGeo = new THREE.BoxGeometry(0.022, 0.048, depth - 0.09);
  for (const sz of [-1, 1]) {
    const rf = new THREE.Mesh(railFrontGeo, mats.metalMat);
    rf.position.set(0, height - 0.062, sz * legZ);
    g.add(rf);
  }
  for (const sx of [-1, 1]) {
    const rs = new THREE.Mesh(railSideGeo, mats.metalMat);
    rs.position.set(sx * legX, height - 0.062, 0);
    g.add(rs);
  }

  // Нижняя полка и перемычки
  const shelfY = height * 0.28;
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08), mats.darkMetalMat);
  shelf.position.set(0, shelfY, 0);
  shelf.receiveShadow = true;
  g.add(shelf);

  // Столешница с текстурой потёртой эмали и металлическим кантом
  const topRim = new THREE.Mesh(new THREE.BoxGeometry(width, 0.034, depth), mats.metalMat);
  topRim.position.set(0, height - 0.017, 0);
  topRim.castShadow = true;
  topRim.receiveShadow = true;
  g.add(topRim);

  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(width - 0.026, 0.012, depth - 0.026), mats.tableTopMat);
  topPlate.position.set(0, height + 0.002, 0);
  topPlate.receiveShadow = true;
  g.add(topPlate);

  // Невысокий задний бортик
  const lip = new THREE.Mesh(new THREE.BoxGeometry(width, 0.042, 0.018), mats.metalMat);
  lip.position.set(0, height + 0.021, -depth * 0.5 + 0.009);
  g.add(lip);

  // Угловые болты крепления столешницы
  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.01, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = new THREE.Mesh(boltGeo, mats.brassMat);
      bolt.position.set(sx * (width * 0.5 - 0.035), height + 0.009, sz * (depth * 0.5 - 0.035));
      g.add(bolt);
    }
  }

  // Мелкая деталь на нижней полке (жестяная банка или ящичек)
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.16), mats.woodMat);
  box.position.set(-width * 0.22, shelfY + 0.068, 0.04);
  box.rotation.y = 0.28;
  g.add(box);

  // Пара мелких гаек/болтов на краю столешницы
  for (let i = 0; i < 3; i++) {
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 6), mats.chromeMat);
    nut.position.set(width * 0.3 + (i - 1) * 0.035, height + 0.013, -0.1 + (i % 2) * 0.04);
    g.add(nut);
  }

  return { group: g, topY: height + 0.008 };
}

// Проработанная промышленная батарейка (этикетка, вальцовка, изолятор, плюсовой колпачок)
function createDetailedBattery(mats) {
  const g = new THREE.Group();

  // Основной корпус с текстурной обёрткой (цилиндр с открытыми торцами + крышки)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.168, 20, 1, true), mats.batteryLabelMat);
  g.add(body);

  // Металлические торцы (вальцовка сверху и снизу)
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.0445, 0.0445, 0.014, 20), mats.chromeMat);
  capTop.position.y = 0.086;
  g.add(capTop);

  const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.0445, 0.043, 0.014, 20), mats.chromeMat);
  capBot.position.y = -0.086;
  g.add(capBot);

  // Тёмное изоляционное кольцо вокруг плюса
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0045, 8, 20), mats.rubberMat);
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = 0.094;
  g.add(ring);

  // Ступенчатый плюсовой контакт (латунь)
  const plusBase = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.008, 16), mats.brassMat);
  plusBase.position.y = 0.097;
  g.add(plusBase);

  const plusTip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.015, 0.014, 16), mats.brassMat);
  plusTip.position.y = 0.106;
  g.add(plusTip);

  // Отрицательная площадка снизу
  const minusPad = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.004, 16), mats.darkMetalMat);
  minusPad.position.y = -0.094;
  g.add(minusPad);

  // Лёгкий Sprite-ореол вместо PointLight (0 нагрузки на освещение всех стен/пола!)
  return { group: g, haloColor: 0x88a47c };
}

// Проработанный предохранитель на карболитовом лотке
function createDetailedFuse(mats) {
  const g = new THREE.Group();

  // Керамический корпус с маркировкой
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 20), mats.fuseBodyMat);
  body.rotation.z = Math.PI * 0.5;
  g.add(body);

  // Рифлёные латунные колпачки с поясками
  for (const dir of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.068, 20), mats.brassMat);
    cap.rotation.z = Math.PI * 0.5;
    cap.position.x = dir * 0.142;
    g.add(cap);

    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.012, 20), mats.brassMat);
    flange.rotation.z = Math.PI * 0.5;
    flange.position.x = dir * 0.11;
    g.add(flange);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, 0.038), mats.chromeMat);
    blade.position.x = dir * 0.19;
    g.add(blade);
  }

  // Тёмная смотровая вставка с тонкой нитью
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.022), mats.rubberMat);
  win.position.set(0, 0.041, 0);
  g.add(win);

  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.003, 0.074, 6),
    mats.brassMat
  );
  wire.rotation.z = Math.PI * 0.5;
  wire.position.set(0, 0.046, 0);
  g.add(wire);

  return { group: g };
}

// Проработанный печатный лист-журнал (сюжетная записка с настоящей текстурой бумаги, сгиба и штампа)
function createNoteMesh(wx, wz, y, rotY = 0, paperMat = null) {
  const g = new THREE.Group();
  g.position.set(wx, y, wz);
  g.rotation.y = rotY;

  const mat = paperMat || createNotePaperMaterial();
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.005, 0.3), mat);
  g.add(sheet);
  return g;
}

// 3D-запорный вентиль на вертикальной магистральной трубе (Глава 2)
function createValveAssembly(wx, wz, mats) {
  const g = new THREE.Group();
  g.position.set(wx, 0, wz);

  const vPipeGeo = new THREE.CylinderGeometry(0.115, 0.115, WALL_H, 16);
  {
    const uv = vPipeGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.55, uv.getY(i) * (WALL_H / 1.6));
    }
    uv.needsUpdate = true;
  }
  const pipe = new THREE.Mesh(vPipeGeo, mats.pipeMat);
  pipe.position.y = WALL_H * 0.5;
  g.add(pipe);

  // Опорные фланцы на полу и потолке, фланцы корпуса вентиля + болты
  const flangeGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.05, 16);
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.072, 6);
  for (const fy of [0.025, 1.06, 1.58, WALL_H - 0.025]) {
    const fl = new THREE.Mesh(flangeGeo, mats.darkMetalMat);
    fl.position.y = fy;
    g.add(fl);
    if (fy === 1.06 || fy === 1.58) {
      for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2;
        const bt = new THREE.Mesh(boltGeo, mats.brassMat);
        bt.position.set(Math.cos(a) * 0.155, fy, Math.sin(a) * 0.155);
        g.add(bt);
      }
    }
  }

  // Настенные хомуты и распорки, реально крепящие стояк к стене позади (-Z локально)
  for (const cy of [0.68, 2.22, 2.9]) {
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.138, 0.055, 16), mats.darkMetalMat);
    collar.position.y = cy;
    g.add(collar);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.52), mats.darkMetalMat);
    strut.position.set(0, cy, -0.26);
    g.add(strut);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.022), mats.darkMetalMat);
    plate.position.set(0, cy, -0.51);
    g.add(plate);
  }

  // Корпус задвижки (чугунный барабан + сальник штока)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.185, 0.44, 16), mats.darkMetalMat);
  body.position.y = 1.32;
  g.add(body);
  const bonnet = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.14, 12), mats.darkMetalMat);
  bonnet.rotation.x = Math.PI * 0.5;
  bonnet.position.set(0, 1.32, 0.15);
  g.add(bonnet);
  const glandNut = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 6), mats.brassMat);
  glandNut.rotation.x = Math.PI * 0.5;
  glandNut.position.set(0, 1.32, 0.22);
  g.add(glandNut);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.20, 10), mats.darkMetalMat);
  stem.rotation.x = Math.PI * 0.5;
  stem.position.set(0, 1.32, 0.26);
  g.add(stem);

  // Боковой манометр давления на латунном отводе
  const siphon = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 8), mats.brassMat);
  siphon.rotation.z = Math.PI * 0.5;
  siphon.position.set(0.19, 1.66, 0.02);
  g.add(siphon);
  const gaugeCase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.044, 16), mats.darkMetalMat);
  gaugeCase.rotation.x = Math.PI * 0.5;
  gaugeCase.position.set(0.28, 1.66, 0.03);
  g.add(gaugeCase);
  const gaugeDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.062, 16),
    new THREE.MeshStandardMaterial({ color: 0xa69d88, roughness: 0.75, metalness: 0.05 })
  );
  gaugeDial.position.set(0.28, 1.66, 0.054);
  g.add(gaugeDial);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.006, 0.046, 0.006),
    new THREE.MeshStandardMaterial({ color: 0x6e241e, roughness: 0.65, metalness: 0.15 })
  );
  needle.position.set(0.272, 1.674, 0.057);
  needle.rotation.z = 0.65;
  g.add(needle);

  // Приглушённое потёртое маховиковое колесо (не кислотно-красная игрушка)
  const wheel = new THREE.Group();
  wheel.position.set(0, 1.32, 0.34);

  const valveRed = new THREE.MeshStandardMaterial({
    color: 0x6b2822,
    roughness: 0.72,
    metalness: 0.38,
    emissive: 0x260c09,
    emissiveIntensity: 0.28,
  });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.024, 10, 22), valveRed);
  wheel.add(rim);

  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.21, 8), valveRed);
    const a = (i / 5) * Math.PI * 2;
    spoke.position.set(Math.cos(a) * 0.105, Math.sin(a) * 0.105, 0);
    spoke.rotation.z = a - Math.PI * 0.5;
    wheel.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.048, 10), mats.darkMetalMat);
  hub.rotation.x = Math.PI * 0.5;
  wheel.add(hub);
  const capNut = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.028, 6), mats.brassMat);
  capNut.rotation.x = Math.PI * 0.5;
  capNut.position.z = 0.024;
  wheel.add(capNut);
  g.add(wheel);

  // Лёгкий контейнер света без реального PointLight — основной пул из 3 PointLight в main.js!
  const light = { color: new THREE.Color(0x8e382c), intensity: 1.25, distance: 4.2, pos: new THREE.Vector3(wx, 1.38, wz) };

  return { group: g, wheel, light, valveRed };
}

export function buildLevel(scene, stage = 1) {
  ACTIVE_MAP = MAPS[stage] || MAPS[1];
  const levelGroup = new THREE.Group();
  scene.add(levelGroup);

  const { wallMat, wallAltMat, wallCleanMat, wallStencilMat } = createWallMaterials();
  const floorMat = createFloorMaterial();
  const ceilMat = createCeilingMaterial();
  const metalMat = createRustMetalMaterial([70, 68, 63]);
  const darkMetalMat = createRustMetalMaterial([40, 39, 36]);
  const pipeMat = createRustMetalMaterial([80, 60, 48]);
  const woodMats = [createWoodMaterial(0), createWoodMaterial(1), createWoodMaterial(2)];
  const woodMat = woodMats[0];
  const tableTopMat = createTableTopMaterial();
  const batteryLabelMat = createBatteryLabelMaterial();
  const fuseBodyMat = createFuseBodyMaterial();
  const barrelOliveMat = createBarrelMaterial('olive');
  const barrelRedMat = createBarrelMaterial('red');
  const lampHousingMat = createLampHousingMaterial();
  const elevatorMat = createHazardDoorMaterial();
  const puddleMats = Array.from({ length: 3 }, (_, i) => createPuddleMaterial(i));
  const sensorFaceMat = createSensorFaceMaterial();
  const micGrilleMat = createMicGrilleMaterial();
  const notePaperMat = createNotePaperMaterial();
  const ventGrilleMat = createVentGrilleMaterial();
  const panelFaceMat = createPanelFaceMaterial();
  const lightConeTex = createLightConeTexture();
  const lightHaloTex = createLightHaloTexture();
  const contactShadowTex = createContactShadowTexture();
  const edgeAOTex = createEdgeAOTexture();
  const floorGrimeTex = createFloorGrimeTexture();
  const edgeAOMat = new THREE.MeshBasicMaterial({
    map: edgeAOTex,
    color: 0x000000,
    transparent: true,
    depthWrite: false,
    opacity: 0.62,
    fog: true,
  });
  const floorGrimeMat = new THREE.MeshBasicMaterial({
    map: floorGrimeTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.58,
    fog: true,
  });
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    color: 0x000000,
    transparent: true,
    depthWrite: false,
    opacity: 0.74,
    fog: true,
  });

  const addContactShadow = (wx, wz, sx, sz) => {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), contactShadowMat);
    s.rotation.x = -Math.PI * 0.5;
    s.position.set(wx, 0.008, wz);
    levelGroup.add(s);
    return s;
  };

  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x141412, roughness: 0.9, metalness: 0.05 });
  // Спокойный матовый тёмный металл для тонких элементов (цоколь, каркас столов, клетка ламп, подвесы) — 0 растяжек и мерцания
  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x201f1c, roughness: 0.78, metalness: 0.42 });
  // Чёрная глянцевая ПВХ-изоляция силовых кабелей (не серая палка!)
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0a, roughness: 0.42, metalness: 0.14 });
  const tapeRedMat = new THREE.MeshStandardMaterial({ color: 0x6e2520, roughness: 0.6 });
  const tapeYellowMat = new THREE.MeshStandardMaterial({ color: 0x8f7136, roughness: 0.6 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0x66635c, roughness: 0.54, metalness: 0.56, envMapIntensity: 0.22 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0x6f5a34, roughness: 0.54, metalness: 0.56, envMapIntensity: 0.22 });

  const propMats = {
    metalMat,
    darkMetalMat,
    pipeMat,
    woodMat,
    tableTopMat,
    batteryLabelMat,
    fuseBodyMat,
    rubberMat,
    chromeMat,
    brassMat,
  };

  const colliders = [];
  const wallBoxes = [];
  const physicsSpecs = [];
  const puddles = [];
  const lamps = [];
  const interactables = [];
  const sensors = [];
  const lockers = [];
  const officeDoors = [];
  const officeDisposableMats = [];
  const patrolTiles = [];

  // Слияние статичной геометрии одного материала (режет draw calls в разы, удаляет исходные буферы)
  const mergeGeoList = (geos) => {
    if (!geos.length) return null;
    if (geos.length === 1) return geos[0];
    const norm = geos.map((g) => (g.index ? g.toNonIndexed() : g));
    const merged = mergeGeometries(norm, false);
    for (let i = 0; i < geos.length; i++) {
      if (norm[i] !== geos[i]) norm[i].dispose();
      geos[i].dispose();
    }
    return merged;
  };
  const placeGeo = (geo, x, y, z, rx = 0, ry = 0, rz = 0) => {
    if (rx || ry || rz) {
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
        new THREE.Vector3(1, 1, 1)
      );
      geo.applyMatrix4(m);
    } else if (x || y || z) {
      geo.translate(x, y, z);
    }
    return geo;
  };

  const wallGeo = new THREE.BoxGeometry(TILE, WALL_H, TILE, 1, 6, 1);
  // Запекаем вертикальный AO прямо в вершины стен (сырость у пола, тень под потолком — 0 лишних draw calls)
  const applyVerticalWallAO = (geo) => {
    const pos = geo.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const wy = pos.getY(i) + WALL_H * 0.5;
      const bot = Math.min(1, wy / 0.62);
      const top = Math.min(1, (WALL_H - wy) / 0.68);
      const ao = (0.58 + 0.42 * bot * bot) * (0.56 + 0.44 * top * top);
      cols[i * 3] = ao;
      cols[i * 3 + 1] = ao * 0.99;
      cols[i * 3 + 2] = ao * 0.97;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  };
  applyVerticalWallAO(wallGeo);

  const floorGeo = new THREE.PlaneGeometry(TILE, TILE);
  const ceilGeo = new THREE.PlaneGeometry(TILE, TILE);

  const makeWorldBoxGeo = (w, h, d, tileM = 1.8) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const uv = g.attributes.uv;
    // Порядок граней BoxGeometry: +X(d×h), -X(d×h), +Y(w×d), -Y(w×d), +Z(w×h), -Z(w×h)
    const scales = [
      [d / tileM, h / tileM],
      [d / tileM, h / tileM],
      [w / tileM, d / tileM],
      [w / tileM, d / tileM],
      [w / tileM, h / tileM],
      [w / tileM, h / tileM],
    ];
    for (let f = 0; f < 6; f++) {
      const [su, sv] = scales[f];
      for (let v = 0; v < 4; v++) {
        const idx = f * 4 + v;
        uv.setXY(idx, uv.getX(idx) * su, uv.getY(idx) * sv);
      }
    }
    uv.needsUpdate = true;
    return g;
  };

  const makeWorldCylGeo = (r, h, segs = 10, tileM = 1.8) => {
    const g = new THREE.CylinderGeometry(r, r, h, segs);
    const uv = g.attributes.uv;
    const su = Math.max(0.5, (2 * Math.PI * r) / tileM);
    const sv = h / tileM;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
    }
    uv.needsUpdate = true;
    return g;
  };

  // Пропорциональный UV-масштаб (1.8–2.4 м на тайл: ни растяжки, ни мелкого повторения!)
  const ductGeo = makeWorldBoxGeo(TILE, 0.26, 0.42, 2.2);
  const flangeDuctGeo = makeWorldBoxGeo(0.06, 0.31, 0.48, 1.2);
  const beamGeo = makeWorldBoxGeo(0.28, 0.22, TILE, 2.4);
  const bbNSGeo = makeWorldBoxGeo(TILE, 0.08, 0.08, 1.8);
  const bbEWGeo = makeWorldBoxGeo(0.08, 0.08, TILE, 1.8);
  const crownNSGeo = makeWorldBoxGeo(TILE, 0.14, 0.11, 2.4);
  const crownEWGeo = makeWorldBoxGeo(0.11, 0.14, TILE, 2.4);
  const pilasterGeo = makeWorldBoxGeo(0.24, WALL_H, 0.24, 3.2);
  const pipeGeo = makeWorldCylGeo(0.065, TILE, 10, 1.6);
  const riserGeo = makeWorldCylGeo(0.055, WALL_H, 10, 1.6);
  const conduitGeo = makeWorldCylGeo(0.018, 1.45, 6, 1.2);
  const flangeGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.08, 10);
  const elevFrameGeo = makeWorldBoxGeo(0.24, 0.22, 2.42, 1.8);

  const stencilTargets = new Set(['2,0', '6,4', '10,4', '4,8', '10,8']);

  // Списки матриц для InstancedMesh статичных стен (основная с болтами, её вариация, чистая + рандом тона)
  const wallBuckets = { mat: [], alt: [], clean: [], stencil: [] };
  const wallColorBuckets = { mat: [], alt: [], clean: [], stencil: [] };
  const floorMatrices = [];
  const floorColors = [];
  const ceilMatrices = [];
  const ceilColors = [];
  const aoFloorMatrices = [];
  const aoCeilMatrices = [];
  const grimeMatrices = [];
  const crumbMatrices = [];
  const crumbColors = [];
  // Батчинг всей статичной геометрии коридора + дверных арок в InstancedMesh
  const trimBuckets = {
    beam: [], duct: [], flangeDuct: [], grille: [], pipe: [], hanger: [], flange: [],
    bbNS: [], bbEW: [], crownNS: [], crownEW: [], pilaster: [], cap: [], foot: [],
    archJamb: [], archLintelNS: [], archLintelEW: [], archSillNS: [], archSillEW: [], bulkheadNS: [], bulkheadEW: [],
    jboxBody: [], jboxLid: [], jboxBolt: [], jboxGland: [], cableBoxBody: [], cableBoxLid: [],
  };
  const jboxBodyGeo = makeWorldBoxGeo(0.22, 0.24, 0.08, 0.6);
  const cableBoxBodyGeo = makeWorldBoxGeo(0.18, 0.2, 0.09, 0.6);
  const jboxGlandGeo = new THREE.CylinderGeometry(0.018, 0.02, 0.04, 8);
  const archJambGeo = makeWorldBoxGeo(0.28, WALL_H, 0.34, 1.6);
  const archLintelNSGeo = makeWorldBoxGeo(TILE, 0.56, 0.36, 1.8);
  const archLintelEWGeo = makeWorldBoxGeo(0.36, 0.56, TILE, 1.8);
  const archSillNSGeo = makeWorldBoxGeo(TILE - 0.1, 0.02, 0.28, 1.4);
  const archSillEWGeo = makeWorldBoxGeo(0.28, 0.02, TILE - 0.1, 1.4);
  const bulkheadNSGeo = makeWorldBoxGeo(TILE, 0.34, 0.48, 2.0);
  const bulkheadEWGeo = makeWorldBoxGeo(0.48, 0.34, TILE, 2.0);
  const lampTileSet = new Set(['1,1', '6,1', '11,1', '2,5', '6,5', '10,5', '1,9', '6,9', '11,9']);
  const jboxLidGeo = new THREE.BoxGeometry(0.19, 0.21, 0.018);
  const jboxBoltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6);
  jboxBoltGeo.rotateX(Math.PI * 0.5);
  const grilleGeo = new THREE.BoxGeometry(0.62, 0.032, 0.28);
  const hangerGeo = new THREE.BoxGeometry(0.04, 0.42, 0.04);
  const capGeo = new THREE.BoxGeometry(0.3, 0.14, 0.3);
  const footGeo = new THREE.BoxGeometry(0.3, 0.24, 0.3);
  const pushTr = (arr, x, y, z, rz = 0) => {
    const m = new THREE.Matrix4();
    if (rz !== 0) {
      tmpQuat.setFromEuler(new THREE.Euler(0, 0, rz));
      tmpPos.set(x, y, z);
      m.compose(tmpPos, tmpQuat, tmpScale);
    } else {
      m.makeTranslation(x, y, z);
    }
    arr.push(m);
  };
  const aoStripW = 0.72;
  const aoFloorGeo = new THREE.PlaneGeometry(TILE, aoStripW);
  const aoCeilGeo = new THREE.PlaneGeometry(TILE, 0.56);
  const grimeGeo = new THREE.PlaneGeometry(1.5, 1.5);
  const tmpMat = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);

  // Помощник для матрицы полоски AO вдоль границы стены (side: 'n' | 's' | 'w' | 'e')
  const pushEdgeAO = (wx, wz, side, isCeil) => {
    const half = isCeil ? 0.28 : aoStripW * 0.5;
    const y = isCeil ? WALL_H - 0.007 : 0.007;
    let ox = 0;
    let oz = 0;
    let yaw = 0;
    // PlaneGeometry в локальных XY: после поворота в XZ (+Y->+Z или -Z) низ (v=0) должен лечь К СТЕНЕ
    if (side === 'n') { oz = -TILE * 0.5 + half; yaw = 0; }
    else if (side === 's') { oz = TILE * 0.5 - half; yaw = Math.PI; }
    else if (side === 'w') { ox = -TILE * 0.5 + half; yaw = Math.PI * 0.5; }
    else { ox = TILE * 0.5 - half; yaw = -Math.PI * 0.5; }
    // Для потолка (+PI/2) ось +Y смотрит в +Z, поэтому разворачиваем на PI
    const q = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(isCeil ? Math.PI * 0.5 : -Math.PI * 0.5, isCeil ? yaw + Math.PI : yaw, 0, 'YXZ')
    );
    const m = new THREE.Matrix4().compose(new THREE.Vector3(wx + ox, y, wz + oz), q, tmpScale);
    if (isCeil) aoCeilMatrices.push(m);
    else aoFloorMatrices.push(m);
  };

  const rebarMat = createRebarMaterial();
  const brokenConcreteMat = createBrokenConcreteMaterial();
  // Асимметричная форма куска щебня вместо правильного многогранника
  const rubbleGeo = new THREE.IcosahedronGeometry(0.046, 1);
  {
    const rp = rubbleGeo.attributes.position;
    for (let i = 0; i < rp.count; i++) {
      const vx = rp.getX(i);
      const vy = rp.getY(i);
      const vz = rp.getZ(i);
      const k = 0.72 + 0.44 * (Math.abs(Math.sin(vx * 73.1 + vy * 41.7 + vz * 59.3) * 43758.5453) % 1);
      rp.setXYZ(i, vx * k, vy * k * 0.78, vz * k);
    }
    rubbleGeo.computeVertexNormals();
  }
  const breakRubbleMatrices = [];
  const chippedMatCache = new Map();
  const getAOWallMat = (baseMat) => {
    if (!chippedMatCache.has(baseMat)) {
      const m = baseMat.clone();
      m.vertexColors = true;
      chippedMatCache.set(baseMat, m);
    }
    return chippedMatCache.get(baseMat);
  };
  const getChippedMat = getAOWallMat;
  const tmpEuler = new THREE.Euler();

  // Плавный 3D value-noise для органичных неповторяющихся сколов бетона
  const hash3 = (ix, iy, iz, seed) => {
    const v = Math.sin(ix * 127.1 + iy * 311.7 + iz * 74.7 + seed * 19.19) * 43758.5453123;
    return v - Math.floor(v);
  };
  const noise3 = (x, y, z, seed) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fy = y - iy;
    const fz = z - iz;
    const u = fx * fx * (3 - 2 * fx);
    const v = fy * fy * (3 - 2 * fy);
    const w = fz * fz * (3 - 2 * fz);
    const lerp = (a, b, t) => a + (b - a) * t;
    return lerp(
      lerp(lerp(hash3(ix, iy, iz, seed), hash3(ix + 1, iy, iz, seed), u), lerp(hash3(ix, iy + 1, iz, seed), hash3(ix + 1, iy + 1, iz, seed), u), v),
      lerp(lerp(hash3(ix, iy, iz + 1, seed), hash3(ix + 1, iy, iz + 1, seed), u), lerp(hash3(ix, iy + 1, iz + 1, seed), hash3(ix + 1, iy + 1, iz + 1, seed), u), v),
      w
    );
  };
  const fbm3 = (x, y, z, seed) =>
    noise3(x, y, z, seed) * 0.55 +
    noise3(x * 2.13, y * 2.13, z * 2.13, seed + 11) * 0.30 +
    noise3(x * 4.41, y * 4.41, z * 4.41, seed + 29) * 0.15;
  const smoothstep = (e0, e1, val) => {
    const t = Math.max(0, Math.min(1, (val - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  // Гладкий, асимметричный, реально вырезанный скол угла + детализированный каркас рифлёной арматуры
  const buildChippedWallMesh = (wx, wz, baseMat, corners, seedBase) => {
    const halfX = TILE * 0.5;
    const halfZ = TILE * 0.5;
    const halfY = WALL_H * 0.5;
    // 14×24×14 с уплотнением к кромкам сохраняет шаг ~1.8 см на сколе, но режет треугольники в >2× раза (для бюджетных GPU)
    const g = new THREE.BoxGeometry(TILE, WALL_H, TILE, 14, 24, 14);
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    const uv = g.attributes.uv;

    // Уплотняем кольца у рёбер (шаг ~1.2 см на угле) и пересчитываем UV строго по мировым размерам
    const remap = (t) => Math.sign(t) * (1 - Math.pow(1 - Math.abs(t), 2.35));
    for (let i = 0; i < pos.count; i++) {
      const x = remap(pos.getX(i) / halfX) * halfX;
      const y = pos.getY(i);
      const z = remap(pos.getZ(i) / halfZ) * halfZ;
      pos.setXYZ(i, x, y, z);
      const nx = norm.getX(i);
      const nz = norm.getZ(i);
      if (nx > 0.5) uv.setXY(i, 0.5 - z / TILE, 0.5 + y / WALL_H);
      else if (nx < -0.5) uv.setXY(i, 0.5 + z / TILE, 0.5 + y / WALL_H);
      else if (nz > 0.5) uv.setXY(i, 0.5 + x / TILE, 0.5 + y / WALL_H);
      else if (nz < -0.5) uv.setXY(i, 0.5 - x / TILE, 0.5 + y / WALL_H);
    }

    const specs = corners.map(([kx, kz], idx) => {
      const seed = seedBase + idx * 97 + kx * 13 + kz * 29;
      const h = (n) => Math.abs(Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453) % 1;
      return {
        kx,
        kz,
        seed,
        h,
        yCenter: 0.72 + h(1) * 1.12,
        halfH: 0.34 + h(2) * 0.36,
        reachX: 0.16 + h(3) * 0.22,
        reachZ: 0.16 + h(4) * 0.22,
        maxDepth: 0.095 + h(5) * 0.065,
        skew: (h(6) - 0.5) * 0.45,
      };
    });

    // Индексированная геометрия (БЕЗ toNonIndexed -> плавные нормали, ноль квадратных фасеток!)
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const wy = y + halfY;
      // Совпадающий с wallGeo вертикальный AO, чтобы сколотые углы бесшовно стыковались с целыми стенами
      const botAO = Math.min(1, wy / 0.62);
      const topAO = Math.min(1, (WALL_H - wy) / 0.68);
      const vAO = (0.58 + 0.42 * botAO * botAO) * (0.56 + 0.44 * topAO * topAO);
      let cr = vAO;
      let cg = vAO * 0.99;
      let cb = vAO * 0.97;

      for (const sp of specs) {
        const dx = halfX - sp.kx * x;
        const dz = halfZ - sp.kz * z;
        const maxR = Math.max(sp.reachX, sp.reachZ);
        if (wy < 0.26 || wy > WALL_H - 0.26 || dx > maxR + 0.12 || dz > maxR + 0.12) continue;

        const nWarp = fbm3(dx * 5.2, wy * 3.8, dz * 5.2, sp.seed);
        const nFine = fbm3(dx * 12.5, wy * 9.5, dz * 12.5, sp.seed + 47);

        // Асимметричная вертикальная и горизонтальная форма скола без правильного овала
        const yShifted = wy - sp.yCenter + sp.skew * (dx - dz);
        const absY = Math.abs(yShifted) / sp.halfH + (nWarp - 0.5) * 0.52;
        if (absY >= 1.25) continue;

        const rx = sp.reachX * (0.62 + nWarp * 0.72);
        const rz = sp.reachZ * (0.62 + nWarp * 0.72);
        const cornerRatio = Math.hypot(dx / rx, dz / rz) + (nFine - 0.5) * 0.34;
        const vEnv = 1 - smoothstep(0.18, 1.05, absY);
        const hEnv = 1 - smoothstep(0.08, 1.0, cornerRatio);
        const mask = vEnv * hEnv;

        if (mask > 0.001) {
          const rock = 0.62 + nFine * 0.56;
          const depth = sp.maxDepth * Math.pow(mask, 0.78) * rock;
          // Смещение внутрь + лёгкий органичный джиттер ломает прямоугольные ряды вершин
          x -= sp.kx * depth * 0.74;
          z -= sp.kz * depth * 0.74;
          const jitter = Math.min(0.012, depth * 0.16);
          y += (nFine - 0.5) * jitter * 1.4;
          x += (nWarp - 0.5) * jitter;
          z += (nFine - 0.5) * jitter;

          const blend = smoothstep(0.002, 0.032, depth);
          const rustStreak = Math.max(0, 1 - Math.hypot(dx, dz) / 0.11) * Math.max(0, 0.9 - absY) * smoothstep(0.0, 0.05, depth);
          const shade = 0.20 + 0.17 * (1 - Math.min(1, depth / sp.maxDepth)) + (nFine - 0.5) * 0.07;
          const br = shade * 1.05 + rustStreak * 0.18;
          const bg = shade * 0.99 + rustStreak * 0.05;
          const bb = shade * 0.91 - rustStreak * 0.03;

          cr = Math.min(cr, vAO * (1 + (br - 1) * blend));
          cg = Math.min(cg, vAO * (1 + (bg - 1) * blend));
          cb = Math.min(cb, vAO * (1 + (bb - 1) * blend));
        } else {
          // Мягкая пыльная осыпь/скол краски на кромке
          const rim = (1 - smoothstep(0.95, 1.24, cornerRatio)) * (1 - smoothstep(0.55, 1.15, absY));
          if (rim > 0.01) {
            const rf = rim * 0.16;
            cr = Math.min(cr, vAO * (1 - rf * 0.45));
            cg = Math.min(cg, vAO * (1 - rf * 0.52));
            cb = Math.min(cb, vAO * (1 - rf * 0.72));
          }
        }
      }

      pos.setXYZ(i, x, y, z);
      colors[i * 3] = cr;
      colors[i * 3 + 1] = cg;
      colors[i * 3 + 2] = cb;
    }

    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, getChippedMat(baseMat));
    mesh.position.set(wx, halfY, wz);
    mesh.receiveShadow = true;
    levelGroup.add(mesh);

    // Детализированный каркас рифлёной арматуры — сливаем в 1 draw call на угол (вместо 7–8)
    for (const sp of specs) {
      const cageGeos = [];
      const baseDepth = sp.maxDepth * 0.34;
      const yBot = Math.max(0.30, sp.yCenter - sp.halfH * 0.88);
      const yTop = Math.min(WALL_H - 0.30, sp.yCenter + sp.halfH * 0.88);
      const span = yTop - yBot;
      const rodXs = [];
      const rodZs = [];
      const rodCount = 2;

      for (let k = 0; k < rodCount; k++) {
        const insetX = baseDepth + (k === 0 ? 0.008 : 0.044);
        const insetZ = baseDepth + (k === 0 ? 0.044 : 0.008);
        const px = wx + sp.kx * (halfX - insetX);
        const pz = wz + sp.kz * (halfZ - insetZ);
        rodXs.push(px);
        rodZs.push(pz);
        const bow = (sp.h(12 + k) - 0.35) * 0.022;
        const twist = (sp.h(16 + k) - 0.5) * 0.014;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(px - sp.kx * 0.018, yBot - 0.04, pz - sp.kz * 0.018),
          new THREE.Vector3(px + sp.kx * bow * 0.65, yBot + span * 0.32, pz + sp.kz * (bow * 0.45 + twist)),
          new THREE.Vector3(px + sp.kx * bow, yBot + span * 0.56, pz + sp.kz * (bow * 0.72 - twist)),
          new THREE.Vector3(px + sp.kx * bow * 0.4, yBot + span * 0.78, pz + sp.kz * bow * 0.35),
          new THREE.Vector3(px - sp.kx * 0.018, yTop + 0.04, pz - sp.kz * 0.018),
        ]);
        cageGeos.push(new THREE.TubeGeometry(curve, 10, 0.0074, 6, false));
      }

      // Поперечные хомуты + вязальная проволока
      const ties = span > 0.62 ? 3 : 2;
      for (let t = 0; t < ties; t++) {
        const ty = yBot + span * ((t + 1) / (ties + 1)) + (sp.h(22 + t) - 0.5) * 0.045;
        const tilt = (sp.h(27 + t) - 0.5) * 0.032;
        const sCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(wx + sp.kx * (halfX - baseDepth - 0.14), ty - tilt, wz + sp.kz * (halfZ - baseDepth - 0.025)),
          new THREE.Vector3(wx + sp.kx * (halfX - baseDepth - 0.01), ty, wz + sp.kz * (halfZ - baseDepth - 0.01)),
          new THREE.Vector3(wx + sp.kx * (halfX - baseDepth - 0.025), ty + tilt, wz + sp.kz * (halfZ - baseDepth - 0.14)),
        ]);
        cageGeos.push(new THREE.TubeGeometry(sCurve, 7, 0.0045, 5, false));

        const tieGeo = new THREE.TorusGeometry(0.0105, 0.0018, 4, 8);
        placeGeo(tieGeo, rodXs[t % 2], ty, rodZs[t % 2], Math.PI * 0.35 + sp.h(32 + t) * 0.4, sp.h(36 + t) * 3.1, 0.5);
        cageGeos.push(tieGeo);
      }

      const mergedCage = mergeGeoList(cageGeos);
      if (mergedCage) levelGroup.add(new THREE.Mesh(mergedCage, rebarMat));

      // Мелкий щебень строго НА ПОЛУ под углом
      const chips = 4 + Math.floor(sp.h(40) * 4);
      for (let m = 0; m < chips; m++) {
        const ang = sp.h(45 + m) * Math.PI * 0.5;
        const dist = 0.06 + sp.h(55 + m) * 0.42;
        const cx = wx + sp.kx * (halfX + Math.cos(ang) * dist);
        const cz = wz + sp.kz * (halfZ + Math.sin(ang) * dist);
        const rs = 0.36 + sp.h(65 + m) * 0.85;
        const ryScale = rs * (0.28 + sp.h(75 + m) * 0.28);
        tmpPos.set(cx, ryScale * 0.024, cz);
        tmpEuler.set(sp.h(80 + m) * 3, sp.h(85 + m) * 3, sp.h(90 + m) * 3);
        tmpQuat.setFromEuler(tmpEuler);
        breakRubbleMatrices.push(new THREE.Matrix4().compose(tmpPos, tmpQuat, new THREE.Vector3(rs, ryScale, rs * (0.72 + sp.h(95 + m) * 0.4))));
      }
    }
  };

  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const wx = c * TILE;
      const wz = r * TILE;

      if (ACTIVE_MAP[r][c] === '#') {
        // На обеих главах оставляем тайл (12, 9) под единую проходимую кабину лифта (бесшовный подъём без экрана перехода)
        if (c === 12 && r === 9) continue;
        const useStencil = stencilTargets.has(`${c},${r}`);
        const pickVar = (c * 7 + r * 13) % 4;
        const baseMat = useStencil
          ? wallStencilMat
          : pickVar === 0
            ? wallMat
            : pickVar === 1
              ? wallAltMat
              : wallCleanMat;

        const damagedCorners = [];
        if (!useStencil) {
          for (const [kx, kz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            if (isWalkable(c + kx, r) && isWalkable(c, r + kz) && isWalkable(c + kx, r + kz)) {
              const hash = ((c * 19 + r * 23 + (kx + 2) * 11 + (kz + 2) * 13 + stage * 7) % 9);
              if (hash < 2) damagedCorners.push([kx, kz]);
            }
          }
        }

        if (damagedCorners.length > 0) {
          buildChippedWallMesh(wx, wz, baseMat, damagedCorners, c * 43 + r * 29 + stage * 17);
        } else {
          tmpMat.makeTranslation(wx, WALL_H * 0.5, wz);
          const vHash = ((c * 31 + r * 47 + stage * 13) % 100) / 100;
          const tone = 0.86 + vHash * 0.21;
          const warm = 0.94 + (((c * 17 + r * 29) % 100) / 100) * 0.11;
          const wc = new THREE.Color(tone * warm, tone, tone * (2 - warm));
          if (useStencil) { wallBuckets.stencil.push(tmpMat.clone()); wallColorBuckets.stencil.push(wc); }
          else if (pickVar === 0) { wallBuckets.mat.push(tmpMat.clone()); wallColorBuckets.mat.push(wc); }
          else if (pickVar === 1) { wallBuckets.alt.push(tmpMat.clone()); wallColorBuckets.alt.push(wc); }
          else { wallBuckets.clean.push(tmpMat.clone()); wallColorBuckets.clean.push(wc); }
        }

        const box = {
          minX: wx - TILE * 0.5,
          maxX: wx + TILE * 0.5,
          minZ: wz - TILE * 0.5,
          maxZ: wz + TILE * 0.5,
        };
        colliders.push(box);
        wallBoxes.push(box);
      } else {
        patrolTiles.push({ c, r });

        // Запечённый тайловый AO по числу соседних стен (узкие тупики темнее перекрёстков — 0 цены на GPU)
        const wallNbr =
          (isWalkable(c - 1, r) ? 0 : 1) +
          (isWalkable(c + 1, r) ? 0 : 1) +
          (isWalkable(c, r - 1) ? 0 : 1) +
          (isWalkable(c, r + 1) ? 0 : 1);
        const fHash = ((c * 23 + r * 41 + stage * 19) % 100) / 100;
        const fAO = (1.0 - wallNbr * 0.095) * (0.94 + fHash * 0.10);
        const cAO = (1.0 - wallNbr * 0.11) * (0.93 + fHash * 0.10);

        const rot90 = ((c * 17 + r * 29 + stage * 7) % 4) * (Math.PI * 0.5);
        tmpQuat.setFromEuler(new THREE.Euler(-Math.PI * 0.5, rot90, 0, 'YXZ'));
        tmpPos.set(wx, 0, wz);
        floorMatrices.push(new THREE.Matrix4().compose(tmpPos, tmpQuat, tmpScale));
        floorColors.push(new THREE.Color(fAO * 1.01, fAO, fAO * 0.97));

        tmpQuat.setFromEuler(new THREE.Euler(Math.PI * 0.5, 0, 0));
        tmpPos.set(wx, WALL_H, wz);
        ceilMatrices.push(new THREE.Matrix4().compose(tmpPos, tmpQuat, tmpScale));
        ceilColors.push(new THREE.Color(cAO, cAO, cAO * 1.02));

        // Стальные дверные рамы (не пересекаем лампы, лифт, дверь и интерьер офиса, трафареты и кабели!)
        const isLampTile = lampTileSet.has(`${c},${r}`);
        const isOfficeDoorTile = stage === 1 && c === 9 && r === 2;
        const isOfficeTile = stage === 1 && r === 1 && c >= 9 && c <= 11;
        const hasStencilNorth = !isWalkable(c, r - 1) && stencilTargets.has(`${c},${r - 1}`);
        const isNotDoorZone = !(c === 1 && r === 1) && !(c === 11 && r === 9) && !isLampTile && !isOfficeDoorTile && !isOfficeTile;
        const narrowNS = !isWalkable(c - 1, r) && !isWalkable(c + 1, r) && isWalkable(c, r - 1) && isWalkable(c, r + 1);
        const narrowEW = !isWalkable(c, r - 1) && !isWalkable(c, r + 1) && isWalkable(c - 1, r) && isWalkable(c + 1, r);
        let placedArch = false;
        if (isNotDoorZone && narrowNS && (c + r + stage) % 3 === 0) {
          pushTr(trimBuckets.archJamb, wx - (TILE * 0.5 - 0.14), WALL_H * 0.5, wz);
          pushTr(trimBuckets.archJamb, wx + (TILE * 0.5 - 0.14), WALL_H * 0.5, wz);
          pushTr(trimBuckets.archLintelNS, wx, WALL_H - 0.28, wz);
          pushTr(trimBuckets.archSillNS, wx, 0.01, wz);
          placedArch = true;
        } else if (isNotDoorZone && !hasStencilNorth && narrowEW && (c + r + stage) % 3 === 0) {
          pushTr(trimBuckets.archJamb, wx, WALL_H * 0.5, wz - (TILE * 0.5 - 0.14));
          pushTr(trimBuckets.archJamb, wx, WALL_H * 0.5, wz + (TILE * 0.5 - 0.14));
          pushTr(trimBuckets.archLintelEW, wx, WALL_H - 0.28, wz);
          pushTr(trimBuckets.archSillEW, wx, 0.01, wz);
          placedArch = true;
        }
        // Пониженные бетонные перемычки потолка строго на стыках плит (никогда не режут плафоны ламп)
        if (!placedArch && isNotDoorZone && (c * 7 + r * 11 + stage * 3) % 5 === 0) {
          if (isWalkable(c, r - 1) && isWalkable(c, r + 1)) {
            pushTr(trimBuckets.bulkheadNS, wx, WALL_H - 0.17, wz);
          } else if (isWalkable(c - 1, r) && isWalkable(c + 1, r)) {
            pushTr(trimBuckets.bulkheadEW, wx, WALL_H - 0.17, wz);
          }
        }

        // Потолочные ж/б балки-ригели (разбивают плоский потолок на индустриальные пролёты)
        if (c % 2 === 1) {
          pushTr(trimBuckets.beam, wx - TILE * 0.42, WALL_H - 0.11, wz);
        }

        // Непрерывный оцинкованный короб вентиляции с фланцами вдоль всей северной стены (никаких обрубков!)
        if (!isWalkable(c, r - 1)) {
          pushTr(trimBuckets.duct, wx, WALL_H - 0.16, wz - TILE * 0.36);
          pushTr(trimBuckets.flangeDuct, wx - TILE * 0.47, WALL_H - 0.16, wz - TILE * 0.36);

          if (c % 2 === 0) {
            pushTr(trimBuckets.grille, wx, WALL_H - 0.30, wz - TILE * 0.36);
          }
        }

        // Непрерывные парные магистральные трубы вдоль южной стены (всегда с подвесами, никогда не висят в воздухе!)
        if (!isWalkable(c, r + 1)) {
          for (const dy of [-0.22, -0.36]) {
            pushTr(trimBuckets.pipe, wx, WALL_H + dy, wz + TILE * 0.38, Math.PI * 0.5);
          }
          for (const ox of [-TILE * 0.35, TILE * 0.35]) {
            pushTr(trimBuckets.hanger, wx + ox, WALL_H - 0.21, wz + TILE * 0.38);
          }
          pushTr(trimBuckets.flange, wx - TILE * 0.44, WALL_H - 0.22, wz + TILE * 0.38, Math.PI * 0.5);
        }

        // Вертикальные стояки и настенные распредкоробки в углах (убирают «голые кубы»)
        if (!isOfficeTile && !isWalkable(c - 1, r) && !isWalkable(c, r - 1)) {
          const riser = new THREE.Mesh(riserGeo, pipeMat);
          riser.position.set(wx - TILE * 0.43, WALL_H * 0.5, wz - TILE * 0.43);
          levelGroup.add(riser);
          for (const hy of [0.85, 2.25]) {
            const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 10), darkTrimMat);
            clamp.position.set(wx - TILE * 0.43, hy, wz - TILE * 0.43);
            levelGroup.add(clamp);
          }
        }
        if (!isOfficeTile && (c + r) % 3 === 0 && !isWalkable(c, r + 1)) {
          const jx = wx - 0.8;
          const jz = wz + TILE * 0.475;
          pushTr(trimBuckets.jboxBody, jx, 1.85, jz);
          pushTr(trimBuckets.jboxLid, jx, 1.85, jz - 0.044);
          for (const [bx, by] of [[-0.075, -0.085], [0.075, -0.085], [-0.075, 0.085], [0.075, 0.085]]) {
            pushTr(trimBuckets.jboxBolt, jx + bx, 1.85 + by, jz - 0.055);
          }
          pushTr(trimBuckets.jboxGland, jx, 1.98, jz);
          const conduit = new THREE.Mesh(conduitGeo, darkTrimMat);
          conduit.position.set(jx, 2.6, jz);
          levelGroup.add(conduit);
        }

        // Широкий бетонный цоколь, потолочный карниз и периметральный AO на полу/потолке
        if (!isWalkable(c, r - 1)) {
          if (!isOfficeTile) {
            pushTr(trimBuckets.bbNS, wx, 0.04, wz - TILE * 0.48);
            pushTr(trimBuckets.crownNS, wx, WALL_H - 0.07, wz - TILE * 0.47);
          }
          pushEdgeAO(wx, wz, 'n', false);
          pushEdgeAO(wx, wz, 'n', true);
        }
        if (!isWalkable(c, r + 1)) {
          if (!isOfficeTile) {
            pushTr(trimBuckets.bbNS, wx, 0.04, wz + TILE * 0.48);
            pushTr(trimBuckets.crownNS, wx, WALL_H - 0.07, wz + TILE * 0.47);
          }
          pushEdgeAO(wx, wz, 's', false);
          pushEdgeAO(wx, wz, 's', true);
        }
        if (!isWalkable(c - 1, r)) {
          if (!isOfficeTile) {
            pushTr(trimBuckets.bbEW, wx - TILE * 0.48, 0.04, wz);
            pushTr(trimBuckets.crownEW, wx - TILE * 0.47, WALL_H - 0.07, wz);
          }
          pushEdgeAO(wx, wz, 'w', false);
          pushEdgeAO(wx, wz, 'w', true);
        }
        if (!isWalkable(c + 1, r)) {
          if (!isOfficeTile) {
            pushTr(trimBuckets.bbEW, wx + TILE * 0.48, 0.04, wz);
            pushTr(trimBuckets.crownEW, wx + TILE * 0.47, WALL_H - 0.07, wz);
          }
          pushEdgeAO(wx, wz, 'e', false);
          pushEdgeAO(wx, wz, 'e', true);
        }

        // Нерегулярные декали сырости/масла/копоти на полу (ломают сетку плитки)
        if ((c * 11 + r * 7) % 2 === 0) {
          const hash = ((c * 37 + r * 53) % 100) / 100;
          const gx = wx + (hash - 0.5) * 1.4;
          const gz = wz + (((c * 19 + r * 41) % 100) / 100 - 0.5) * 1.4;
          const gs = 0.65 + hash * 0.85;
          const gq = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(-Math.PI * 0.5, hash * Math.PI * 2, 0, 'YXZ')
          );
          grimeMatrices.push(
            new THREE.Matrix4().compose(new THREE.Vector3(gx, 0.005, gz), gq, new THREE.Vector3(gs, gs * (0.75 + hash * 0.4), 1))
          );
        }

        // Угловые пилястры/колонны с башмаками и капителями + случайные разломы бетона на внутренних и внешних углах
        const cornerPairs = [
          [-1, -1, !isWalkable(c - 1, r) && !isWalkable(c, r - 1)],
          [1, -1, !isWalkable(c + 1, r) && !isWalkable(c, r - 1)],
          [-1, 1, !isWalkable(c - 1, r) && !isWalkable(c, r + 1)],
          [1, 1, !isWalkable(c + 1, r) && !isWalkable(c, r + 1)],
        ];
        for (const [sx, sz, hasCorner] of cornerPairs) {
          if (!hasCorner || isOfficeTile) continue;
          const cx = wx + sx * (TILE * 0.465);
          const cz = wz + sz * (TILE * 0.465);
          pushTr(trimBuckets.pilaster, cx, WALL_H * 0.5, cz);
          pushTr(trimBuckets.cap, cx, WALL_H - 0.07, cz);
          pushTr(trimBuckets.foot, cx, 0.12, cz);

          // Оптимизированный кластер разнородных крошек в углу (честный линейный цвет под темноту бетона, 4 тр./крошку, 1 draw call!)
          const cCount = 10 + ((c * 13 + r * 7) % 5);
          for (let k = 0; k < cCount; k++) {
            const h1 = (((c * 31 + r * 17 + k * 43 + sx * 11 + sz * 23) % 97) + 97) % 97 / 97;
            const h2 = (((c * 19 + r * 41 + k * 29 + sx * 7 + sz * 13) % 89) + 89) % 89 / 89;
            const h3 = (((c * 53 + r * 11 + k * 17) % 83) + 83) % 83 / 83;
            const spread = Math.pow(h1, 1.35) * 0.68;
            const spread2 = Math.pow(h2, 1.35) * 0.68;
            const px = wx + sx * (TILE * 0.43 - spread);
            const pz = wz + sz * (TILE * 0.43 - spread2);
            const bs = 0.55 + h3 * 1.15;
            const sy = bs * (0.28 + h1 * 0.30);
            const szS = bs * (0.62 + h2 * 0.72);
            tmpPos.set(px, sy * 0.022, pz);
            tmpEuler.set(h1 * 3.1, h2 * 6.2, h3 * 3.1);
            tmpQuat.setFromEuler(tmpEuler);
            crumbMatrices.push(new THREE.Matrix4().compose(tmpPos, tmpQuat, new THREE.Vector3(bs, sy, szS)));
            // Линейные цвета (0.018..0.044 ≈ 36..58/255 sRGB — тон пола и стен, без белого мела!)
            const tone = k % 3 === 0 ? [0.036, 0.033, 0.027] : k % 3 === 1 ? [0.020, 0.019, 0.017] : [0.040, 0.022, 0.014];
            const mul = 0.78 + h1 * 0.38;
            crumbColors.push(new THREE.Color(tone[0] * mul, tone[1] * mul, tone[2] * mul));
          }
        }
        // Россыпи крошек вдоль всех 4 стен (честная 3D-геометрия с освещением, 1 draw call!)
        const wallEdges = [
          [!isWalkable(c, r - 1), 0, -1],
          [!isWalkable(c, r + 1), 0, 1],
          [!isWalkable(c - 1, r), -1, 0],
          [!isWalkable(c + 1, r), 1, 0],
        ];
        for (const [hasW, nx, nz] of wallEdges) {
          if (!hasW) continue;
          const nCrumb = isOfficeTile ? 3 : 6 + ((c * 7 + r * 11 + nx * 3 + nz * 5) % 3);
          for (let k = 0; k < nCrumb; k++) {
            const h1 = (((c * 23 + r * 37 + k * 61 + nx * 17) % 97) + 97) % 97 / 97;
            const h2 = (((c * 47 + r * 13 + k * 31 + nz * 29) % 89) + 89) % 89 / 89;
            const h3 = (((c * 13 + r * 59 + k * 19 + nx * 7) % 83) + 83) % 83 / 83;
            const along = (h1 - 0.5) * (TILE * 0.84);
            const away = 0.11 + Math.pow(h2, 1.3) * 0.48;
            const px = nx !== 0 ? wx + nx * (TILE * 0.5 - away) : wx + along;
            const pz = nz !== 0 ? wz + nz * (TILE * 0.5 - away) : wz + along;
            const bs = 0.50 + h3 * 1.05;
            const sy = bs * (0.26 + h1 * 0.28);
            tmpPos.set(px, sy * 0.020, pz);
            tmpEuler.set(h2 * 3.1, h1 * 6.2, h3 * 2.4);
            tmpQuat.setFromEuler(tmpEuler);
            crumbMatrices.push(new THREE.Matrix4().compose(tmpPos, tmpQuat, new THREE.Vector3(bs, sy, bs * (0.58 + h1 * 0.65))));
            const tone = k % 3 === 0 ? [0.032, 0.030, 0.024] : k % 3 === 1 ? [0.018, 0.017, 0.015] : [0.036, 0.020, 0.013];
            const mul = 0.78 + h2 * 0.36;
            crumbColors.push(new THREE.Color(tone[0] * mul, tone[1] * mul, tone[2] * mul));
          }
        }

        // Провода ТОЛЬКО между реальными клеммными коробками и НЕ сквозь арки, стены офиса или трафарет Б-4!
        if (!placedArch && !isOfficeDoorTile && !isOfficeTile && !hasStencilNorth && (c + r) % 2 === 1 && !isWalkable(c, r - 1)) {
          const zWall = wz - TILE * 0.5;
          const xLeft = wx - 1.15;
          const xRight = wx + 1.15;
          const yBox = 2.52;

          // Две детализированные распределительные коробки (сбатчены в InstancedMesh — ~6 draw calls на весь уровень)
          for (const bx of [xLeft, xRight]) {
            pushTr(trimBuckets.cableBoxBody, bx, yBox, zWall + 0.045);
            pushTr(trimBuckets.cableBoxLid, bx, yBox, zWall + 0.094);
            for (const [cx, cy] of [[-0.06, -0.068], [0.06, -0.068], [-0.06, 0.068], [0.06, 0.068]]) {
              pushTr(trimBuckets.jboxBolt, bx + cx, yBox + cy, zWall + 0.105);
            }
            pushTr(trimBuckets.jboxGland, bx + (bx < wx ? 0.1 : -0.1), yBox - 0.02, zWall + 0.065, Math.PI * 0.5);
          }

          // Чёрный силовой кабель, реально входящий в оба сальника (выс. 2.28м+, не задевает датчики)
          const sagCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(xLeft + 0.1, yBox - 0.02, zWall + 0.065),
            new THREE.Vector3(wx - 0.42, yBox - 0.22, zWall + 0.085),
            new THREE.Vector3(wx + 0.42, yBox - 0.24, zWall + 0.085),
            new THREE.Vector3(xRight - 0.1, yBox - 0.02, zWall + 0.065),
          ]);
          const cable = new THREE.Mesh(new THREE.TubeGeometry(sagCurve, 18, 0.015, 7, false), cableMat);
          levelGroup.add(cable);

          // Цветовые маркировочные стяжки на кабеле
          for (const [tVal, tMat] of [[0.28, tapeRedMat], [0.72, tapeYellowMat]]) {
            const p = sagCurve.getPoint(tVal);
            const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.036, 8), tMat);
            tie.rotation.z = Math.PI * 0.5;
            tie.position.copy(p);
            levelGroup.add(tie);
          }
        }

        // Мелкий 3D-мусор и обломки бетона у стен (не внутри офиса!)
        if (!isOfficeTile && (c * 7 + r * 13) % 3 === 0) {
          const debrisCount = 2 + ((c + r) % 2);
          for (let di = 0; di < debrisCount; di++) {
            const ang = ((c * 17 + r * 29 + di * 11) % 100) / 100 * Math.PI * 2;
            const rad = 0.85 + ((di * 37 + c) % 10) * 0.05;
            const dx = wx + Math.cos(ang) * rad;
            const dz = wz + Math.sin(ang) * rad;
            const dw = 0.09 + ((di * 13) % 6) * 0.025;
            const dh = 0.045 + ((di * 19) % 4) * 0.015;
            const dd = 0.08 + ((di * 11) % 5) * 0.022;
            const chunk = new THREE.Mesh(
              new THREE.DodecahedronGeometry(Math.max(dw, dd) * 0.58, 0),
              di % 3 === 0 ? darkMetalMat : wallMat
            );
            chunk.scale.set(1, dh / Math.max(dw, dd), dd / dw);
            chunk.position.set(dx, dh * 0.55, dz);
            chunk.rotation.set(di * 0.6, di * 1.3, di * 0.4);
            levelGroup.add(chunk);
            physicsSpecs.push({
              kind: 'debris',
              mesh: chunk,
              material: di % 3 === 0 ? 'metal' : 'concrete',
              mass: di % 3 === 0 ? 1.8 : 1.3,
            });
            interactables.push({
              type: 'debris',
              label: di % 3 === 0 ? 'Подобрать обломок' : 'Подобрать камень',
              group: chunk,
              hitPos: chunk.position.clone(),
              radius: 0.7,
              collected: false,
            });
          }
        }
      }
    }
  }

  // Создаём InstancedMesh для всех стен, пола и потолка (+ per-instance AO / тональность без лишних draw calls)
  const makeInstanced = (geo, mat, matrices, receiveShadow = true, colors = null) => {
    if (!matrices.length) return;
    const im = new THREE.InstancedMesh(geo, mat, matrices.length);
    for (let i = 0; i < matrices.length; i++) {
      im.setMatrixAt(i, matrices[i]);
      if (colors && colors[i]) im.setColorAt(i, colors[i]);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.receiveShadow = receiveShadow;
    levelGroup.add(im);
  };
  makeInstanced(wallGeo, getAOWallMat(wallMat), wallBuckets.mat, true, wallColorBuckets.mat);
  makeInstanced(wallGeo, getAOWallMat(wallAltMat), wallBuckets.alt, true, wallColorBuckets.alt);
  makeInstanced(wallGeo, getAOWallMat(wallCleanMat), wallBuckets.clean, true, wallColorBuckets.clean);
  makeInstanced(wallGeo, getAOWallMat(wallStencilMat), wallBuckets.stencil, true, wallColorBuckets.stencil);
  makeInstanced(floorGeo, floorMat, floorMatrices, true, floorColors);
  makeInstanced(ceilGeo, ceilMat, ceilMatrices, false, ceilColors);
  makeInstanced(aoFloorGeo, edgeAOMat, aoFloorMatrices, false);
  makeInstanced(aoCeilGeo, edgeAOMat, aoCeilMatrices, false);
  makeInstanced(grimeGeo, floorGrimeMat, grimeMatrices, false);
  if (crumbMatrices.length > 0) {
    const crumbGeo = new THREE.TetrahedronGeometry(0.048, 0); // 4 треугольника на крошку!
    const crumbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0.04, envMapIntensity: 0.05 });
    makeInstanced(crumbGeo, crumbMat, crumbMatrices, false, crumbColors);
    officeDisposableMats.push(crumbMat);
  }
  makeInstanced(beamGeo, darkMetalMat, trimBuckets.beam, false);
  makeInstanced(ductGeo, darkMetalMat, trimBuckets.duct, false);
  makeInstanced(flangeDuctGeo, darkTrimMat, trimBuckets.flangeDuct, false);
  makeInstanced(grilleGeo, ventGrilleMat, trimBuckets.grille, false);
  makeInstanced(pipeGeo, pipeMat, trimBuckets.pipe, false);
  makeInstanced(hangerGeo, darkTrimMat, trimBuckets.hanger, false);
  makeInstanced(flangeGeo, darkTrimMat, trimBuckets.flange, false);
  makeInstanced(bbNSGeo, darkTrimMat, trimBuckets.bbNS, false);
  makeInstanced(bbEWGeo, darkTrimMat, trimBuckets.bbEW, false);
  makeInstanced(crownNSGeo, darkTrimMat, trimBuckets.crownNS, false);
  makeInstanced(crownEWGeo, darkTrimMat, trimBuckets.crownEW, false);
  makeInstanced(pilasterGeo, wallMat, trimBuckets.pilaster, false);
  makeInstanced(capGeo, darkTrimMat, trimBuckets.cap, false);
  makeInstanced(footGeo, darkTrimMat, trimBuckets.foot, false);
  makeInstanced(archJambGeo, darkTrimMat, trimBuckets.archJamb, true);
  makeInstanced(archLintelNSGeo, darkTrimMat, trimBuckets.archLintelNS, false);
  makeInstanced(archLintelEWGeo, darkTrimMat, trimBuckets.archLintelEW, false);
  makeInstanced(archSillNSGeo, darkMetalMat, trimBuckets.archSillNS, true);
  makeInstanced(archSillEWGeo, darkMetalMat, trimBuckets.archSillEW, true);
  makeInstanced(bulkheadNSGeo, wallCleanMat, trimBuckets.bulkheadNS, false);
  makeInstanced(bulkheadEWGeo, wallCleanMat, trimBuckets.bulkheadEW, false);
  makeInstanced(jboxBodyGeo, darkTrimMat, trimBuckets.jboxBody, false);
  makeInstanced(jboxLidGeo, darkMetalMat, trimBuckets.jboxLid, false);
  makeInstanced(cableBoxBodyGeo, darkMetalMat, trimBuckets.cableBoxBody, false);
  const cableBoxLidGeo = new THREE.BoxGeometry(0.16, 0.175, 0.018);
  makeInstanced(cableBoxLidGeo, darkTrimMat, trimBuckets.cableBoxLid, false);
  makeInstanced(jboxBoltGeo, brassMat, trimBuckets.jboxBolt, false);
  makeInstanced(jboxGlandGeo, brassMat, trimBuckets.jboxGland, false);
  makeInstanced(rubbleGeo, brokenConcreteMat, breakRubbleMatrices, false);

  // Полые интерактивные шкафы с распашными створками (статичный корпус слит в 2–3 draw calls вместо ~18)
  const lockerInnerMat = new THREE.MeshStandardMaterial({ color: 0x1e201f, roughness: 0.94, metalness: 0.35, envMapIntensity: 0.08 });
  const addWallLocker = (c, r, wallDir, id, lootType = null) => {
    const wx = c * TILE;
    const wz = r * TILE;
    const g = new THREE.Group();
    const lw = 0.88;
    const lh = 1.96;
    const ld = 0.34;
    const t = 0.022;

    // 1. Полый корпус (боковые стенки, задник, верх, низ, 2 внутренние полки)
    const metalParts = [
      placeGeo(makeWorldBoxGeo(t, lh, ld, 1.2), -lw * 0.5 + t * 0.5, lh * 0.5, 0),
      placeGeo(makeWorldBoxGeo(t, lh, ld, 1.2), lw * 0.5 - t * 0.5, lh * 0.5, 0),
      placeGeo(makeWorldBoxGeo(lw, t, ld, 1.2), 0, lh - t * 0.5, 0),
      placeGeo(makeWorldBoxGeo(lw, t, ld, 1.2), 0, 0.1 + t * 0.5, 0),
    ];
    const bodyMesh = new THREE.Mesh(mergeGeoList(metalParts), metalMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    g.add(bodyMesh);

    const innerParts = [
      placeGeo(new THREE.BoxGeometry(lw - t * 2, lh - 0.12, t), 0, lh * 0.5 + 0.05, -ld * 0.5 + t * 0.5),
      placeGeo(new THREE.BoxGeometry(lw - t * 2, t, ld - t * 2), 0, 1.02, -t * 0.4),
      placeGeo(new THREE.BoxGeometry(lw - t * 2, t, ld - t * 2), 0, 0.46, -t * 0.4),
      placeGeo(new THREE.BoxGeometry(lw - t * 2, 0.018, 0.018), 0, 1.68, -0.02),
    ];
    const innerMesh = new THREE.Mesh(mergeGeoList(innerParts), lockerInnerMat);
    innerMesh.receiveShadow = true;
    g.add(innerMesh);

    const trimParts = [
      placeGeo(makeWorldBoxGeo(lw + 0.02, 0.1, ld + 0.02, 1.0), 0, 0.05, 0),
      placeGeo(makeWorldBoxGeo(lw + 0.03, 0.04, ld + 0.03, 1.0), 0, lh + 0.015, 0),
    ];
    g.add(new THREE.Mesh(mergeGeoList(trimParts), darkTrimMat));

    // 2. Две шарнирные двери (слиты по материалам: ~3 draw calls на дверь вместо ~9)
    const doorW = lw * 0.5 - t - 0.004;
    const doorH = lh - 0.14;
    const buildDoor = (isLeft) => {
      const sgn = isLeft ? 1 : -1; // смещение от петли внутрь к центру
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -lw * 0.5 + t : lw * 0.5 - t, 0.1 + t + doorH * 0.5, ld * 0.5 - 0.008);
      const dMid = sgn * doorW * 0.5;
      const dMetal = [
        placeGeo(makeWorldBoxGeo(doorW, doorH, 0.018, 1.1), dMid, 0, 0.009),
        placeGeo(new THREE.BoxGeometry(doorW - 0.03, 0.024, 0.014), dMid, doorH * 0.5 - 0.02, 0.002),
        placeGeo(new THREE.BoxGeometry(doorW - 0.03, 0.024, 0.014), dMid, -doorH * 0.5 + 0.02, 0.002),
      ];
      const dm = new THREE.Mesh(mergeGeoList(dMetal), metalMat);
      dm.castShadow = true;
      dm.receiveShadow = true;
      pivot.add(dm);

      const dDark = [
        placeGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.068, 7), 0, -0.58, 0.016),
        placeGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.068, 7), 0, 0.0, 0.016),
        placeGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.068, 7), 0, 0.58, 0.016),
        placeGeo(new THREE.BoxGeometry(0.022, 0.14, 0.032), sgn * (doorW - 0.048), 0.02, 0.026),
      ];
      pivot.add(new THREE.Mesh(mergeGeoList(dDark), darkTrimMat));

      const dVents = [
        placeGeo(new THREE.PlaneGeometry(0.26, 0.13), dMid, doorH * 0.5 - 0.16, 0.020),
        placeGeo(new THREE.PlaneGeometry(0.26, 0.10), dMid, -doorH * 0.5 + 0.16, 0.020),
      ];
      pivot.add(new THREE.Mesh(mergeGeoList(dVents), ventGrilleMat));

      const tag = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.046, 0.008), brassMat);
      tag.position.set(dMid, doorH * 0.5 - 0.36, 0.020);
      pivot.add(tag);
      return pivot;
    };

    const doorL = buildDoor(true);
    const doorR = buildDoor(false);
    g.add(doorL);
    g.add(doorR);

    const off = TILE * 0.5 - ld * 0.5 - 0.01;
    let ox = 0;
    let oz = 0;
    let rotY = 0;
    let hw = lw * 0.5;
    let hd = ld * 0.5;
    if (wallDir === 'n') { oz = -off; rotY = 0; }
    else if (wallDir === 's') { oz = off; rotY = Math.PI; }
    else if (wallDir === 'w') { ox = -off; rotY = Math.PI * 0.5; hw = ld * 0.5; hd = lw * 0.5; }
    else { ox = off; rotY = -Math.PI * 0.5; hw = ld * 0.5; hd = lw * 0.5; }
    g.position.set(wx + ox, 0, wz + oz);
    g.rotation.y = rotY;
    levelGroup.add(g);
    addContactShadow(wx + ox, wz + oz, hw * 2.85, hd * 2.85);
    colliders.push({ minX: wx + ox - hw, maxX: wx + ox + hw, minZ: wz + oz - hd, maxZ: wz + oz + hd });

    const fwd = new THREE.Vector3(Math.sin(rotY), 0, Math.cos(rotY));
    const lockerObj = {
      type: 'locker',
      id,
      doorL,
      doorR,
      open: false,
      openProgress: 0,
      hitPos: new THREE.Vector3(wx + ox + fwd.x * 0.16, 1.15, wz + oz + fwd.z * 0.16),
      insidePos: new THREE.Vector3(wx + ox + fwd.x * 0.04, 1.52, wz + oz + fwd.z * 0.04),
      exitPos: new THREE.Vector3(wx + ox + fwd.x * 0.85, 1.66, wz + oz + fwd.z * 0.85),
      outYaw: Math.atan2(-fwd.x, -fwd.z),
      radius: 0.9,
      lootLabel: lootType === 'battery' ? 'батарейка' : lootType === 'stone' ? 'камень' : null,
    };
    lockers.push(lockerObj);
    interactables.push(lockerObj);
    // Когда шкаф открыт, наводясь внутрь можно залезть и переждать «Эхо»
    interactables.push({
      type: 'locker_hide',
      label: 'Спрятаться в шкафу',
      locker: lockerObj,
      hitPos: new THREE.Vector3(wx + ox + fwd.x * 0.02, 1.48, wz + oz + fwd.z * 0.02),
      radius: 0.95,
      requiresOpenLocker: lockerObj,
    });

    // Реальный лут на средней полке внутри шкафа (доступен только когда шкаф открыт)
    if (lootType === 'battery') {
      const bat = createDetailedBattery(propMats);
      bat.group.rotation.order = 'YXZ';
      bat.group.rotation.z = Math.PI * 0.5;
      bat.group.rotation.y = 0.25;
      bat.group.position.set(-0.08, 1.076, 0.02);
      g.add(bat.group);
      const wp = new THREE.Vector3();
      g.updateMatrixWorld(true);
      bat.group.getWorldPosition(wp);
      interactables.push({
        type: 'battery',
        id: `${id}_bat`,
        label: 'Взять батарейку',
        group: bat.group,
        hitPos: wp,
        radius: 0.85,
        collected: false,
        requiresOpenLocker: lockerObj,
      });
    } else if (lootType === 'stone') {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.068, 0), wallMat);
      stone.position.set(0.09, 1.088, 0.02);
      g.add(stone);
      const wp = new THREE.Vector3();
      g.updateMatrixWorld(true);
      stone.getWorldPosition(wp);
      interactables.push({
        type: 'debris',
        id: `${id}_stn`,
        label: 'Подобрать камень',
        group: stone,
        hitPos: wp,
        radius: 0.85,
        collected: false,
        requiresOpenLocker: lockerObj,
      });
    }
  };

  const lockerSpots = stage === 1
    ? [
      [3, 1, 'n', 'lk1', 'battery'],
      [7, 1, 'n', 'lk2', null],
      [5, 9, 's', 'lk3', 'stone'],
      [9, 7, 's', 'lk4', null],
      [11, 3, 'e', 'lk5', 'battery'],
      [1, 7, 'w', 'lk6', 'stone'],
    ]
    : [
      [2, 1, 'n', 'lk7', 'battery'],
      [10, 1, 'n', 'lk8', null],
      [1, 9, 's', 'lk9', 'stone'],
      [5, 9, 's', 'lk10', null],
      [11, 5, 'e', 'lk11', 'battery'],
      [1, 5, 'w', 'lk12', null],
    ];
  for (const [lc, lr, dir, id, loot] of lockerSpots) {
    if (!isWalkable(lc, lr)) continue;
    const solid = dir === 'n' ? !isWalkable(lc, lr - 1)
      : dir === 's' ? !isWalkable(lc, lr + 1)
        : dir === 'w' ? !isWalkable(lc - 1, lr)
          : !isWalkable(lc + 1, lr);
    if (solid) addWallLocker(lc, lr, dir, id, loot);
  }

  // Лужи на полу
  const puddleCoords = [
    [2, 1, 1.05],
    [5, 2, 1.15],
    ...(stage === 1 ? [] : [[9, 2, 0.95]]),
    [3, 5, 1.1],
    [6, 5, 1.35],
    [9, 5, 1.0],
    [2, 7, 1.2],
    [7, 8, 1.05],
    [10, 9, 1.15],
  ];
  const puddleGeo = new THREE.PlaneGeometry(2.2, 2.2);
  const drips = [];
  const dropGeo = new THREE.SphereGeometry(0.011, 6, 5);
  const dropMat = new THREE.MeshStandardMaterial({ color: 0x8ea0a6, roughness: 0.08, metalness: 0.35, envMapIntensity: 0.9 });
  const rippleGeo = new THREE.PlaneGeometry(0.46, 0.46);
  const rippleTex = createWaterRippleTexture();
  const rippleMatBase = new THREE.MeshStandardMaterial({
    map: rippleTex,
    transparent: true,
    opacity: 0.0,
    roughness: 0.12,
    metalness: 0.25,
    envMapIntensity: 0.7,
    depthWrite: false,
    fog: true,
  });
  officeDisposableMats.push(dropMat, rippleMatBase);

  puddleCoords.forEach(([c, r, s], i) => {
    const hash = ((c * 37 + r * 73 + stage * 19 + i * 11) % 100) / 100;
    const mat = puddleMats[(i + (stage - 1) * 3) % puddleMats.length];
    const p = new THREE.Mesh(puddleGeo, mat);
    p.rotation.x = -Math.PI * 0.5;
    p.position.set(
      c * TILE + (hash - 0.5) * 0.72,
      0.012,
      r * TILE + ((((c * 17 + r * 43 + i * 29) % 100) / 100) - 0.5) * 0.72
    );
    const sx = s * (0.86 + hash * 0.34);
    const sy = s * (0.72 + ((hash * 1.7) % 1) * 0.42);
    p.scale.set(sx, sy, 1);
    p.rotation.z = hash * Math.PI * 2;
    levelGroup.add(p);
    puddles.push({ x: p.position.x, z: p.position.z, radius: 0.82 * ((sx + sy) * 0.5) });

    // Капающая с потолка вода в 4 лужи (падающая капля + расходящееся кольцо + звук)
    if (i % 2 === 0 && drips.length < 4) {
      const dx = p.position.x + (hash - 0.5) * 0.35;
      const dz = p.position.z + (((hash * 2.3) % 1) - 0.5) * 0.35;
      const drop = new THREE.Mesh(dropGeo, dropMat);
      drop.position.set(dx, WALL_H - 0.15, dz);
      drop.visible = false;
      const rMat = rippleMatBase.clone();
      const rMat2 = rippleMatBase.clone();
      officeDisposableMats.push(rMat, rMat2);
      const ripple = new THREE.Mesh(rippleGeo, rMat);
      ripple.rotation.x = -Math.PI * 0.5;
      ripple.rotation.z = hash * Math.PI * 2;
      ripple.position.set(dx, 0.016, dz);
      ripple.visible = false;
      const ripple2 = new THREE.Mesh(rippleGeo, rMat2);
      ripple2.rotation.x = -Math.PI * 0.5;
      ripple2.rotation.z = hash * Math.PI * 2 + 1.1;
      ripple2.position.set(dx, 0.017, dz);
      ripple2.visible = false;
      levelGroup.add(drop, ripple, ripple2);
      drips.push({
        drop,
        ripple,
        ripple2,
        rMat,
        rMat2,
        pos: new THREE.Vector3(dx, 0.05, dz),
        timer: 1.0 + i * 0.9,
        period: 2.8 + hash * 2.8,
        y: WALL_H - 0.15,
        vy: 0,
        falling: false,
        rippleAge: 99,
      });
    }
  });

  const addCeilingLamp = (c, r, colorHex, intensity, distance, flicker = false) => {
    const wx = c * TILE;
    const wz = r * TILE;
    const lampRoot = new THREE.Group();
    lampRoot.position.set(wx, WALL_H, wz);

    // Потолочная распредкоробка и два металлических подвеса
    const baseBox = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.2), darkMetalMat);
    baseBox.position.y = -0.03;
    lampRoot.add(baseBox);

    // Подвесной светильник в отдельной группе — может слегка покачиваться, не сдвигая пятно света на полу
    const fixtureGroup = new THREE.Group();
    lampRoot.add(fixtureGroup);

    for (const sx of [-0.46, 0.46]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), darkMetalMat);
      rod.position.set(sx, -0.12, 0);
      fixtureGroup.add(rod);
    }

    // Стальной эмалированный корпус-отражатель с текстурой потёртой эмали, копоти и прорезей
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.045, 0.3), lampHousingMat);
    topCap.position.y = -0.22;
    fixtureGroup.add(topCap);

    for (const sz of [-0.155, 0.155]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.09, 0.018), lampHousingMat);
      skirt.position.set(0, -0.26, sz);
      skirt.rotation.x = sz < 0 ? 0.32 : -0.32;
      fixtureGroup.add(skirt);
    }

    // Торцевые патроны
    for (const sx of [-0.62, 0.62]) {
      const endPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.28), darkMetalMat);
      endPlate.position.set(sx, -0.265, 0);
      fixtureGroup.add(endPlate);
    }

    // Две люминесцентные трубки на кастомном GLSL-шейдере (выгоревшие электроды, пыль, разряд!)
    const bulbMat = createLampTubeShaderMaterial(colorHex);
    for (const sz of [-0.068, 0.068]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.18, 12), bulbMat);
      tube.rotation.z = Math.PI * 0.5;
      tube.position.set(0, -0.275, sz);
      fixtureGroup.add(tube);
    }

    // Защитная проволочная клетка/решётка вокруг ламп
    for (let i = -2; i <= 2; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.31), darkMetalMat);
      bar.position.set(i * 0.26, -0.322, 0);
      fixtureGroup.add(bar);
    }
    for (const sz of [-0.11, 0.11]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.01, 0.01), darkMetalMat);
      rail.position.set(0, -0.322, sz);
      fixtureGroup.add(rail);
    }

    // Подводящий кабель к потолку
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.22, 6), rubberMat);
    wire.position.set(-0.18, -0.11, 0.05);
    fixtureGroup.add(wire);

    // Мягкий ореол свечения (приглушённый, чтобы не забеливал стены)
    const haloMat = new THREE.SpriteMaterial({
      map: lightHaloTex,
      color: colorHex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.position.set(0, -0.32, 0);
    halo.scale.set(2.0, 0.88, 1);
    lampRoot.add(halo);

    // Мягкий объёмный конус света с Fresnel-затуханием по краям (без резкой бумажной трапеции!)
    const coneMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uOpacity: { value: 0.068 },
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
          float topFade = smoothstep(1.0, 0.88, vUv.y);
          float botFade = pow(max(0.0, vUv.y), 1.75);
          float fresnel = pow(max(0.0, abs(dot(vNormalV, vViewDir))), 2.8);
          gl_FragColor = vec4(uColor, topFade * botFade * fresnel * uOpacity);
        }
      `,
    });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 1.75, 2.85, 24, 1, true), coneMat);
    cone.position.set(0, -1.70, 0);
    lampRoot.add(cone);
    officeDisposableMats.push(coneMat);

    // Мягкий отблеск на полу под каждой лампой (работает даже для дальних ламп вне пула из 3 PointLight!)
    const poolFloorMat = new THREE.MeshBasicMaterial({
      map: lightHaloTex,
      color: colorHex,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const poolFloor = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), poolFloorMat);
    poolFloor.rotation.x = -Math.PI * 0.5;
    poolFloor.position.set(0, -WALL_H + 0.017, 0);
    lampRoot.add(poolFloor);
    officeDisposableMats.push(poolFloorMat);

    levelGroup.add(lampRoot);

    const light = {
      color: new THREE.Color(colorHex),
      intensity,
      distance,
    };

    lamps.push({
      pos: new THREE.Vector3(wx, WALL_H - 0.52, wz),
      light,
      fixtureGroup,
      sway: flicker && ((c + r) % 3 === 1),
      bulbMat,
      haloMat,
      coneMat,
      poolFloorMat,
      baseColor: new THREE.Color(colorHex),
      offColor: new THREE.Color(0x161614),
      flicker,
      phase: Math.random() * 100,
      baseIntensity: intensity,
      isOn: true,
    });
  };

  if (stage === 1) {
    // Разнообразная кинематографичная палитра: аварийный красный, холодный люминесцентный и тёплый янтарный у перекрёстков
    addCeilingLamp(1, 1, 0xa83226, 3.6, 10, false);
    addCeilingLamp(6, 1, 0xa4b8ad, 3.8, 11, true);
    addCeilingLamp(11, 1, 0xc4a474, 3.5, 10, true);
    addCeilingLamp(2, 5, 0x90a8a0, 3.4, 10, true);
    addCeilingLamp(6, 5, 0xb8a27c, 4.1, 11, true);
    addCeilingLamp(10, 5, 0x8ea4a2, 3.2, 9.5, false);
    addCeilingLamp(1, 9, 0x9ea898, 3.3, 9.5, true);
    addCeilingLamp(6, 9, 0x96aca6, 3.6, 10.5, false);
    addCeilingLamp(11, 9, 0xb23426, 4.0, 10.5, false);
  } else {
    // Лампы 2-го этажа: холоднее, контрастнее, центральная колонна на (6,5) не перекрывается
    addCeilingLamp(1, 1, 0x8ca8ae, 3.6, 10.5, true);
    addCeilingLamp(6, 1, 0xa0bcc8, 4.2, 11.5, false);
    addCeilingLamp(11, 1, 0x8ca8ae, 3.6, 10.5, true);
    addCeilingLamp(5, 5, 0xa4b6b2, 3.8, 11, true);
    addCeilingLamp(7, 5, 0xb4a482, 3.7, 11, false);
    addCeilingLamp(1, 5, 0x869ea6, 3.4, 9.5, true);
    addCeilingLamp(11, 5, 0x869ea6, 3.4, 9.5, false);
    addCeilingLamp(1, 9, 0x96a8aa, 3.5, 10, true);
    addCeilingLamp(11, 9, 0xac3426, 3.9, 10.5, false);
  }

  const addBoxProp = (wx, wz, w, h, d, mat, withCollider = true) => {
    const mesh = new THREE.Mesh(makeWorldBoxGeo(w, h, d, 1.4), mat);
    mesh.position.set(wx, h * 0.5, wz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    levelGroup.add(mesh);
    if (withCollider) {
      colliders.push({
        minX: wx - w * 0.5,
        maxX: wx + w * 0.5,
        minZ: wz - d * 0.5,
        maxZ: wz + d * 0.5,
      });
    }
    return mesh;
  };

  const addBarrel = (wx, wz, variant = 'olive') => {
    const barrelGroup = new THREE.Group();
    barrelGroup.position.set(wx, 0.47, wz);

    const bodyMat = variant === 'red' ? barrelRedMat : barrelOliveMat;

    // 36-гранный гладкий цилиндр (ноль рубленых углов!)
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.305, 0.92, 36), bodyMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    barrelGroup.add(mesh);

    // Верхний и нижний вальцованные бортики
    for (const sy of [-1, 1]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.302, 0.016, 12, 36), darkMetalMat);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.y = sy * 0.456;
      barrelGroup.add(rim);
    }

    // Два выштампованных обруча жёсткости
    for (const hy of [-0.16, 0.16]) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.307, 0.015, 10, 36), bodyMat);
      rib.rotation.x = Math.PI * 0.5;
      rib.position.y = hy;
      barrelGroup.add(rib);
    }

    // Утопленная верхняя крышка с ободком
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.288, 0.288, 0.012, 36), darkMetalMat);
    lid.position.y = 0.448;
    barrelGroup.add(lid);

    // Две заливные пробки (2" и 3/4") с резьбовыми кольцами и шестигранниками
    for (const [bx, bz, br] of [[0.14, 0.08, 0.036], [-0.15, -0.07, 0.02]]) {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(br * 1.25, br * 1.35, 0.02, 16), metalMat);
      collar.position.set(bx, 0.458, bz);
      barrelGroup.add(collar);
      const plug = new THREE.Mesh(new THREE.CylinderGeometry(br, br, 0.022, 6), brassMat);
      plug.position.set(bx, 0.468, bz);
      barrelGroup.add(plug);
    }

    levelGroup.add(barrelGroup);
    const shadow = addContactShadow(wx, wz, 0.96, 0.96);

    physicsSpecs.push({
      kind: 'barrel',
      mesh: barrelGroup,
      shadow,
      radius: 0.318,
      height: 0.94,
      material: 'metal',
      mass: 16,
    });
  };

  // Проработанный деревянный ящик с внешней рамой из реек, укосинами и металлическими уголками (3 разных варианта!)
  const addCrate = (wx, wz, baseY, w, h, d, rotY = 0, withCollider = true, variant = 0) => {
    const g = new THREE.Group();
    g.position.set(wx, baseY + h * 0.5, wz);
    g.rotation.y = rotY;
    const mat = woodMats[variant % woodMats.length];
    const railMat = woodMats[(variant + 1) % woodMats.length];

    const inner = new THREE.Mesh(new THREE.BoxGeometry(w - 0.05, h - 0.05, d - 0.05), mat);
    inner.castShadow = true;
    inner.receiveShadow = true;
    g.add(inner);

    const railT = 0.048;
    const railW = 0.068;

    // 4 вертикальных угловых бруска (без лишнего castShadow — тень кидает основной короб)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(railW, h, railW), railMat);
        post.position.set(sx * (w * 0.5 - railW * 0.45), 0, sz * (d * 0.5 - railW * 0.45));
        g.add(post);

        // Металлические уголки сверху и снизу
        for (const sy of [-1, 1]) {
          const corner = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.082), darkTrimMat);
          corner.position.set(sx * (w * 0.5 - 0.036), sy * (h * 0.5 - 0.036), sz * (d * 0.5 - 0.036));
          g.add(corner);
        }
      }
    }

    // Верхние и нижние горизонтальные планки по периметру
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const barX = new THREE.Mesh(new THREE.BoxGeometry(w, railW, railT), railMat);
        barX.position.set(0, sy * (h * 0.5 - railW * 0.45), sz * (d * 0.5 - railT * 0.45));
        g.add(barX);
      }
      for (const sx of [-1, 1]) {
        const barZ = new THREE.Mesh(new THREE.BoxGeometry(railT, railW, d), railMat);
        barZ.position.set(sx * (w * 0.5 - railT * 0.45), sy * (h * 0.5 - railW * 0.45), 0);
        g.add(barZ);
      }
    }

    // Диагональные укосины на передней и задней стенках (направление чередуется по варианту)
    const diagLen = Math.hypot(w - railW * 1.4, h - railW * 1.4);
    const diagAng = Math.atan2(h - railW * 1.4, w - railW * 1.4);
    const flip = variant % 2 === 0 ? 1 : -1;
    for (const sz of [-1, 1]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.056, 0.026), railMat);
      brace.position.set(0, 0, sz * (d * 0.5 - 0.022));
      brace.rotation.z = (sz > 0 ? diagAng : -diagAng) * flip;
      g.add(brace);
    }

    levelGroup.add(g);
    const shadow = baseY === 0 ? addContactShadow(wx, wz, w * 1.72, d * 1.72) : null;
    physicsSpecs.push({
      kind: 'crate',
      mesh: g,
      shadow,
      w,
      h,
      d,
      material: 'wood',
      mass: baseY > 0 ? 7 : 28,
    });
    return g;
  };

  addCrate(3 * TILE + 1.1, 1 * TILE - 1.1, 0, 0.9, 0.9, 0.9, 0.04, true, 0);
  addCrate(3 * TILE + 1.08, 1 * TILE - 1.12, 0.9, 0.72, 0.72, 0.72, -0.14, false, 2);
  addBarrel(1 * TILE - 1.25, 2 * TILE + 0.9, 'olive');
  addBarrel(1 * TILE - 0.62, 2 * TILE + 1.22, 'red');

  addCrate(7 * TILE + 1.2, 1 * TILE - 1.1, 0, 1.0, 0.85, 0.8, -0.06, true, 1);
  if (stage !== 1) {
    // В Главе 1 тайлы (9, 1) — Офис 104, а (11, 2) — стена; ставим шкаф/бочку только в Главе 2
    addBoxProp(9 * TILE - 1.25, 1 * TILE - 0.9, 0.65, 2.2, 1.4, metalMat);
    addBarrel(11 * TILE + 1.25, 2 * TILE + 0.7, 'red');
  }

  addCrate(1 * TILE - 1.2, 7 * TILE + 1.1, 0, 0.85, 0.85, 0.85, 0.08, true, 2);
  addBarrel(3 * TILE + 1.2, 7 * TILE - 1.1, 'olive');
  addCrate(5 * TILE + 1.25, 9 * TILE + 1.1, 0, 0.85, 0.78, 1.18, 0.03, true, 1);
  addBarrel(7 * TILE + 1.15, 9 * TILE + 1.2, 'red');

  // Детализированный промышленный акустический датчик изоляции (монтажная плита, козырёк, рёбра, сетка микрофона, защитная скоба, LED в стакане, гофра)
  const addAcousticSensor = (c, r, side = 'north') => {
    const wx = c * TILE;
    const wz = r * TILE;
    const g = new THREE.Group();
    if (side === 'north') { g.position.set(wx, 2.05, wz - TILE * 0.5 + 0.008); }
    else if (side === 'south') { g.position.set(wx, 2.05, wz + TILE * 0.5 - 0.008); g.rotation.y = Math.PI; }
    else if (side === 'west') { g.position.set(wx - TILE * 0.5 + 0.008, 2.05, wz); g.rotation.y = Math.PI * 0.5; }
    else { g.position.set(wx + TILE * 0.5 - 0.008, 2.05, wz); g.rotation.y = -Math.PI * 0.5; }

    // 1. Монтажная плита и 4 угловых анкерных болта
    const backplate = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.22, 0.016), darkTrimMat);
    backplate.position.z = 0.008;
    g.add(backplate);
    const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6);
    for (const sx of [-0.125, 0.125]) {
      for (const sy of [-0.088, 0.088]) {
        const bolt = new THREE.Mesh(boltGeo, chromeMat);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx, sy, 0.02);
        g.add(bolt);
      }
    }

    // 2. Литой корпус + лицевая панель с трафаретом АС-4 и вент-прорезями
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.256, 0.184, 0.068), darkTrimMat);
    chassis.position.z = 0.05;
    g.add(chassis);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.252, 0.180), sensorFaceMat);
    face.position.z = 0.085;
    g.add(face);

    // 3. Боковые рёбра жёсткости/охлаждения и верхний защитный козырёк от капель
    for (const sx of [-0.132, 0.132]) {
      for (const fy of [-0.048, 0, 0.048]) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.056), darkTrimMat);
        fin.position.set(sx, fy, 0.05);
        g.add(fin);
      }
    }
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.272, 0.012, 0.098), darkTrimMat);
    visor.position.set(0, 0.094, 0.062);
    g.add(visor);

    // 4. Акустический капсюль: внешний воротник, резиновое кольцо, перфорированная сетка, латунное кольцо и скоба
    const micX = -0.052;
    const micY = -0.004;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.028, 20), darkTrimMat);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(micX, micY, 0.094);
    g.add(collar);

    const gasket = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.0055, 8, 22), rubberMat);
    gasket.position.set(micX, micY, 0.106);
    g.add(gasket);

    const grille = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.008, 20), micGrilleMat);
    grille.rotation.x = Math.PI * 0.5;
    grille.position.set(micX, micY, 0.106);
    g.add(grille);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.003, 6, 20), brassMat);
    innerRing.position.set(micX, micY, 0.111);
    g.add(innerRing);

    // Крестовая защитная дужка поверх сетки микрофона
    const guardH = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.005, 0.005), darkTrimMat);
    guardH.position.set(micX, micY, 0.116);
    g.add(guardH);
    const guardV = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.088, 0.005), darkTrimMat);
    guardV.position.set(micX, micY, 0.116);
    g.add(guardV);

    // 5. Утопленный индикатор статуса в металлическом ободке с мини-козырьком
    const ledX = 0.068;
    const ledY = 0.024;
    const ledBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.018, 14), darkTrimMat);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(ledX, ledY, 0.09);
    g.add(ledBezel);

    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x4f7848,
      emissive: 0x3b6334,
      emissiveIntensity: 0.9,
      roughness: 0.35,
    });
    officeDisposableMats.push(ledMat);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 8), ledMat);
    led.scale.set(1, 1, 0.65);
    led.position.set(ledX, ledY, 0.096);
    g.add(led);

    const ledHood = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.006, 0.022), darkTrimMat);
    ledHood.position.set(ledX, ledY + 0.019, 0.098);
    g.add(ledHood);

    // 6. Верхний латунный сальник и вертикальная трубка питания к потолку/кабель-каналу
    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, 0.032, 8), brassMat);
    gland.position.set(0.06, 0.112, 0.048);
    g.add(gland);
    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.52, 8), cableMat);
    conduit.position.set(0.06, 0.38, 0.048);
    g.add(conduit);
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.022, 0.036), darkTrimMat);
    clip.position.set(0.06, 0.48, 0.038);
    g.add(clip);

    levelGroup.add(g);
    sensors.push({
      pos: g.position.clone(),
      ledMat,
      cooldown: 0,
      alertTimer: 0,
    });
  };

  if (stage === 1) {
    addAcousticSensor(5, 1, 'north');
    addAcousticSensor(6, 5, 'north');
    addAcousticSensor(7, 9, 'south');
  } else {
    addAcousticSensor(5, 1, 'north');
    addAcousticSensor(6, 6, 'north');
    addAcousticSensor(7, 9, 'south');
  }

  // Лифт (Глава 1) или гермозатвор выхода (Глава 2): реальная ниша с кабиной, боковые карманы и раздвижные створки
  const wallX = 11 * TILE + TILE * 0.5;
  const elevX = wallX - 0.28; // фасад выступает на 28 см -> за створками реальная 3D-шахта/кабина, а не бетонная стена
  const elevZ = 9 * TILE;
  const elevGroup = new THREE.Group();
  const doorW = 0.85;
  const doorH = 2.62;
  const pocketW = 1.04; // перекрывает весь проём тайла 3.6 м с заходом на соседние стены (±1.89 м — ноль щелей!)
  const slideDist = 0.74; // створки разъезжаются внутрь карманов, оставляя кромку 11 см как в настоящем грузовом лифте

  // 1. Детализированная проходимая 3D-кабина лифта (одинаковая на обеих главах — бесшовный подъём!)
  let cabinBtn2Target = null;
  let cabinBtn2Mat = null;
  let elevClosedCollider = null;
  let cabStripMat = null;
  let cabGlowLight = null;
  let cabFloorIndCanvas = null;
  {
    const cabinDepth = 2.08;
    const cabinMidX = wallX + 0.9;
    const cabinHalfW = 0.92;
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x262928, roughness: 0.72, metalness: 0.56, envMapIntensity: 0.20 });
    const diamondFloorMat = createDiamondPlateMaterial();

    // Рифлёный стальной пол отдельно от обшивки стен
    const cabFloor = new THREE.Mesh(makeWorldBoxGeo(cabinDepth + 0.34, 0.04, cabinHalfW * 2 + 0.08, 1.0), diamondFloorMat);
    cabFloor.position.set(cabinMidX, 0.02, elevZ);
    cabFloor.receiveShadow = true;
    elevGroup.add(cabFloor);

    // Потолок, задняя и две боковые стенки кабины
    const cabShell = [
      placeGeo(makeWorldBoxGeo(cabinDepth + 0.34, 0.05, cabinHalfW * 2 + 0.08, 1.4), cabinMidX, doorH + 0.02, elevZ),
      placeGeo(makeWorldBoxGeo(0.06, doorH + 0.04, cabinHalfW * 2 + 0.08, 1.4), wallX + cabinDepth, doorH * 0.5, elevZ),
      placeGeo(makeWorldBoxGeo(cabinDepth + 0.34, doorH + 0.04, 0.06, 1.4), cabinMidX, doorH * 0.5, elevZ - cabinHalfW),
      placeGeo(makeWorldBoxGeo(cabinDepth + 0.34, doorH + 0.04, 0.06, 1.4), cabinMidX, doorH * 0.5, elevZ + cabinHalfW),
    ];
    elevGroup.add(new THREE.Mesh(mergeGeoList(cabShell), cabinMat));

    // Отбойники по низу, угловые уголки, рёбра жёсткости, клетка плафона, люк техобслуживания
    const ribGeos = [];
    for (let z = -0.72; z <= 0.72; z += 0.36) {
      ribGeos.push(placeGeo(new THREE.BoxGeometry(0.024, doorH - 0.1, 0.032), wallX + cabinDepth - 0.04, doorH * 0.5, elevZ + z));
    }
    for (let x = wallX + 0.32; x <= wallX + 1.85; x += 0.5) {
      ribGeos.push(placeGeo(new THREE.BoxGeometry(0.032, doorH - 0.1, 0.024), x, doorH * 0.5, elevZ - cabinHalfW + 0.04));
      ribGeos.push(placeGeo(new THREE.BoxGeometry(0.032, doorH - 0.1, 0.024), x, doorH * 0.5, elevZ + cabinHalfW - 0.04));
    }
    // Нижние защитные отбойники вдоль трёх стен
    ribGeos.push(placeGeo(new THREE.BoxGeometry(0.024, 0.24, cabinHalfW * 2), wallX + cabinDepth - 0.042, 0.16, elevZ));
    ribGeos.push(placeGeo(new THREE.BoxGeometry(cabinDepth + 0.04, 0.24, 0.024), wallX + cabinDepth * 0.5, 0.16, elevZ - cabinHalfW + 0.042));
    ribGeos.push(placeGeo(new THREE.BoxGeometry(cabinDepth + 0.04, 0.24, 0.024), wallX + cabinDepth * 0.5, 0.16, elevZ + cabinHalfW - 0.042));
    // Угловые стальные стойки
    ribGeos.push(placeGeo(new THREE.BoxGeometry(0.06, doorH, 0.06), wallX + cabinDepth - 0.05, doorH * 0.5, elevZ - cabinHalfW + 0.05));
    ribGeos.push(placeGeo(new THREE.BoxGeometry(0.06, doorH, 0.06), wallX + cabinDepth - 0.05, doorH * 0.5, elevZ + cabinHalfW - 0.05));
    // Решётчатый плафон и защитные прутки
    ribGeos.push(placeGeo(new THREE.BoxGeometry(1.24, 0.03, 0.22), wallX + 0.95, doorH - 0.015, elevZ));
    for (let x = wallX + 0.48; x <= wallX + 1.44; x += 0.19) {
      ribGeos.push(placeGeo(new THREE.BoxGeometry(0.014, 0.018, 0.21), x, doorH - 0.042, elevZ));
    }
    // Потолочный люк и рамка техобслуживания на задней стене
    ribGeos.push(placeGeo(new THREE.BoxGeometry(0.56, 0.03, 0.56), wallX + 1.56, doorH - 0.02, elevZ));
    ribGeos.push(placeGeo(new THREE.BoxGeometry(0.026, 0.56, 0.52), wallX + cabinDepth - 0.045, 1.65, elevZ));
    elevGroup.add(new THREE.Mesh(mergeGeoList(ribGeos), darkMetalMat));

    // Жалюзи вентиляции вверху боковых стен
    for (const sgn of [-1, 1]) {
      const vent = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.16), ventGrilleMat);
      vent.rotation.y = sgn < 0 ? 0 : Math.PI;
      vent.position.set(wallX + 1.35, doorH - 0.26, elevZ + sgn * (cabinHalfW - 0.036));
      elevGroup.add(vent);
    }

    // Хромированные поручни на задней и обеих боковых стенах с кронштейнами
    const railBack = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.48, 8), chromeMat);
    railBack.rotation.x = Math.PI * 0.5;
    railBack.position.set(wallX + cabinDepth - 0.12, 0.96, elevZ);
    elevGroup.add(railBack);
    const railRight = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.56, 8), chromeMat);
    railRight.rotation.z = Math.PI * 0.5;
    railRight.position.set(wallX + 1.0, 0.96, elevZ + cabinHalfW - 0.105);
    elevGroup.add(railRight);

    // Светящийся плафон и тёплая/холодная подсветка внутри кабины
    cabStripMat = new THREE.MeshStandardMaterial({
      color: stage === 1 ? 0x9fa892 : 0x8ea0aa,
      emissive: stage === 1 ? 0x8d967f : 0x7a8e98,
      emissiveIntensity: 0.95,
      roughness: 0.4,
    });
    officeDisposableMats.push(cabStripMat);
    const cabStrip = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.016, 0.14), cabStripMat);
    cabStrip.position.set(wallX + 0.95, doorH - 0.032, elevZ);
    elevGroup.add(cabStrip);
    // Виртуальный источник света внутри кабины (использует общий пул из 3 PointLight — 0 лишнего прохода по экрану!)
    cabGlowLight = {
      color: new THREE.Color(stage === 1 ? 0xb4b89c : 0x9cb4c2),
      intensity: 1.9,
      distance: 4.4,
      pos: new THREE.Vector3(wallX + 0.95, doorH - 0.22, elevZ),
    };

    // Внутренний пульт этажей на левой (северной) стене
    const cpX = wallX + 0.56;
    const cpY = 1.24;
    const cpZ = elevZ - cabinHalfW + 0.055;
    const cpBody = new THREE.Mesh(makeWorldBoxGeo(0.22, 0.44, 0.06, 0.6), darkTrimMat);
    cpBody.position.set(cpX, cpY, cpZ);
    elevGroup.add(cpBody);
    const cpFace = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.40), createCabinPanelMaterial());
    cpFace.position.set(cpX, cpY, cpZ + 0.032);
    elevGroup.add(cpFace);

    // На правой стене — короб аварийной связи
    const emBox = new THREE.Mesh(makeWorldBoxGeo(0.18, 0.28, 0.055, 0.6), darkTrimMat);
    emBox.position.set(wallX + 0.62, 1.32, elevZ + cabinHalfW - 0.055);
    elevGroup.add(emBox);
    const emFace = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.25), createEmergencyPhoneMaterial());
    emFace.rotation.y = Math.PI;
    emFace.position.set(wallX + 0.62, 1.32, elevZ + cabinHalfW - 0.084);
    elevGroup.add(emFace);

    // Внутреннее табло этажа над входом (меняется с 1 на 2 во время подъёма)
    cabFloorIndCanvas = document.createElement('canvas');
    cabFloorIndCanvas.width = 128;
    cabFloorIndCanvas.height = 64;
    const fctx = cabFloorIndCanvas.getContext('2d');
    fctx.fillStyle = '#141614';
    fctx.fillRect(0, 0, 128, 64);
    fctx.fillStyle = '#b49456';
    fctx.font = 'bold 34px "Courier New", monospace';
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.fillText(stage === 1 ? '1' : '2', 64, 34);
    const cabIndTex = new THREE.CanvasTexture(cabFloorIndCanvas);
    cabIndTex.colorSpace = THREE.SRGBColorSpace;
    const cabIndBox = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.28), darkMetalMat);
    cabIndBox.position.set(elevX + 0.1, doorH - 0.18, elevZ);
    elevGroup.add(cabIndBox);
    const cabIndFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.11),
      new THREE.MeshBasicMaterial({ map: cabIndTex })
    );
    cabIndFace.rotation.y = Math.PI * 0.5;
    cabIndFace.position.set(elevX + 0.128, doorH - 0.18, elevZ);
    elevGroup.add(cabIndFace);

    // Кнопка 2-го этажа, кнопка 1 и СТОП
    cabinBtn2Mat = new THREE.MeshStandardMaterial({
      color: 0x3b3832,
      emissive: stage === 1 ? 0x6b2822 : 0x6f8a68,
      emissiveIntensity: stage === 1 ? 0.45 : 0.85,
      roughness: 0.4,
      metalness: 0.4,
    });
    const btn2Ring = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.018, 14), brassMat);
    btn2Ring.rotation.x = Math.PI * 0.5;
    btn2Ring.position.set(cpX + 0.025, cpY + 0.065, cpZ + 0.036);
    elevGroup.add(btn2Ring);
    const btn2Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.026, 14), cabinBtn2Mat);
    btn2Cap.rotation.x = Math.PI * 0.5;
    btn2Cap.position.set(cpX + 0.025, cpY + 0.065, cpZ + 0.044);
    elevGroup.add(btn2Cap);

    const btn1Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.022, 14), darkMetalMat);
    btn1Cap.rotation.x = Math.PI * 0.5;
    btn1Cap.position.set(cpX + 0.025, cpY - 0.025, cpZ + 0.04);
    elevGroup.add(btn1Cap);

    const stopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.026, 14), new THREE.MeshStandardMaterial({ color: 0x7c2a24, roughness: 0.5 }));
    stopCap.rotation.x = Math.PI * 0.5;
    stopCap.position.set(cpX, cpY - 0.115, cpZ + 0.042);
    elevGroup.add(stopCap);

    // Герметичные коллайдеры вокруг всей кабины и обоих боковых флангов тайла (12, 9) — за карту не выйти!
    const backBox = { minX: wallX + cabinDepth - 0.06, maxX: wallX + 3.65, minZ: elevZ - 1.95, maxZ: elevZ + 1.95 };
    const northBox = { minX: elevX - 0.14, maxX: wallX + 3.65, minZ: elevZ - 1.95, maxZ: elevZ - cabinHalfW + 0.06 };
    const southBox = { minX: elevX - 0.14, maxX: wallX + 3.65, minZ: elevZ + cabinHalfW - 0.06, maxZ: elevZ + 1.95 };
    elevClosedCollider = { minX: elevX - 0.06, maxX: elevX + 0.14, minZ: elevZ - 0.96, maxZ: elevZ + 0.96, disabled: false };
    colliders.push(backBox, northBox, southBox, elevClosedCollider);
    wallBoxes.push(backBox, northBox, southBox);

    if (stage === 1) {
      cabinBtn2Target = {
        type: 'elevator_btn2',
        label: 'Этаж 2',
        hitPos: new THREE.Vector3(cpX + 0.025, cpY + 0.065, cpZ + 0.055),
        radius: 1.25,
        requiresOpenElevator: true,
      };
      interactables.push(cabinBtn2Target);
    }
  }

  // 2. Две раздвижные створки с честной разбивкой UV (u: 0..0.5 и 0.5..1.0 на -X грани)
  const makeLeafGeo = (isLeft) => {
    const g = new THREE.BoxGeometry(0.06, doorH, doorW);
    const uv = g.attributes.uv;
    const norm = g.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      if (norm.getX(i) < -0.5) {
        const u = uv.getX(i);
        uv.setX(i, isLeft ? u * 0.5 : 0.5 + u * 0.5);
      }
    }
    uv.needsUpdate = true;
    return g;
  };
  const buildLeaf = (isLeft) => {
    const baseZ = elevZ + (isLeft ? -doorW * 0.5 : doorW * 0.5);
    const leaf = new THREE.Mesh(makeLeafGeo(isLeft), elevatorMat);
    leaf.position.set(elevX + 0.04, doorH * 0.5, baseZ);
    const wz = isLeft ? 0.068 : -0.068; // смещение окна относительно центра створки
    const parts = [
      // Резиновый уплотнительный бампер на стыке створок
      placeGeo(new THREE.BoxGeometry(0.034, doorH - 0.02, 0.042), -0.034, 0, isLeft ? doorW * 0.5 - 0.02 : -doorW * 0.5 + 0.02),
      // Нижний отбойник
      placeGeo(new THREE.BoxGeometry(0.024, 0.22, doorW - 0.04), -0.033, -doorH * 0.5 + 0.11, 0),
      // Объёмная рамка смотрового окна
      placeGeo(new THREE.BoxGeometry(0.028, 0.04, 0.44), -0.035, 0.655, wz),
      placeGeo(new THREE.BoxGeometry(0.028, 0.04, 0.44), -0.035, -0.015, wz),
      placeGeo(new THREE.BoxGeometry(0.028, 0.67, 0.04), -0.035, 0.32, wz - 0.205),
      placeGeo(new THREE.BoxGeometry(0.028, 0.67, 0.04), -0.035, 0.32, wz + 0.205),
    ];
    leaf.add(new THREE.Mesh(mergeGeoList(parts), darkTrimMat));
    levelGroup.add(leaf);
    return { mesh: leaf, baseZ };
  };
  const leafL = buildLeaf(true);
  const leafR = buildLeaf(false);

  // 3. Боковые стальные карманы, закрывающие створки при открытии, + глухой верхний короб до потолка
  const frameParts = [];
  const elevBoltParts = [];
  for (const sgn of [-1, 1]) {
    const pCenterZ = elevZ + sgn * (doorW + pocketW * 0.5);
    // Передняя бронепанель кармана (прячет открытую створку!)
    frameParts.push(placeGeo(makeWorldBoxGeo(0.08, doorH, pocketW, 1.4), elevX - 0.04, doorH * 0.5, pCenterZ));
    // Боковая стенка кармана перекрывает угол до соседней стены
    frameParts.push(makeWorldBoxGeo(0.54, doorH, 0.08, 1.4));
    placeGeo(frameParts[frameParts.length - 1], elevX + 0.23, doorH * 0.5, elevZ + sgn * (doorW + pocketW - 0.04));
    // Внутренний стальной откос проёма
    frameParts.push(placeGeo(new THREE.BoxGeometry(0.06, doorH + 0.04, 0.08), elevX - 0.06, doorH * 0.5, elevZ + sgn * (doorW + 0.02)));
    for (const by of [0.32, 0.92, 1.52, 2.12, 2.52]) {
      elevBoltParts.push(placeGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.024, 6), elevX - 0.095, by, elevZ + sgn * (doorW + 0.02), 0, 0, Math.PI * 0.5));
      elevBoltParts.push(placeGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.024, 6), elevX - 0.09, by, elevZ + sgn * (doorW + 0.64), 0, 0, Math.PI * 0.5));
    }
  }
  // Верхний короб привода от верха проёма прямо до потолка (никакой щели и торчащей полосы!)
  const headerH = WALL_H - doorH;
  const totalW = (doorW + pocketW) * 2;
  frameParts.push(placeGeo(makeWorldBoxGeo(0.56, headerH + 0.02, totalW + 0.08, 1.8), elevX + 0.20, doorH + headerH * 0.5, elevZ));
  elevGroup.add(new THREE.Mesh(mergeGeoList(frameParts), darkTrimMat));

  const elevSill = new THREE.Mesh(makeWorldBoxGeo(0.38, 0.036, 1.92, 1.4), darkMetalMat);
  elevSill.position.set(elevX + 0.06, 0.018, elevZ);
  elevGroup.add(elevSill);

  // 4. Пульт вызова смонтирован прямо на левом стальном кармане
  const callPanelMat = createCallPanelMaterial();
  const cX = elevX - 0.12;
  const cY = 1.28;
  const cZ = elevZ - (doorW + 0.34);
  const callBodyParts = [
    placeGeo(makeWorldBoxGeo(0.088, 0.34, 0.19, 0.6), cX, cY, cZ),
    placeGeo(new THREE.BoxGeometry(0.024, 0.37, 0.22), cX + 0.034, cY, cZ),
    placeGeo(new THREE.CylinderGeometry(0.038, 0.042, 0.034, 14), cX - 0.052, cY - 0.015, cZ, 0, 0, Math.PI * 0.5),
    placeGeo(new THREE.CylinderGeometry(0.016, 0.019, 0.02, 12), cX - 0.05, cY + 0.072, cZ, 0, 0, Math.PI * 0.5),
    placeGeo(new THREE.CylinderGeometry(0.012, 0.012, 1.26, 6), cX, 2.08, cZ),
    placeGeo(new THREE.BoxGeometry(0.04, 0.028, 0.048), cX + 0.02, 2.02, cZ),
  ];
  elevGroup.add(new THREE.Mesh(mergeGeoList(callBodyParts), darkTrimMat));

  const callFace = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.32), callPanelMat);
  callFace.rotation.y = -Math.PI * 0.5;
  callFace.position.set(cX - 0.046, cY, cZ);
  elevGroup.add(callFace);

  const callBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.026, 16), chromeMat);
  callBtn.rotation.z = Math.PI * 0.5;
  callBtn.position.set(cX - 0.062, cY - 0.015, cZ);
  elevGroup.add(callBtn);

  for (const [dy, dz] of [[-0.145, -0.072], [-0.145, 0.072], [0.145, -0.072], [0.145, 0.072]]) {
    elevBoltParts.push(placeGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.014, 6), cX - 0.05, cY + dy, cZ + dz, 0, 0, Math.PI * 0.5));
  }
  elevBoltParts.push(placeGeo(new THREE.CylinderGeometry(0.018, 0.022, 0.04, 8), cX, cY + 0.185, cZ));
  elevBoltParts.push(placeGeo(new THREE.CylinderGeometry(0.018, 0.022, 0.04, 8), cX, cY - 0.185, cZ));
  elevGroup.add(new THREE.Mesh(mergeGeoList(elevBoltParts), brassMat));

  // 5. Утопленный индикатор над проёмом с решёткой (вместо плоской мятной плашки)
  const indX = elevX - 0.095;
  const indY = doorH + 0.24;
  const indParts = [
    placeGeo(new THREE.BoxGeometry(0.09, 0.18, 0.52), indX, indY, elevZ),
    placeGeo(new THREE.BoxGeometry(0.02, 0.016, 0.44), indX - 0.05, indY, elevZ),
    placeGeo(new THREE.BoxGeometry(0.02, 0.12, 0.016), indX - 0.05, indY, elevZ - 0.11),
    placeGeo(new THREE.BoxGeometry(0.02, 0.12, 0.016), indX - 0.05, indY, elevZ + 0.11),
  ];
  elevGroup.add(new THREE.Mesh(mergeGeoList(indParts), darkMetalMat));
  const elevIndicatorMat = new THREE.MeshStandardMaterial({
    color: 0x8f2d2a,
    emissive: 0x7c2220,
    emissiveIntensity: 1.0,
    roughness: 0.35,
  });
  officeDisposableMats.push(elevIndicatorMat);
  const elevIndicator = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.11, 0.42), elevIndicatorMat);
  elevIndicator.position.set(indX - 0.042, indY, elevZ);
  elevGroup.add(elevIndicator);
  const callLed = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), elevIndicatorMat);
  callLed.position.set(cX - 0.056, cY + 0.072, cZ);
  elevGroup.add(callLed);
  levelGroup.add(elevGroup);

  const elevatorTarget = {
    type: 'elevator',
    label: stage === 1 ? 'Лифт закрыт' : 'Выйти из лифта',
    leafL: leafL.mesh,
    leafR: leafR.mesh,
    baseZL: leafL.baseZ,
    baseZR: leafR.baseZ,
    slideDist,
    closedCollider: elevClosedCollider,
    btn2Mat: cabinBtn2Mat,
    cabGlow: cabGlowLight,
    cabStripMat,
    wallX,
    elevZ,
    open: false,
    openProgress: 0,
    hitPos: new THREE.Vector3(elevX - 0.2, 1.4, elevZ),
    radius: 1.5,
  };
  interactables.push(elevatorTarget);

  // Отдельный выходной гермозатвор на 2-м этаже (северная стена тайла (6,1) — напротив лифта!)
  let exitTarget = null;
  if (stage === 2) {
    const exX = 6 * TILE;
    const exZ = 1 * TILE - TILE * 0.5 + 0.14;
    const exW = 2.0;
    const exH = 2.6;
    const exDay = new THREE.Mesh(
      new THREE.PlaneGeometry(exW, exH),
      new THREE.MeshBasicMaterial({ color: 0x8ea0aa })
    );
    exDay.position.set(exX, exH * 0.5, exZ - 0.06);
    levelGroup.add(exDay);
    const exDoor = new THREE.Mesh(new THREE.BoxGeometry(exW, exH, 0.12), elevatorMat);
    exDoor.position.set(exX, exH * 0.5, exZ);
    levelGroup.add(exDoor);
    const exFrame = [
      placeGeo(makeWorldBoxGeo(0.22, exH + 0.1, 0.24, 1.4), exX - exW * 0.5 - 0.08, exH * 0.5, exZ + 0.02),
      placeGeo(makeWorldBoxGeo(0.22, exH + 0.1, 0.24, 1.4), exX + exW * 0.5 + 0.08, exH * 0.5, exZ + 0.02),
      placeGeo(makeWorldBoxGeo(exW + 0.36, WALL_H - exH, 0.26, 1.6), exX, exH + (WALL_H - exH) * 0.5, exZ + 0.02),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(exFrame), darkTrimMat));
    exitTarget = {
      type: 'exit_airlock',
      label: 'Шлюз заблокирован',
      mesh: exDoor,
      open: false,
      openProgress: 0,
      baseY: exH * 0.5,
      hitPos: new THREE.Vector3(exX, 1.4, exZ + 0.18),
      radius: 1.6,
    };
    interactables.push(exitTarget);
  }

  let panelTarget = null;
  const valves = [];

  const createNotePickup = (c, r, noteId, onExistingTable = false, rotY = 0, oxOff = 0, ozOff = 0) => {
    const wx = c * TILE + oxOff;
    const wz = r * TILE + ozOff;
    let y = 0.82;
    let ox = wx;
    let oz = wz;
    if (!onExistingTable) {
      const tbl = createSmallTable(wx, wz, propMats, rotY, 0.74, 0.66, 0.48);
      levelGroup.add(tbl.group);
      colliders.push({ minX: wx - 0.33, maxX: wx + 0.33, minZ: wz - 0.24, maxZ: wz + 0.24 });
      y = tbl.topY + 0.006;
    } else {
      y = 0.834;
      ox = wx + 0.22;
      oz = wz - 0.12;
    }
    const mesh = createNoteMesh(ox, oz, y, rotY + 0.15, notePaperMat);
    levelGroup.add(mesh);
    interactables.push({
      type: 'note',
      noteId,
      label: 'Прочитать журнал',
      group: mesh,
      hitPos: new THREE.Vector3(ox, y + 0.04, oz),
      radius: 0.9,
      collected: false,
    });
  };

  const createBatteryPickup = (c, r, id, rotY = 0, oxOff = 0, ozOff = 0, surfaceY = null) => {
    const wx = c * TILE + oxOff;
    const wz = r * TILE + ozOff;
    let topY = surfaceY;
    if (topY === null) {
      const table = createSmallTable(wx, wz, propMats, rotY, 0.72, 0.68, 0.48);
      levelGroup.add(table.group);
      addContactShadow(wx, wz, 1.02, 0.78);
      physicsSpecs.push({ kind: 'table', mesh: table.group, w: 0.68, h: 0.72, d: 0.48, material: 'metal' });
      colliders.push({ minX: wx - 0.34, maxX: wx + 0.34, minZ: wz - 0.24, maxZ: wz + 0.24 });
      topY = table.topY;
    }

    const bat = createDetailedBattery(propMats);
    bat.group.rotation.order = 'YXZ';
    bat.group.rotation.z = Math.PI * 0.5;
    bat.group.rotation.y = 0.42;
    bat.group.position.set(wx - 0.04, topY + 0.045, wz + 0.02);
    levelGroup.add(bat.group);

    if (surfaceY === null) {
      const scrapCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.022, 12), darkMetalMat);
      scrapCap.position.set(wx + 0.16, topY + 0.011, wz - 0.08);
      levelGroup.add(scrapCap);
    }

    interactables.push({
      type: 'battery',
      id,
      label: 'Батарейка для фонаря',
      group: bat.group,
      halo: null,
      hitPos: new THREE.Vector3(wx, topY + 0.08, wz),
      radius: 0.85,
      collected: false,
    });
  };

  let officeDeskLight = null;
  let officeTerminal = null;
  if (stage === 1) {
    // Детализированный главный щиток питания на южной стене (11, 9)
    const panelX = 11 * TILE;
    const panelZ = 9 * TILE + TILE * 0.5 - 0.09;
    const panelGroup = new THREE.Group();
    panelGroup.position.set(panelX, 1.42, panelZ);

    // Основной металлический корпус + лицевая дверца с текстурой (380В, вольтметр, подписи I/II/III)
    const panelBody = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.06, 0.18), darkTrimMat);
    panelGroup.add(panelBody);
    const panelFront = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 1.04), panelFaceMat);
    panelFront.rotation.y = Math.PI;
    panelFront.position.z = -0.092;
    panelGroup.add(panelFront);

    // Боковые петли, тёмная защёлка и 3D-ободок вольтметра
    for (const hy of [-0.32, 0.32]) {
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.09, 8), darkMetalMat);
      hinge.position.set(0.475, hy, -0.09);
      panelGroup.add(hinge);
    }
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.03), darkMetalMat);
    latch.position.set(-0.42, 0, -0.105);
    panelGroup.add(latch);
    const meterBezel = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.011, 8, 22), darkTrimMat);
    meterBezel.position.set(-0.202, 0.338, -0.096);
    panelGroup.add(meterBezel);

    // 3 гнезда под предохранители с латунными зажимами и индикатором статуса
    const slotMeshes = [];
    for (let i = 0; i < 3; i++) {
      const sx = (i - 1) * 0.255;
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.03), rubberMat);
      base.position.set(sx, 0.01, -0.105);
      panelGroup.add(base);

      for (const jy of [-0.12, 0.12]) {
        const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.036, 0.048), brassMat);
        jaw.position.set(sx, 0.01 + jy, -0.125);
        panelGroup.add(jaw);
      }

      const slotMat = new THREE.MeshStandardMaterial({
        color: 0x1a1917,
        emissive: 0x8f2d2a,
        emissiveIntensity: 1.05,
        roughness: 0.4,
      });
      const slot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.028, 12), slotMat);
      slot.rotation.x = Math.PI * 0.5;
      slot.position.set(sx, 0.22, -0.102);
      panelGroup.add(slot);
      slotMeshes.push(slotMat);
    }

    // Нижние латунные сальники и силовые кабели, уходящие вниз в пол
    for (const cx of [-0.26, -0.09, 0.22]) {
      const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.055, 8), brassMat);
      gland.position.set(cx, -0.555, -0.01);
      panelGroup.add(gland);
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.88, 8), cableMat);
      cable.position.set(cx, -1.0, -0.01);
      panelGroup.add(cable);
    }

    const panelLight = {
      color: new THREE.Color(0x8f2d2a),
      intensity: 1.4,
      distance: 4.5,
      pos: new THREE.Vector3(panelX, 1.57, panelZ - 0.55),
    };
    levelGroup.add(panelGroup);

    panelTarget = {
      type: 'panel',
      label: 'Щиток',
      mesh: panelBody,
      installed: 0,
      slotMeshes,
      panelLight,
      hitPos: new THREE.Vector3(panelX, 1.42, panelZ - 0.18),
      radius: 1.1,
    };
    interactables.push(panelTarget);

    const createFusePickup = (c, r, id, rotY = 0, oxOff = 0, ozOff = 0, surfaceY = null) => {
      const wx = c * TILE + oxOff;
      const wz = r * TILE + ozOff;
      let topY = surfaceY;
      if (topY === null) {
        const table = createSmallTable(wx, wz, propMats, rotY, 0.82, 0.84, 0.56);
        levelGroup.add(table.group);
        addContactShadow(wx, wz, 1.24, 0.92);
        physicsSpecs.push({ kind: 'table', mesh: table.group, w: 0.84, h: 0.82, d: 0.56, material: 'metal' });
        colliders.push({ minX: wx - 0.42, maxX: wx + 0.42, minZ: wz - 0.28, maxZ: wz + 0.28 });
        topY = table.topY;
      }

      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.28), rubberMat);
      pad.position.set(wx, topY + 0.006, wz);
      pad.rotation.y = rotY;
      levelGroup.add(pad);

      const fuse = createDetailedFuse(propMats);
      fuse.group.position.set(wx, topY + 0.068, wz);
      fuse.group.rotation.y = rotY + 0.08;
      levelGroup.add(fuse.group);

      interactables.push({
        type: 'fuse',
        id,
        label: 'Предохранитель для щитка',
        group: fuse.group,
        halo: null,
        hitPos: new THREE.Vector3(wx, topY + 0.09, wz),
        radius: 0.9,
        collected: false,
      });
    };

    // Разнообразные места спавна: не каждый предмет стоит на одинаковом шаблонном столике!
    // f1 — на картотеке в Офисе 104, b1 — на ящике (7,1), b2 — на ящике (1,7)
    createFusePickup(9, 1, 'f1', Math.PI * 0.5, -1.44, -0.45, 1.45);
    createFusePickup(1, 9, 'f2', Math.PI, 0, 1.18);
    createFusePickup(6, 5, 'f3', 0, 0, -1.18);

    createBatteryPickup(7, 1, 'b1', 0, 1.2, -1.1, 0.85);
    createBatteryPickup(1, 7, 'b2', 0.2, -1.2, 1.1, 0.85);

    // 2 сюжетные записки в Главе 1
    createNotePickup(11, 1, 'n1', false, 0, 0, -1.18);
    createNotePickup(1, 9, 'n2', true, Math.PI, 0, 1.18);

    // Особая комната на 1-м этаже: Офис дежурного 104 (тайлы 9..11, 1) с отдельной отделкой, реквизитом и закрывающейся дверью
    const officeWallMat = createOfficeWallMaterial();
    const officeFloorMat = createOfficeFloorMaterial();
    const officeSignMat = createOfficeSignMaterial();
    const officeDoorMat = createOfficeDoorMaterial();
    const noticeBoardMat = createNoticeBoardMaterial();
    const clockFaceMat = createClockFaceMaterial();
    const monitorScreenLockedMat = createMonitorScreenMaterial(false);
    const monitorScreenUnlockedMat = createMonitorScreenMaterial(true);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2f23, roughness: 0.88, metalness: 0.04 });
    const cabinetMat = createCabinetMetalMaterial();
    const doorMatMat = createDoorMatMaterial();
    const chairFabricMat = createChairFabricMaterial();
    const trashMat = createTrashBinMaterial();
    const archiveBoxMat = createArchiveBoxMaterial();
    const folderMatA = new THREE.MeshStandardMaterial({ color: 0x4b3f30, roughness: 0.92, metalness: 0.02 });
    const folderMatB = new THREE.MeshStandardMaterial({ color: 0x34413a, roughness: 0.92, metalness: 0.02 });
    const folderMatC = new THREE.MeshStandardMaterial({ color: 0x563932, roughness: 0.92, metalness: 0.02 });
    const spineMatA = createBinderSpineMaterial('#4b3f30', 'a');
    const spineMatB = createBinderSpineMaterial('#34413a', 'b');
    const spineMatC = createBinderSpineMaterial('#563932', 'c');
    const folderCoverMat = createFolderCoverMaterial();
    const keyboardMat = createKeyboardMaterial();
    const paperEdgeMat = new THREE.MeshStandardMaterial({ color: 0xa39a84, roughness: 0.96 });
    const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x1a120d, roughness: 0.25, metalness: 0.05 });
    const ledGreenMat = new THREE.MeshStandardMaterial({ color: 0x4b7444, emissive: 0x3b6334, emissiveIntensity: 0.9 });
    const penMatA = new THREE.MeshStandardMaterial({ color: 0x6e312a, roughness: 0.65 });
    const penMatB = new THREE.MeshStandardMaterial({ color: 0x364a5e, roughness: 0.65 });
    const penMatC = new THREE.MeshStandardMaterial({ color: 0x8f7438, roughness: 0.65 });
    const plasticMat = new THREE.MeshStandardMaterial({ color: 0x625c4e, roughness: 0.72, metalness: 0.06 });
    const deskLampShadeMat = new THREE.MeshStandardMaterial({ color: 0x2c362a, roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide });
    const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xdcc396, emissive: 0xc29c60, emissiveIntensity: 0.85, roughness: 0.3 });
    const mugMat = new THREE.MeshStandardMaterial({ color: 0x6c6556, roughness: 0.58, metalness: 0.04, side: THREE.DoubleSide });
    officeDisposableMats.push(
      woodMat, folderMatA, folderMatB, folderMatC, paperEdgeMat, coffeeMat, ledGreenMat,
      penMatA, penMatB, penMatC, plasticMat, deskLampShadeMat, lampBulbMat, mugMat
    );

    // Внутренняя обшивка стен офиса тайл-к-тайлу + тамбур у двери (9, 2) без голых бетонных боковин!
    const doorTileX = 9 * TILE;
    const doorTileZ = 2 * TILE;
    const dOpenW = 1.24;
    const dOpenH = 2.28;
    const sideW = (TILE - dOpenW) * 0.5;
    const offMinX = 8.5 * TILE + 0.025;
    const offMaxX = 11.5 * TILE - 0.025;
    const offMinZ = 0.5 * TILE + 0.025;
    const offMaxZ = 1.5 * TILE - 0.025;
    const vestMaxX = 9.5 * TILE - 0.025;
    const vestEndZ = doorTileZ - 0.125;
    const vestD = vestEndZ - offMaxZ;
    const vestMidZ = (offMaxZ + vestEndZ) * 0.5;
    const offW = offMaxX - offMinX;
    const offD = offMaxZ - offMinZ;
    const offMidX = (offMinX + offMaxX) * 0.5;
    const offMidZ = (offMinZ + offMaxZ) * 0.5;
    const wallPanels = [];
    const pushOfficePanel = (w, h, px, py, pz, ry, uMax = 1, vMin = 0, vMax = 1) => {
      const g = new THREE.PlaneGeometry(w, h);
      if (uMax !== 1 || vMin !== 0 || vMax !== 1) {
        const uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, uv.getX(i) * uMax, vMin + uv.getY(i) * (vMax - vMin));
        }
      }
      g.rotateY(ry);
      g.translate(px, py, pz);
      wallPanels.push(g);
    };
    for (const cSec of [9, 10, 11]) {
      pushOfficePanel(TILE, WALL_H, cSec * TILE, WALL_H * 0.5, offMinZ, 0);              // северная стена
    }
    pushOfficePanel(offD, WALL_H, offMinX, WALL_H * 0.5, offMidZ, Math.PI * 0.5);        // западная стена (9,1)
    pushOfficePanel(offD, WALL_H, offMaxX, WALL_H * 0.5, offMidZ, -Math.PI * 0.5);       // восточная стена (11,1)
    pushOfficePanel(TILE, WALL_H, 10 * TILE, WALL_H * 0.5, offMaxZ, Math.PI);            // южная стена (10,1)
    pushOfficePanel(TILE, WALL_H, 11 * TILE, WALL_H * 0.5, offMaxZ, Math.PI);            // южная стена (11,1)
    // Боковые стены тамбура (9, 2) до самой двери — закрывают бетонные бока (8, 2) и (10, 2)!
    const vestU = vestD / TILE;
    pushOfficePanel(vestD + 0.04, WALL_H, offMinX, WALL_H * 0.5, vestMidZ, Math.PI * 0.5, vestU);
    pushOfficePanel(vestD + 0.04, WALL_H, vestMaxX, WALL_H * 0.5, vestMidZ, -Math.PI * 0.5, vestU);
    // Внутренняя сторона перегородки с дверью (верхняя часть над дверью — только обои без зелёной панели!)
    pushOfficePanel(sideW, WALL_H, doorTileX - dOpenW * 0.5 - sideW * 0.5, WALL_H * 0.5, vestEndZ, Math.PI, sideW / TILE);
    pushOfficePanel(sideW, WALL_H, doorTileX + dOpenW * 0.5 + sideW * 0.5, WALL_H * 0.5, vestEndZ, Math.PI, sideW / TILE);
    pushOfficePanel(dOpenW, WALL_H - dOpenH, doorTileX, dOpenH + (WALL_H - dOpenH) * 0.5, vestEndZ, Math.PI, dOpenW / TILE, dOpenH / WALL_H, 1);

    const officeWallsMesh = new THREE.Mesh(mergeGeoList(wallPanels), officeWallMat);
    officeWallsMesh.receiveShadow = true;
    levelGroup.add(officeWallsMesh);

    // Пол: потёртый линолеум поверх коридорной плитки (включая тамбур до двери!)
    const officeFloor = new THREE.Mesh(new THREE.PlaneGeometry(offW, offD), officeFloorMat);
    officeFloor.rotation.x = -Math.PI * 0.5;
    officeFloor.position.set(offMidX, 0.011, offMidZ);
    officeFloor.receiveShadow = true;
    const vestFloorGeo = new THREE.PlaneGeometry(vestMaxX - offMinX + 0.04, vestD + 0.14);
    const vuv = vestFloorGeo.attributes.uv;
    for (let i = 0; i < vuv.count; i++) {
      vuv.setXY(i, vuv.getX(i) * (TILE / offW), vuv.getY(i) * ((vestD + 0.14) / offD));
    }
    const vestFloor = new THREE.Mesh(vestFloorGeo, officeFloorMat);
    vestFloor.rotation.x = -Math.PI * 0.5;
    vestFloor.position.set(doorTileX, 0.011, (offMaxZ + doorTileZ) * 0.5);
    vestFloor.receiveShadow = true;
    levelGroup.add(officeFloor, vestFloor);

    // Деревянные плинтусы по всему периметру офиса, включая тамбур и боковины двери
    const baseParts = [
      placeGeo(new THREE.BoxGeometry(offW, 0.13, 0.04), offMidX, 0.065, offMinZ + 0.02),
      placeGeo(new THREE.BoxGeometry(0.04, 0.13, offD), offMinX + 0.02, 0.065, offMidZ),
      placeGeo(new THREE.BoxGeometry(0.04, 0.13, offD), offMaxX - 0.02, 0.065, offMidZ),
      placeGeo(new THREE.BoxGeometry(TILE * 2 - 0.025, 0.13, 0.04), 10.5 * TILE, 0.065, offMaxZ - 0.02),
      placeGeo(new THREE.BoxGeometry(0.06, 0.13, vestD + 0.05), offMinX + 0.03, 0.065, vestMidZ),
      placeGeo(new THREE.BoxGeometry(0.06, 0.13, vestD + 0.05), vestMaxX - 0.03, 0.065, vestMidZ),
      placeGeo(new THREE.BoxGeometry(sideW, 0.13, 0.04), doorTileX - dOpenW * 0.5 - sideW * 0.5, 0.065, vestEndZ - 0.02),
      placeGeo(new THREE.BoxGeometry(sideW, 0.13, 0.04), doorTileX + dOpenW * 0.5 + sideW * 0.5, 0.065, vestEndZ - 0.02),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(baseParts), woodMat));

    const officeWallParts = [
      placeGeo(makeWorldBoxGeo(sideW, WALL_H, 0.24, 1.8), doorTileX - dOpenW * 0.5 - sideW * 0.5, WALL_H * 0.5, doorTileZ),
      placeGeo(makeWorldBoxGeo(sideW, WALL_H, 0.24, 1.8), doorTileX + dOpenW * 0.5 + sideW * 0.5, WALL_H * 0.5, doorTileZ),
      placeGeo(makeWorldBoxGeo(dOpenW, WALL_H - dOpenH, 0.24, 1.8), doorTileX, dOpenH + (WALL_H - dOpenH) * 0.5, doorTileZ),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(officeWallParts), wallCleanMat));

    // Стальная коробка двери + табличка ДЕЖУРНЫЙ · 104
    const frameParts = [
      placeGeo(new THREE.BoxGeometry(0.10, dOpenH + 0.08, 0.28), doorTileX - dOpenW * 0.5 - 0.03, dOpenH * 0.5, doorTileZ),
      placeGeo(new THREE.BoxGeometry(0.10, dOpenH + 0.08, 0.28), doorTileX + dOpenW * 0.5 + 0.03, dOpenH * 0.5, doorTileZ),
      placeGeo(new THREE.BoxGeometry(dOpenW + 0.16, 0.10, 0.28), doorTileX, dOpenH + 0.04, doorTileZ),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(frameParts), darkTrimMat));
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.21), officeSignMat);
    signMesh.position.set(doorTileX, dOpenH + 0.24, doorTileZ + 0.13);
    levelGroup.add(signMesh);

    // Детализированный двухклавишный выключатель света с рамкой, винтиками и кабель-каналом вверх
    const swX = doorTileX + dOpenW * 0.5 + 0.28;
    const swZ = doorTileZ - 0.132;
    const swFrameParts = [
      placeGeo(new THREE.BoxGeometry(0.11, 0.145, 0.016), swX, 1.32, swZ),
      placeGeo(new THREE.BoxGeometry(0.088, 0.122, 0.022), swX, 1.32, swZ - 0.004),
      placeGeo(new THREE.BoxGeometry(0.026, 0.056, 0.018), swX - 0.019, 1.32, swZ - 0.018),
      placeGeo(new THREE.BoxGeometry(0.026, 0.056, 0.018), swX + 0.019, 1.32, swZ - 0.018),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(swFrameParts), plasticMat));
    const swTrimParts = [
      placeGeo(new THREE.BoxGeometry(0.022, 1.82, 0.016), swX, 2.28, swZ + 0.003), // вертикальный кабель-канал
      placeGeo(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 8), swX, 1.372, swZ - 0.015),
      placeGeo(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 8), swX, 1.268, swZ - 0.015),
      placeGeo(new THREE.BoxGeometry(0.005, 0.060, 0.014), swX, 1.32, swZ - 0.016), // зазор между клавишами
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(swTrimParts), darkTrimMat));

    // Ребристый резиново-ворсовый коврик у порога с резиновой окантовкой
    const rugBase = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.010, 0.74), darkTrimMat);
    rugBase.position.set(doorTileX, 0.014, doorTileZ - 0.62);
    const doorRug = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.008, 0.66), doorMatMat);
    doorRug.position.set(doorTileX, 0.020, doorTileZ - 0.62);
    doorRug.receiveShadow = true;
    levelGroup.add(rugBase, doorRug);

    // Коллайдеры боковых простенков двери офиса (герметично прилегают к (8,2) и (10,2))
    colliders.push(
      { minX: doorTileX - TILE * 0.5, maxX: doorTileX - dOpenW * 0.5, minZ: doorTileZ - 0.14, maxZ: doorTileZ + 0.14 },
      { minX: doorTileX + dOpenW * 0.5, maxX: doorTileX + TILE * 0.5, minZ: doorTileZ - 0.14, maxZ: doorTileZ + 0.14 }
    );
    const doorClosedBox = { minX: doorTileX - dOpenW * 0.5, maxX: doorTileX + dOpenW * 0.5, minZ: doorTileZ - 0.1, maxZ: doorTileZ + 0.1, disabled: false };
    colliders.push(doorClosedBox);

    // Петлевая закрывающаяся дверь офиса (открывается внутрь на север)
    const officePivot = new THREE.Group();
    officePivot.position.set(doorTileX - dOpenW * 0.5 + 0.02, 0, doorTileZ);
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(dOpenW - 0.04, dOpenH - 0.02, 0.065), officeDoorMat);
    doorLeaf.position.set((dOpenW - 0.04) * 0.5, dOpenH * 0.5, 0);
    doorLeaf.castShadow = true;
    doorLeaf.receiveShadow = true;
    officePivot.add(doorLeaf);
    // Реалистичная дверная фурнитура (окисленная сталь, длинные накладки с винтами, скважина, изогнутые рычаги с обеих сторон)
    const hx = dOpenW - 0.16;
    const hMetalParts = [];
    const hDarkParts = [];
    for (const sgn of [-1, 1]) {
      const hz = sgn * 0.036;
      // Накладка + 4 винта + замочная личинка
      hMetalParts.push(placeGeo(new THREE.BoxGeometry(0.052, 0.24, 0.009), hx, 1.03, hz));
      hDarkParts.push(placeGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 10), hx, 0.96, hz + sgn * 0.004));
      for (const [vx, vy] of [[-0.018, 0.105], [0.018, 0.105], [-0.018, -0.105], [0.018, -0.105]]) {
        hDarkParts.push(placeGeo(new THREE.CylinderGeometry(0.004, 0.004, 0.012, 6), hx + vx, 1.03 + vy, hz + sgn * 0.003));
      }
      // Ось и изогнутый рычаг ручки
      const leverCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(hx, 1.07, hz + sgn * 0.004),
        new THREE.Vector3(hx, 1.07, hz + sgn * 0.055),
        new THREE.Vector3(hx - 0.03, 1.07, hz + sgn * 0.062),
        new THREE.Vector3(hx - 0.125, 1.07, hz + sgn * 0.058),
      ]);
      hMetalParts.push(new THREE.TubeGeometry(leverCurve, 10, 0.011, 8, false));
    }
    officePivot.add(new THREE.Mesh(mergeGeoList(hMetalParts), darkMetalMat));
    officePivot.add(new THREE.Mesh(mergeGeoList(hDarkParts), darkTrimMat));
    levelGroup.add(officePivot);

    const officeDoorObj = {
      type: 'office_door',
      id: 'off104',
      pivot: officePivot,
      open: false,
      openProgress: 0,
      closedCollider: doorClosedBox,
      hitPos: new THREE.Vector3(doorTileX, 1.25, doorTileZ),
      radius: 1.5,
    };
    officeDoors.push(officeDoorObj);
    interactables.push(officeDoorObj);

    // Рабочий стол дежурного (10, 1)
    const deskX = 10 * TILE;
    const deskZ = 1 * TILE - 1.15;
    const officeDesk = createSmallTable(deskX, deskZ, propMats, 0, 0.78, 1.56, 0.72);
    levelGroup.add(officeDesk.group);
    colliders.push({ minX: deskX - 0.78, maxX: deskX + 0.78, minZ: deskZ - 0.36, maxZ: deskZ + 0.36 });
    const ty = officeDesk.topY;

    // Реквизит на столе: интерактивная записка дежурного n4 (03:47) + второй лист
    const deskNoteMesh = createNoteMesh(deskX + 0.16, deskZ + 0.11, ty + 0.005, 0.16, notePaperMat);
    levelGroup.add(deskNoteMesh);
    interactables.push({
      type: 'note',
      noteId: 'n4',
      label: 'Запись дежурного 104',
      group: deskNoteMesh,
      hitPos: new THREE.Vector3(deskX + 0.16, ty + 0.05, deskZ + 0.11),
      radius: 1.05,
      collected: false,
    });
    levelGroup.add(createNoteMesh(deskX + 0.25, deskZ + 0.20, ty + 0.008, -0.11, notePaperMat));

    // Красная картонная папка «ЖУРНАЛ · БЛОК 4» (отдельно слева на ближнем углу, с торчащими листами)
    const binderGroup = new THREE.Group();
    binderGroup.position.set(deskX - 0.56, ty, deskZ + 0.20);
    binderGroup.rotation.y = 0.26;
    const binderCover = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.30), folderCoverMat);
    binderCover.position.y = 0.016;
    const binderPages = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.022, 0.28), paperEdgeMat);
    binderPages.position.set(0.016, 0.016, 0.004);
    binderGroup.add(binderCover, binderPages);
    levelGroup.add(binderGroup);

    // Старый ЭЛТ-монитор с толстой 4-сторонней рамкой, углублённым экраном, светодиодом, кнопками и вентиляцией
    const monX = deskX - 0.44;
    const monZ = deskZ - 0.13;
    const monGroup = new THREE.Group();
    monGroup.position.set(monX, ty, monZ);
    monGroup.rotation.y = 0.24;
    const monParts = [
      placeGeo(new THREE.BoxGeometry(0.26, 0.032, 0.22), 0, 0.016, 0),
      placeGeo(new THREE.BoxGeometry(0.13, 0.055, 0.11), 0, 0.058, -0.01),
      placeGeo(new THREE.BoxGeometry(0.36, 0.30, 0.26), 0, 0.23, -0.04),
      placeGeo(new THREE.BoxGeometry(0.26, 0.22, 0.11), 0, 0.23, -0.21),
      // Выпуклая рамка вокруг экрана (4 бруска)
      placeGeo(new THREE.BoxGeometry(0.36, 0.035, 0.036), 0, 0.362, 0.105),
      placeGeo(new THREE.BoxGeometry(0.36, 0.048, 0.036), 0, 0.104, 0.105),
      placeGeo(new THREE.BoxGeometry(0.035, 0.24, 0.036), -0.162, 0.236, 0.105),
      placeGeo(new THREE.BoxGeometry(0.035, 0.24, 0.036), 0.162, 0.236, 0.105),
    ];
    monGroup.add(new THREE.Mesh(mergeGeoList(monParts), plasticMat));
    const monVentParts = [];
    for (let vi = 0; vi < 5; vi++) {
      monVentParts.push(placeGeo(new THREE.BoxGeometry(0.008, 0.12, 0.016), -0.181, 0.25, -0.12 + vi * 0.032));
      monVentParts.push(placeGeo(new THREE.BoxGeometry(0.008, 0.12, 0.016), 0.181, 0.25, -0.12 + vi * 0.032));
    }
    monVentParts.push(placeGeo(new THREE.BoxGeometry(0.022, 0.014, 0.016), 0.11, 0.104, 0.125));
    monVentParts.push(placeGeo(new THREE.BoxGeometry(0.014, 0.014, 0.014), 0.075, 0.104, 0.125));
    monVentParts.push(placeGeo(new THREE.BoxGeometry(0.014, 0.014, 0.014), 0.052, 0.104, 0.125));
    monGroup.add(new THREE.Mesh(mergeGeoList(monVentParts), darkTrimMat));
    const monLedMat = ledGreenMat.clone();
    monLedMat.color.setHex(0x8e4c36);
    monLedMat.emissive.setHex(0x783824);
    officeDisposableMats.push(monLedMat);
    const monLed = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 0.008), monLedMat);
    monLed.position.set(0.145, 0.104, 0.124);
    monGroup.add(monLed);
    const monScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.295, 0.228), monitorScreenLockedMat);
    monScreen.position.set(0, 0.236, 0.092);
    monGroup.add(monScreen);
    levelGroup.add(monGroup);
    officeTerminal = {
      type: 'office_terminal',
      id: 'term104',
      screenMesh: monScreen,
      lockedMat: monitorScreenLockedMat,
      unlockedMat: monitorScreenUnlockedMat,
      ledMat: monLedMat,
      unlocked: false,
      hitPos: new THREE.Vector3(monX, ty + 0.23, monZ + 0.14),
      radius: 1.25,
    };
    interactables.push(officeTerminal);

    // Клавиатура строго перед монитором с текстурой отдельных клавиш и нормальным наклоном
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.024, 0.155), [plasticMat, plasticMat, keyboardMat, plasticMat, plasticMat, plasticMat]);
    kb.position.set(deskX - 0.14, ty + 0.015, deskZ + 0.19);
    kb.rotation.set(0.06, 0.06, 0);
    levelGroup.add(kb);

    // Телефонный аппарат: наклонный корпус, цифровая панель, изогнутая трубка и витой провод
    const phX = deskX + 0.44;
    const phZ = deskZ + 0.13;
    const phoneG = new THREE.Group();
    phoneG.position.set(phX, ty, phZ);
    phoneG.rotation.y = -0.22;
    const phoneBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.052, 0.20), darkTrimMat);
    phoneBase.position.y = 0.026;
    const phoneSlope = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.026, 0.14), darkTrimMat);
    phoneSlope.position.set(0, 0.052, 0.022);
    phoneSlope.rotation.x = 0.24;
    const keyBtns = [];
    for (let kr = 0; kr < 4; kr++) {
      for (let kc = 0; kc < 3; kc++) {
        keyBtns.push(placeGeo(new THREE.BoxGeometry(0.024, 0.010, 0.018), -0.032 + kc * 0.032, 0.068 - kr * 0.006, 0.005 + kr * 0.024));
      }
    }
    phoneG.add(new THREE.Mesh(mergeGeoList(keyBtns), plasticMat));
    const handsetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.088, 0.082, -0.04),
      new THREE.Vector3(-0.05, 0.098, -0.04),
      new THREE.Vector3(0.05, 0.098, -0.04),
      new THREE.Vector3(0.088, 0.082, -0.04),
    ]);
    phoneG.add(phoneBase, phoneSlope, new THREE.Mesh(new THREE.TubeGeometry(handsetCurve, 12, 0.018, 8, false), darkTrimMat));
    for (const hx of [-0.092, 0.092]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.024, 0.026, 10), darkTrimMat);
      cap.position.set(hx, 0.078, -0.04);
      phoneG.add(cap);
    }
    const cordPts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      cordPts.push(new THREE.Vector3(-0.095 - Math.sin(t * Math.PI) * 0.045, 0.035 + Math.cos(i * 1.4) * 0.012, -0.04 + t * 0.12 + Math.sin(i * 1.4) * 0.012));
    }
    phoneG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cordPts), 24, 0.0045, 6, false), darkTrimMat));
    levelGroup.add(phoneG);

    // Полая кружка с кофе и ручкой
    const mugX = deskX + 0.18;
    const mugZ = deskZ - 0.06;
    const mugWall = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.035, 0.086, 14, 1, true), mugMat);
    mugWall.position.set(mugX, ty + 0.043, mugZ);
    const mugCoffee = new THREE.Mesh(new THREE.CircleGeometry(0.036, 12), coffeeMat);
    mugCoffee.rotation.x = -Math.PI * 0.5;
    mugCoffee.position.set(mugX, ty + 0.068, mugZ);
    const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0055, 7, 12, Math.PI * 1.3), mugMat);
    mugHandle.position.set(mugX + 0.038, ty + 0.044, mugZ);
    mugHandle.rotation.z = -Math.PI * 0.65;
    levelGroup.add(mugWall, mugCoffee, mugHandle);

    // Стакан для ручек с торчащими карандашами
    const cupX = deskX + 0.58;
    const cupZ = deskZ - 0.04;
    const penCup = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.032, 0.094, 10, 1, true), trashMat);
    penCup.position.set(cupX, ty + 0.047, cupZ);
    levelGroup.add(penCup);
    const penSpecs = [
      [0.008, 0.006, 0.14, 0.18, penMatA],
      [-0.010, 0.004, -0.16, 0.12, penMatB],
      [0.002, -0.010, 0.08, -0.22, penMatC],
      [-0.006, -0.005, -0.12, -0.14, darkTrimMat],
    ];
    for (const [px, pz, rx, rz, pMat] of penSpecs) {
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 6), pMat);
      pen.position.set(cupX + px, ty + 0.085, cupZ + pz);
      pen.rotation.set(rx, 0, rz);
      levelGroup.add(pen);
    }

    // Детализированная настольная лампа (гнутая стойка строго входит в макушку плафона)
    const lX = deskX + 0.46;
    const lZ = deskZ - 0.20;
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.095, 0.026, 16), darkMetalMat);
    lampBase.position.set(lX, ty + 0.013, lZ);
    levelGroup.add(lampBase);
    const lampBtn = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.016), brassMat);
    lampBtn.position.set(lX - 0.04, ty + 0.028, lZ + 0.04);
    levelGroup.add(lampBtn);
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(lX, ty + 0.024, lZ),
      new THREE.Vector3(lX + 0.02, ty + 0.22, lZ - 0.01),
      new THREE.Vector3(lX - 0.08, ty + 0.33, lZ + 0.07),
      new THREE.Vector3(lX - 0.135, ty + 0.305, lZ + 0.105),
    ]);
    levelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.010, 8, false), darkMetalMat));
    const shadeProfile = [
      new THREE.Vector2(0.016, 0.078),
      new THREE.Vector2(0.042, 0.068),
      new THREE.Vector2(0.088, 0.025),
      new THREE.Vector2(0.106, 0.0),
    ];
    const deskLampShade = new THREE.Mesh(new THREE.LatheGeometry(shadeProfile, 18), deskLampShadeMat);
    deskLampShade.position.set(lX - 0.12, ty + 0.23, lZ + 0.10);
    deskLampShade.rotation.z = 0.20;
    levelGroup.add(deskLampShade);
    const deskBulb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), lampBulbMat);
    deskBulb.position.set(lX - 0.12, ty + 0.242, lZ + 0.10);
    levelGroup.add(deskBulb);
    officeDeskLight = {
      color: new THREE.Color(0xd2aa70),
      intensity: 1.25,
      distance: 4.6,
      pos: new THREE.Vector3(lX - 0.16, ty + 0.21, lZ + 0.16),
    };

    // Детализированное офисное кресло (мягкая дерматиновая обивка, подлокотники, гофра, 5 колёсиков)
    const chairG = new THREE.Group();
    chairG.position.set(deskX - 0.08, 0, deskZ + 0.72);
    chairG.rotation.y = -0.32;
    const chairCushionParts = [
      placeGeo(new THREE.BoxGeometry(0.46, 0.068, 0.44), 0, 0.47, 0),
      placeGeo(new THREE.BoxGeometry(0.43, 0.44, 0.062), 0, 0.76, 0.21),
    ];
    chairG.add(new THREE.Mesh(mergeGeoList(chairCushionParts), chairFabricMat));
    const chairFrameParts = [
      placeGeo(new THREE.BoxGeometry(0.44, 0.026, 0.42), 0, 0.428, 0),       // нижний кожух сиденья
      placeGeo(new THREE.BoxGeometry(0.42, 0.43, 0.024), 0, 0.76, 0.244),    // задний кожух спинки
      placeGeo(new THREE.CylinderGeometry(0.026, 0.032, 0.34, 12), 0, 0.24, 0), // газлифт
      placeGeo(new THREE.CylinderGeometry(0.042, 0.048, 0.06, 12), 0, 0.09, 0), // втулка
      placeGeo(new THREE.BoxGeometry(0.055, 0.30, 0.036), 0, 0.56, 0.235),   // опора спинки
    ];
    // Подлокотники
    for (const ax of [-0.245, 0.245]) {
      chairFrameParts.push(placeGeo(new THREE.BoxGeometry(0.032, 0.20, 0.036), ax, 0.54, 0.04));
      chairFrameParts.push(placeGeo(new THREE.BoxGeometry(0.056, 0.026, 0.28), ax, 0.65, 0.03));
    }
    // 5-лучевая крестовина с двойными колёсиками
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const leg = new THREE.BoxGeometry(0.038, 0.032, 0.28);
      leg.rotateY(ang);
      leg.translate(Math.sin(ang) * 0.145, 0.068, Math.cos(ang) * 0.145);
      chairFrameParts.push(leg);
      const wx = Math.sin(ang) * 0.27;
      const wz = Math.cos(ang) * 0.27;
      chairFrameParts.push(placeGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.028, 8), wx, 0.045, wz));
      const wheel = new THREE.CylinderGeometry(0.026, 0.026, 0.034, 12);
      wheel.rotateZ(Math.PI * 0.5);
      wheel.rotateY(ang + 0.4);
      wheel.translate(wx, 0.028, wz);
      chairFrameParts.push(wheel);
    }
    chairG.add(new THREE.Mesh(mergeGeoList(chairFrameParts), darkTrimMat));
    levelGroup.add(chairG);

    // Офисная жестяная мусорка (28 граней, дно, скрученный обод сверху, рёбра жёсткости и скомканные листы внутри)
    const binX = deskX + 0.92;
    const binZ = deskZ + 0.02;
    const binWall = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.112, 0.31, 28, 1, true), trashMat);
    binWall.position.set(binX, 0.165, binZ);
    const binBottom = new THREE.Mesh(new THREE.CircleGeometry(0.112, 24), darkMetalMat);
    binBottom.rotation.x = -Math.PI * 0.5;
    binBottom.position.set(binX, 0.014, binZ);
    const binRim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.0085, 8, 28), darkMetalMat);
    binRim.rotation.x = Math.PI * 0.5;
    binRim.position.set(binX, 0.32, binZ);
    levelGroup.add(binWall, binBottom, binRim);
    const crumpleParts = [];
    for (const [ox, oy, oz, r] of [[-0.03, 0.055, 0.02, 0.042], [0.038, 0.062, -0.025, 0.038], [0.0, 0.095, 0.01, 0.036], [0.22, 0.038, -0.14, 0.032]]) {
      const g = new THREE.DodecahedronGeometry(r, 0);
      g.rotateX(ox * 25);
      g.rotateY(oz * 35);
      g.translate(binX + ox, oy, binZ + oz);
      crumpleParts.push(g);
    }
    levelGroup.add(new THREE.Mesh(mergeGeoList(crumpleParts), paperEdgeMat));

    // Микроэлементы: розетка под столом с кабелями к монитору/лампе, коробок и ключи на столе
    const sockX = deskX - 0.38;
    const sockZ = offMinZ + 0.02;
    const sockParts = [
      placeGeo(new THREE.BoxGeometry(0.14, 0.085, 0.022), sockX, 0.36, sockZ),
      placeGeo(new THREE.BoxGeometry(0.024, 0.034, 0.018), sockX - 0.03, 0.36, sockZ + 0.014),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(sockParts), plasticMat));
    const deskCord1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(monX - 0.08, ty + 0.14, monZ - 0.24),
      new THREE.Vector3(monX - 0.04, ty - 0.18, offMinZ + 0.06),
      new THREE.Vector3(sockX - 0.03, 0.36, sockZ + 0.018),
    ]);
    const deskCord2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(lX + 0.02, ty + 0.02, lZ - 0.08),
      new THREE.Vector3(lX - 0.06, ty - 0.24, offMinZ + 0.05),
      new THREE.Vector3(sockX + 0.03, 0.35, sockZ + 0.018),
    ]);
    levelGroup.add(new THREE.Mesh(mergeGeoList([
      new THREE.TubeGeometry(deskCord1, 10, 0.0055, 6, false),
      new THREE.TubeGeometry(deskCord2, 12, 0.0045, 6, false),
    ]), darkTrimMat));
    // Спичечный коробок и скрепки/ключи на столе у кружки
    const matchBox = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.016, 0.036), archiveBoxMat);
    matchBox.position.set(deskX + 0.08, ty + 0.008, deskZ - 0.12);
    matchBox.rotation.y = 0.42;
    const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0028, 6, 12), brassMat);
    keyRing.rotation.x = Math.PI * 0.5;
    keyRing.position.set(deskX + 0.30, ty + 0.004, deskZ + 0.28);
    const keyBlade = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.004, 0.009), brassMat);
    keyBlade.position.set(deskX + 0.33, ty + 0.004, deskZ + 0.295);
    keyBlade.rotation.y = -0.35;
    levelGroup.add(matchBox, keyRing, keyBlade);

    // Пробковая доска объявлений (без арки, с аккуратной деревянной рамкой)
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.90, 0.045), woodMat);
    board.position.set(deskX + 0.06, 1.66, offMinZ + 0.025);
    levelGroup.add(board);
    const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.80), noticeBoardMat);
    boardFace.position.set(deskX + 0.06, 1.66, offMinZ + 0.052);
    levelGroup.add(boardFace);

    // Покосившиеся настенные часы слева от доски (стрелки застыли на 03:47, общий pivot без пересечения обода!)
    const clockGroup = new THREE.Group();
    clockGroup.position.set(deskX - 0.92, 1.92, offMinZ + 0.025);
    clockGroup.rotation.z = -0.14;
    const clockBody = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.044, 32), darkTrimMat);
    clockBody.rotation.x = Math.PI * 0.5;
    const clockBezel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 32), darkMetalMat);
    clockBezel.position.z = 0.022;
    const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.162, 32), clockFaceMat);
    clockFace.position.z = 0.025;
    clockGroup.add(clockBody, clockBezel, clockFace);
    levelGroup.add(clockGroup);

    // Бардак на полу офиса: разбросанные листы, упавшие папки и пятна грязи (слиты по материалу — минимум draw calls)
    const litterPapers = [
      placeGeo(new THREE.BoxGeometry(0.21, 0.006, 0.28), deskX - 0.95, 0.016, deskZ + 0.95),
      placeGeo(new THREE.BoxGeometry(0.20, 0.006, 0.26), deskX + 0.85, 0.016, deskZ + 0.55),
      placeGeo(new THREE.BoxGeometry(0.19, 0.006, 0.25), 9 * TILE - 0.65, 0.016, 1 * TILE + 0.18),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(litterPapers), paperEdgeMat));
    const fallenFolders = [
      placeGeo(new THREE.BoxGeometry(0.26, 0.042, 0.31), 11 * TILE + 0.72, 0.032, 1 * TILE + 0.68),
      placeGeo(new THREE.BoxGeometry(0.25, 0.038, 0.30), 11 * TILE + 0.62, 0.032, 1 * TILE + 0.98),
    ];
    levelGroup.add(new THREE.Mesh(mergeGeoList(fallenFolders), folderMatA));
    for (const [gx, gz, gs] of [[doorTileX, doorTileZ - 2.4, 1.35], [deskX + 0.2, deskZ + 1.15, 1.55], [11 * TILE - 0.1, 1 * TILE + 0.2, 1.25]]) {
      const og = new THREE.Mesh(new THREE.PlaneGeometry(gs, gs * 0.85), floorGrimeMat);
      og.rotation.x = -Math.PI * 0.5;
      og.rotation.z = gx * 0.7;
      og.position.set(gx, 0.016, gz);
      levelGroup.add(og);
    }

    // Металлическая картотека у западной стены (9, 1) — фактурная сталь, замок, скобы, рамки бирок и полый выдвинутый ящик
    const cabX = 9 * TILE - 1.44;
    const cabZ = 1 * TILE - 0.45;
    const cabW = 0.58;
    const cabD = 0.92;
    const cabH = 1.42;
    const cabParts = [
      placeGeo(new THREE.BoxGeometry(cabW, cabH, cabD), cabX, cabH * 0.5, cabZ),
      placeGeo(new THREE.BoxGeometry(cabW + 0.024, 0.032, cabD + 0.024), cabX, cabH + 0.014, cabZ), // верхний козырёк
      placeGeo(new THREE.BoxGeometry(cabW - 0.02, 0.052, cabD - 0.02), cabX, 0.026, cabZ),        // цоколь
    ];
    const handleParts = [];
    const labelCards = [];
    const cabDarkParts = [
      placeGeo(new THREE.CylinderGeometry(0.013, 0.013, 0.018, 12), cabX + cabW * 0.5 + 0.012, cabH - 0.075, cabZ + cabD * 0.32), // личинка замка
    ];
    for (let di = 0; di < 4; di++) {
      const pull = di === 1 ? 0.18 : 0.0;
      const dy = 0.22 + di * 0.31;
      // Тёмный теневой зазор вокруг фасада ящика
      cabDarkParts.push(placeGeo(new THREE.BoxGeometry(0.012, 0.295, cabD - 0.06), cabX + cabW * 0.5 + 0.002, dy, cabZ));
      // Фасад ящика
      cabParts.push(placeGeo(new THREE.BoxGeometry(0.028, 0.276, cabD - 0.088), cabX + cabW * 0.5 + 0.016 + pull, dy, cabZ));
      // Изогнутая ручка-скоба
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cabX + cabW * 0.5 + 0.028 + pull, dy - 0.015, cabZ - 0.065),
        new THREE.Vector3(cabX + cabW * 0.5 + 0.054 + pull, dy - 0.015, cabZ - 0.055),
        new THREE.Vector3(cabX + cabW * 0.5 + 0.054 + pull, dy - 0.015, cabZ + 0.055),
        new THREE.Vector3(cabX + cabW * 0.5 + 0.028 + pull, dy - 0.015, cabZ + 0.065),
      ]);
      handleParts.push(new THREE.TubeGeometry(hCurve, 8, 0.007, 6, false));
      // Металлическая рамка бирки и белая карточка
      handleParts.push(placeGeo(new THREE.BoxGeometry(0.012, 0.068, 0.128), cabX + cabW * 0.5 + 0.032 + pull, dy + 0.072, cabZ));
      labelCards.push(placeGeo(new THREE.BoxGeometry(0.008, 0.048, 0.106), cabX + cabW * 0.5 + 0.037 + pull, dy + 0.072, cabZ));
      if (pull > 0) {
        // Полые боковины и дно выдвинутого ящика + папки разной высоты
        cabParts.push(placeGeo(new THREE.BoxGeometry(pull, 0.016, cabD - 0.12), cabX + cabW * 0.5 + pull * 0.5, dy - 0.122, cabZ));
        cabParts.push(placeGeo(new THREE.BoxGeometry(pull, 0.18, 0.016), cabX + cabW * 0.5 + pull * 0.5, dy - 0.03, cabZ - (cabD - 0.13) * 0.5));
        cabParts.push(placeGeo(new THREE.BoxGeometry(pull, 0.18, 0.016), cabX + cabW * 0.5 + pull * 0.5, dy - 0.03, cabZ + (cabD - 0.13) * 0.5));
        for (let fi = 0; fi < 5; fi++) {
          const fh = 0.15 + ((fi * 7) % 4) * 0.022;
          labelCards.push(placeGeo(new THREE.BoxGeometry(0.008, fh, cabD - 0.18), cabX + cabW * 0.5 + 0.024 + fi * 0.031, dy - 0.114 + fh * 0.5, cabZ));
        }
      }
    }
    levelGroup.add(new THREE.Mesh(mergeGeoList(cabParts), cabinetMat));
    levelGroup.add(new THREE.Mesh(mergeGeoList(cabDarkParts), darkTrimMat));
    levelGroup.add(new THREE.Mesh(mergeGeoList(handleParts), darkMetalMat));
    levelGroup.add(new THREE.Mesh(mergeGeoList(labelCards), paperEdgeMat));
    colliders.push({ minX: cabX - cabW * 0.5, maxX: cabX + cabW * 0.5 + 0.12, minZ: cabZ - cabD * 0.5, maxZ: cabZ + cabD * 0.5 });

    // Архивный стеллаж у восточной стены (11, 1): угловые косынки, крестовина, подпятники, коробки и папки с корешками
    const shX = 11 * TILE + 1.48;
    const shZ = 1 * TILE + 0.42;
    const shW = 0.46;
    const shLen = 1.66;
    const shH = 2.02;
    const shelfParts = [];
    for (const sx of [shX - shW * 0.5 + 0.03, shX + shW * 0.5 - 0.03]) {
      for (const sz of [shZ - shLen * 0.5 + 0.03, shZ + shLen * 0.5 - 0.03]) {
        shelfParts.push(placeGeo(new THREE.BoxGeometry(0.042, shH, 0.042), sx, shH * 0.5, sz));
        shelfParts.push(placeGeo(new THREE.BoxGeometry(0.072, 0.022, 0.072), sx, 0.011, sz));
      }
    }
    for (let si = 0; si < 5; si++) {
      const py = 0.12 + si * 0.45;
      shelfParts.push(placeGeo(new THREE.BoxGeometry(shW, 0.028, shLen), shX, py, shZ));
      for (const sz of [shZ - shLen * 0.5 + 0.09, shZ + shLen * 0.5 - 0.09]) {
        shelfParts.push(placeGeo(new THREE.BoxGeometry(shW - 0.08, 0.038, 0.018), shX, py - 0.032, sz));
      }
    }
    for (const sign of [-1, 1]) {
      const brace = new THREE.BoxGeometry(0.014, 0.028, Math.hypot(shLen - 0.16, shH - 0.24));
      brace.rotateX(sign * Math.atan2(shH - 0.24, shLen - 0.16));
      brace.translate(shX + shW * 0.5 - 0.012, shH * 0.5, shZ);
      shelfParts.push(brace);
    }
    levelGroup.add(new THREE.Mesh(mergeGeoList(shelfParts), cabinetMat));

    const folA = [], folB = [], folC = [];
    const spA = [], spB = [], spC = [];
    const archBoxes = [];
    const shRand = ((stage * 37) % 100) + 1;
    for (let si = 0; si < 4; si++) {
      const sy = 0.135 + si * 0.45;
      let cursor = shZ - shLen * 0.45;
      const maxCur = shZ + shLen * 0.44;
      if (si === 0 || si === 3) {
        const bx = shX - 0.02;
        const bz = si === 0 ? shZ - 0.48 : shZ + 0.50;
        const boxBody = new THREE.BoxGeometry(0.34, 0.26, 0.42);
        const boxLid = new THREE.BoxGeometry(0.358, 0.046, 0.438);
        if (si === 3) {
          boxBody.rotateY(-0.10);
          boxLid.rotateY(-0.04);
        } else {
          boxBody.rotateY(0.05);
          boxLid.rotateY(0.05);
        }
        boxBody.translate(bx, sy + 0.13, bz);
        boxLid.translate(bx, sy + 0.245, bz);
        archBoxes.push(boxBody, boxLid);
        if (si === 0) cursor = shZ - 0.18;
      }
      for (let fi = 0; fi < 16 && cursor < maxCur - (si === 3 ? 0.52 : 0.04); fi++) {
        const hSeed = ((si * 29 + fi * 17 + shRand) % 11);
        if (hSeed === 4) { cursor += 0.12; continue; }
        const thick = 0.056 + (hSeed % 3) * 0.014;
        const fh = 0.26 + (hSeed % 4) * 0.024;
        const jitterX = ((hSeed % 5) - 2) * 0.012;
        const tilt = hSeed === 7 ? 0.08 : 0;
        const cx = shX - 0.02 + jitterX;
        const cy = sy + fh * 0.5;
        const cz = cursor + thick * 0.5;
        const g = new THREE.BoxGeometry(0.28, fh, thick);
        const sg = new THREE.PlaneGeometry(thick, fh);
        sg.rotateY(-Math.PI * 0.5);
        sg.translate(-0.141, 0, 0);
        if (tilt) {
          g.rotateX(tilt);
          sg.rotateX(tilt);
        }
        g.translate(cx, cy, cz);
        sg.translate(cx, cy, cz);
        if (hSeed % 3 === 0) { folA.push(g); spA.push(sg); }
        else if (hSeed % 3 === 1) { folB.push(g); spB.push(sg); }
        else { folC.push(g); spC.push(sg); }
        cursor += thick + 0.012;
      }
    }
    const stackY = 0.135 + 1 * 0.45;
    folA.push(placeGeo(new THREE.BoxGeometry(0.28, 0.058, 0.24), shX - 0.02, stackY + 0.029, shZ + 0.58));
    folC.push(placeGeo(new THREE.BoxGeometry(0.28, 0.054, 0.24), shX - 0.03, stackY + 0.086, shZ + 0.57));
    if (folA.length) levelGroup.add(new THREE.Mesh(mergeGeoList(folA), folderMatA));
    if (folB.length) levelGroup.add(new THREE.Mesh(mergeGeoList(folB), folderMatB));
    if (folC.length) levelGroup.add(new THREE.Mesh(mergeGeoList(folC), folderMatC));
    if (spA.length) levelGroup.add(new THREE.Mesh(mergeGeoList(spA), spineMatA));
    if (spB.length) levelGroup.add(new THREE.Mesh(mergeGeoList(spB), spineMatB));
    if (spC.length) levelGroup.add(new THREE.Mesh(mergeGeoList(spC), spineMatC));
    if (archBoxes.length) levelGroup.add(new THREE.Mesh(mergeGeoList(archBoxes), archiveBoxMat));
    colliders.push({ minX: shX - shW * 0.5, maxX: shX + shW * 0.5, minZ: shZ - shLen * 0.5, maxZ: shZ + shLen * 0.5 });
  } else {
    // Глава 2: 2 запорных вентиля в дальних северных залах (напротив лифта!)
    const valveCoords = [
      [1, 1, 'v1', 0, 0, -1.28],
      [11, 1, 'v2', 0, 0, -1.28],
    ];
    for (const [c, r, id, rotY, ox, oz] of valveCoords) {
      const wx = c * TILE + ox;
      const wz = r * TILE + oz;
      const v = createValveAssembly(wx, wz, propMats);
      v.group.rotation.y = rotY;
      levelGroup.add(v.group);
      colliders.push({ minX: wx - 0.26, maxX: wx + 0.26, minZ: wz - 0.26, maxZ: wz + 0.26 });

      const target = {
        type: 'valve',
        id,
        label: 'Сбросить давление',
        wheel: v.wheel,
        light: v.light,
        valveRed: v.valveRed,
        turned: false,
        turnProgress: 0,
        hitPos: new THREE.Vector3(wx, 1.32, wz),
        radius: 1.2,
      };
      valves.push(target);
      interactables.push(target);
    }

    createBatteryPickup(5, 4, 'b3', 0, 0, -1.18);
    createBatteryPickup(7, 9, 'b4', Math.PI, 0, 1.18);
    createNotePickup(3, 7, 'n3', false, 0, 0, -1.18);
  }

  // Лёгкий пул искр от повреждённого кабеля щитка (Глава 1)
  let sparks = null;
  if (stage === 1 && panelTarget) {
    const spMat = new THREE.SpriteMaterial({
      map: lightHaloTex,
      color: 0xffb866,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    officeDisposableMats.push(spMat);
    const items = [];
    const origin = new THREE.Vector3(panelTarget.hitPos.x + 0.36, 1.98, panelTarget.hitPos.z + 0.08);
    for (let i = 0; i < 8; i++) {
      const m = spMat.clone();
      officeDisposableMats.push(m);
      const sp = new THREE.Sprite(m);
      sp.scale.set(0.08, 0.08, 1);
      sp.visible = false;
      levelGroup.add(sp);
      items.push({ sp, mat: m, vx: 0, vy: 0, vz: 0, life: 0 });
    }
    sparks = { origin, items, timer: 1.6 };
  }

  return {
    stage,
    levelGroup,
    colliders,
    wallBoxes,
    physicsSpecs,
    puddles,
    drips,
    sparks,
    lamps,
    sensors,
    interactables,
    lockers,
    officeDoors,
    officeDeskLight,
    officeTerminal,
    disposableMats: [...Array.from(chippedMatCache.values()), lockerInnerMat, ...officeDisposableMats],
    patrolTiles,
    elevatorTarget,
    exitTarget,
    elevIndicatorMat,
    elevatorLamp: stage === 1 ? lamps[lamps.length - 1] : lamps[1],
    panelTarget,
    valves,
    spawnPlayer: stage === 1
      ? { x: 1 * TILE, z: 1 * TILE, yaw: -Math.PI * 0.5 }
      : { x: 11 * TILE, z: 9 * TILE, yaw: Math.PI * 0.5 },
    spawnEntity: stage === 1
      ? { x: 10 * TILE, z: 5 * TILE }
      : { x: 1 * TILE, z: 5 * TILE },
  };
}

import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise2D(size, seed) {
  const rand = mulberry32(seed);
  const mask = size - 1;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  return (u, v, octaves = 5, baseFreq = 4) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let freq = baseFreq;
    for (let o = 0; o < octaves; o++) {
      let fx = u * freq;
      let fy = v * freq;
      fx -= Math.floor(fx / size) * size;
      fy -= Math.floor(fy / size) * size;
      const xi = fx | 0;
      const yi = fy | 0;
      const tx = fx - xi;
      const ty = fy - yi;
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const x0 = xi & mask;
      const y0 = (yi & mask) * size;
      const x1 = (xi + 1) & mask;
      const y1 = ((yi + 1) & mask) * size;
      const a = grid[y0 + x0];
      const b = grid[y0 + x1];
      const c = grid[y1 + x0];
      const d = grid[y1 + x1];
      sum += ((a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return sum / norm;
  };
}

// Быстрый расчёт fBm-буфера 256x256 с билинейным сэмплингом для мгновенных 1024x1024 текстур
function buildFbmField(fieldSize, noiseFn, octaves = 5, baseFreq = 4, uScale = 1, vScale = 1, uOff = 0, vOff = 0) {
  const field = new Float32Array(fieldSize * fieldSize);
  const inv = 1 / fieldSize;
  for (let y = 0; y < fieldSize; y++) {
    const v = y * inv * vScale + vOff;
    const row = y * fieldSize;
    for (let x = 0; x < fieldSize; x++) {
      field[row + x] = noiseFn(x * inv * uScale + uOff, v, octaves, baseFreq);
    }
  }
  return field;
}

function configureTexture(canvas, isColor = true, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Быстрая генерация Normal Map (фильтр Собеля) с прямым доступом к строкам массива
function buildNormalCanvas(heightCanvas, strength = 2.6) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d');
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;
  const scale = strength / 255;

  for (let y = 0; y < h; y++) {
    const ym = (y === 0 ? h - 1 : y - 1) * w;
    const yc = y * w;
    const yp = (y === h - 1 ? 0 : y + 1) * w;

    for (let x = 0; x < w; x++) {
      const xm = x === 0 ? w - 1 : x - 1;
      const xp = x === w - 1 ? 0 : x + 1;

      const tl = src[(ym + xm) << 2];
      const t = src[(ym + x) << 2];
      const tr = src[(ym + xp) << 2];
      const l = src[(yc + xm) << 2];
      const r = src[(yc + xp) << 2];
      const bl = src[(yp + xm) << 2];
      const b = src[(yp + x) << 2];
      const br = src[(yp + xp) << 2];

      let nx = -((tr + 2 * r + br) - (tl + 2 * l + bl)) * scale;
      let ny = ((bl + 2 * b + br) - (tl + 2 * t + tr)) * scale;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + 1.0);
      nx *= invLen;
      ny *= invLen;

      const idx = (yc + x) << 2;
      dst[idx] = (nx * 127.5 + 127.5) | 0;
      dst[idx + 1] = (ny * 127.5 + 127.5) | 0;
      dst[idx + 2] = (invLen * 127.5 + 127.5) | 0;
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

// Реалистичные редкие трещины со сколом, пыльным краем и плавным затуханием к волосяному кончику
function drawBranchingCracks(actx, hctx, w, h, rand, count, maxAlpha = 0.55) {
  const drawCrack = (x0, y0, angle0, maxLen, startWidth, alpha, depth) => {
    const stepLen = 2.6;
    const steps = Math.max(8, Math.floor(maxLen / stepLen));
    const pts = [];
    let x = x0;
    let y = y0;
    let angle = angle0;
    let drift = (rand() - 0.5) * 0.08;

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      pts.push({ x, y, w: Math.max(0.25, startWidth * Math.pow(1 - t, 1.35)), t });
      // Естественное ломаное блуждание бетона с редкими угловыми изломами
      drift += (rand() - 0.5) * 0.05;
      drift *= 0.92;
      const kink = rand() < 0.045 ? (rand() - 0.5) * 0.72 : (rand() - 0.5) * 0.22;
      angle += drift + kink;
      x += Math.cos(angle) * (stepLen * (0.75 + rand() * 0.55));
      y += Math.sin(angle) * (stepLen * (0.75 + rand() * 0.55));

      if (depth === 0 && t > 0.16 && t < 0.72 && rand() < 0.018) {
        drawCrack(
          x,
          y,
          angle + (rand() < 0.5 ? 1 : -1) * (0.35 + rand() * 0.55),
          maxLen * (0.25 + rand() * 0.3),
          Math.max(0.45, startWidth * (1 - t) * 0.72),
          alpha * 0.78,
          1
        );
      }
    }

    // 1. Убрана белая фаска (под светом выглядела как нитка) — мягкий затемнённый скол вокруг щели
    actx.save();
    actx.lineCap = 'round';
    actx.lineJoin = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const fade = Math.sin((1 - p0.t) * Math.PI * 0.5);
      actx.strokeStyle = `rgba(18, 17, 15, ${(0.22 * fade).toFixed(3)})`;
      actx.lineWidth = p0.w * 2.2 + 0.6;
      actx.beginPath();
      actx.moveTo(p0.x, p0.y);
      actx.lineTo(p1.x, p1.y);
      actx.stroke();
    }
    actx.restore();

    // 2. Тёмная пыльная расщелина (глубина меняется по длине, не глухой чёрный фломастер)
    actx.save();
    actx.lineCap = 'round';
    actx.lineJoin = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const fade = Math.pow(1 - p0.t, 0.7);
      const jitterA = 0.65 + 0.35 * Math.sin(i * 0.7 + depth * 3);
      actx.strokeStyle = `rgba(26, 24, 20, ${(alpha * fade * jitterA).toFixed(3)})`;
      actx.lineWidth = p0.w;
      actx.beginPath();
      actx.moveTo(p0.x, p0.y);
      actx.lineTo(p1.x, p1.y);
      actx.stroke();
    }
    actx.restore();

    // 3. Карта высот: мягкий сколотый борт + узкая щель внутри (без белой «нитки» под светом)
    hctx.save();
    hctx.lineCap = 'round';
    hctx.lineJoin = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const fade = 1 - p0.t;
      hctx.strokeStyle = `rgba(18, 18, 18, ${(0.72 * fade).toFixed(3)})`;
      hctx.lineWidth = Math.max(0.5, p0.w * 1.05);
      hctx.beginPath();
      hctx.moveTo(p0.x, p0.y);
      hctx.lineTo(p1.x, p1.y);
      hctx.stroke();
    }
    hctx.restore();
  };

  for (let i = 0; i < count; i++) {
    // Начинаем трещины естественно от швов, краёв или углов плиты
    const edge = i % 3;
    const x0 = edge === 0 ? (rand() < 0.5 ? 512 : 8) : rand() * w;
    const y0 = edge === 1 ? (rand() < 0.5 ? 512 : 8) : rand() * h * 0.85;
    const baseAngle = edge === 0 ? (x0 < w * 0.5 ? 0 : Math.PI) + (rand() - 0.5) * 1.1 : Math.PI * 0.5 + (rand() - 0.5) * 1.2;
    drawCrack(x0, y0, baseAngle, 120 + rand() * 210, 1.35 + rand() * 1.25, 0.36 + rand() * maxAlpha, 0);
  }
}

function drawStains(ctx, w, h, rand, count, r, g, b, maxAlpha, verticalBias = 1) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 18 + rand() * (w * 0.12);
    const ry = (24 + rand() * (h * 0.2)) * verticalBias;
    const maxR = Math.max(rx, ry);
    const grad = ctx.createRadialGradient(x, y, 2, x, y, maxR);
    grad.addColorStop(0, `rgba(${r},${g},${b},${(0.14 + rand() * maxAlpha).toFixed(3)})`);
    grad.addColorStop(0.58, `rgba(${r},${g},${b},${(rand() * maxAlpha * 0.42).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx / maxR, ry / maxR);
    ctx.beginPath();
    ctx.arc(0, 0, maxR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Быстрая билинейная выборка из предрасчитанного поля шума (без ступенек 4x4!)
function sampleFieldBilinear(field, fieldSize, fx, fy) {
  const x0 = fx | 0;
  const y0 = fy | 0;
  const tx = fx - x0;
  const ty = fy - y0;
  const mask = fieldSize - 1;
  const x1 = (x0 + 1) & mask;
  const y1 = ((y0 + 1) & mask) * fieldSize;
  const row0 = (y0 & mask) * fieldSize;
  const a = field[row0 + (x0 & mask)];
  const b = field[row0 + x1];
  const c = field[y1 + (x0 & mask)];
  const d = field[y1 + x1];
  return (a + (b - a) * tx) + ((c + (d - c) * tx) - (a + (b - a) * tx)) * ty;
}

const _texCache = new Map();
function cached(key, factory) {
  if (!_texCache.has(key)) _texCache.set(key, factory());
  return _texCache.get(key);
}

export function createWallMaterials() {
  return cached('walls', _createWallMaterials);
}

function _createWallMaterials() {
  const size = 1024;
  const rand = mulberry32(4041);
  const fbm = makeNoise2D(128, 1337);
  const fbmFine = makeNoise2D(128, 9913);
  const fbmPeel = makeNoise2D(64, 3307);

  // Предрасчитанные поля шума 256x256 (в ~16 раз быстрее при сохранении резкости 1024x1024!)
  const fField = buildFbmField(256, fbm, 5, 4);
  const ffField = buildFbmField(256, fbmFine, 4, 16);
  const pField = buildFbmField(256, fbmPeel, 4, 5, 1, 1, 0.17, 0.09);

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');

  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    const isBase = v > 0.905;
    const isBaseRim = v > 0.905 && v <= 0.916;
    const isPaint = v > 0.565 && !isBase;
    const isStripe = v > 0.548 && v <= 0.565;
    const fy = y * 0.25;

    for (let x = 0; x < size; x++) {
      const fx = x * 0.25;
      const n = sampleFieldBilinear(fField, 256, fx, fy);
      const nf = sampleFieldBilinear(ffField, 256, fx, fy);
      const pVal = sampleFieldBilinear(pField, 256, fx, fy);
      const grain = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const micro = (grain - Math.floor(grain)) * 2 - 1;
      const idx = (y * size + x) * 4;

      // Старый грязный сырой бетон (приглушённый, без «белых» и «жёлтых» пересветов!)
      const smudge = 0.72 + 0.36 * n;
      let cr = (44 + n * 24 + nf * 14 + micro * 4) * smudge;
      let cg = (44 + n * 23 + nf * 13 + micro * 4) * smudge;
      let cb = (41 + n * 20 + nf * 11 + micro * 3) * smudge;
      let hv = 132 + n * 72 + nf * 36 + micro * 10;
      let rv = 218 + n * 24 - nf * 14;

      // Разделительная потёртая полоса
      if (isStripe) {
        if (pVal > 0.32) {
          cr = 30 + nf * 12 + micro * 3;
          cg = 29 + nf * 11 + micro * 3;
          cb = 26 + nf * 10 + micro * 2;
          hv = 158 + nf * 22;
          rv = 165 + nf * 34;
        }
      } else if (isPaint && !isBase) {
        const peelMask = pVal;
        const edgeBand = peelMask >= 0.34 && peelMask < 0.375;
        const peeled = peelMask < 0.34 || (v > 0.85 && n < 0.56);
        if (!peeled) {
          // Глухая выцветшая серо-болотная масляная краска с пятнами копоти
          cr = (36 + n * 18 + nf * 10 + micro * 3) * smudge;
          cg = (42 + n * 19 + nf * 11 + micro * 3) * smudge;
          cb = (36 + n * 15 + nf * 9 + micro * 2) * smudge;
          hv = 178 + nf * 22 + micro * 4;
          rv = 128 + n * 48 + (peelMask < 0.42 ? 32 : 0);
          if (edgeBand) {
            cr += 6; cg += 6; cb += 4;
            hv += 22;
          }
        } else {
          // Тёмный влажный бетон под облезлой краской + микротень сразу под кромкой скола
          const innerShadow = peelMask >= 0.305 && peelMask < 0.34;
          const shade = innerShadow ? 0.44 : 0.68;
          cr *= shade;
          cg *= shade;
          cb *= innerShadow ? 0.45 : 0.7;
          hv = 74 + nf * 38 + micro * 12;
          rv = 240;
        }
      } else if (isBase) {
        // Встроенный ржавый клёпаный металлический отбойник по низу стены (0 лишней геометрии)
        const rust = Math.max(0, Math.min(1, (n - 0.34) * 2.1 + nf * 0.35));
        cr = (26 + nf * 12) * (1 - rust) + (68 + nf * 22) * rust;
        cg = (26 + nf * 11) * (1 - rust) + (38 + nf * 14) * rust;
        cb = (24 + nf * 10) * (1 - rust) + (22 + nf * 10) * rust;
        hv = isBaseRim ? 214 + nf * 14 : 186 + nf * 24 - rust * 24;
        rv = 176 + rust * 58;
        if (isBaseRim) {
          cr += 10; cg += 8; cb += 6;
        }
      }

      // Более глубокое неравномерное старение к полу (сырость) и к потолку (копоть)
      const topAO = Math.min(1, v / 0.2);
      const botAO = Math.min(1, (1 - v) / 0.24);
      const grime = 0.42 + 0.58 * Math.min(topAO, botAO);
      cr *= grime; cg *= grime; cb *= grime;

      // Швы бетонных панелей, скошенная выкрошенная кромка и полоса сырости вдоль стыка
      const seamJit = (nf - 0.5) * 4.5;
      const seamDist = Math.min(x % 512, 512 - (x % 512)) + seamJit;
      const hSeamDist = Math.min(y % 512, 512 - (y % 512)) + seamJit * 0.6;
      if (seamDist < 22) {
        const sk = Math.max(0, seamDist / 22);
        const sAO = 0.68 + 0.32 * sk;
        cr *= sAO; cg *= sAO; cb *= sAO * 0.97;
      }
      if (seamDist < 6.5 || (v < 0.55 && hSeamDist < 4.5)) {
        const k = Math.max(0, Math.min(seamDist / 6.5, hSeamDist / 4.5));
        const dark = 0.34 + 0.66 * k;
        cr *= dark; cg *= dark; cb *= dark;
        hv *= 0.28 + 0.72 * k;
        rv = 244;
      }

      aImg.data[idx] = Math.max(0, Math.min(255, cr));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, cg));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, cb));
      aImg.data[idx + 3] = 255;

      const hClamped = Math.max(0, Math.min(255, hv));
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hClamped;
      hImg.data[idx + 3] = 255;

      const rClamped = Math.max(0, Math.min(255, rv));
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rClamped;
      rImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Проработанные анкерные болты / винты в стенах (шайба, шестигранник, шлиц, тень, ржавый подтёк)
  const screwCoords = [
    [128, 190], [384, 190], [640, 190], [896, 190],
    [128, 440], [384, 440], [640, 440], [896, 440],
    [128, 720], [384, 720], [640, 720], [896, 720],
    [256, 315], [768, 315], [256, 865], [768, 865],
  ];
  for (let i = 0; i < screwCoords.length; i++) {
    const [px, py] = screwCoords[i];
    const angle = rand() * Math.PI;
    const isHex = i % 3 === 0;

    // Ржавое кольцо вокруг крепёжного отверстия
    const rustRing = actx.createRadialGradient(px, py, 3, px, py, 19);
    rustRing.addColorStop(0, 'rgba(58, 30, 16, 0.58)');
    rustRing.addColorStop(0.55, 'rgba(66, 36, 18, 0.24)');
    rustRing.addColorStop(1, 'rgba(66, 36, 18, 0)');
    actx.fillStyle = rustRing;
    actx.beginPath();
    actx.arc(px, py, 19, 0, Math.PI * 2);
    actx.fill();

    // Выраженный вертикальный ржавый потёк
    const dripLen = 76 + rand() * 68;
    const dg = actx.createLinearGradient(0, py + 4, 0, py + dripLen);
    dg.addColorStop(0, 'rgba(72, 36, 17, 0.56)');
    dg.addColorStop(0.55, 'rgba(58, 30, 16, 0.24)');
    dg.addColorStop(1, 'rgba(58, 30, 16, 0)');
    actx.fillStyle = dg;
    actx.fillRect(px - 3, py + 4, 6, dripLen);

    // Контактная тень под шайбой
    actx.fillStyle = 'rgba(10, 9, 8, 0.72)';
    actx.beginPath();
    actx.arc(px + 1.5, py + 2.2, 9.5, 0, Math.PI * 2);
    actx.fill();

    // Стальная шайба (матовый окисленный металл, не светится в темноте!)
    const washG = actx.createLinearGradient(px - 8, py - 8, px + 8, py + 8);
    washG.addColorStop(0, '#3e3b36');
    washG.addColorStop(0.5, '#2b2925');
    washG.addColorStop(1, '#1a1917');
    actx.fillStyle = washG;
    actx.beginPath();
    actx.arc(px, py, 8.8, 0, Math.PI * 2);
    actx.fill();
    rctx.fillStyle = 'rgb(188, 188, 188)';
    rctx.beginPath();
    rctx.arc(px, py, 8.8, 0, Math.PI * 2);
    rctx.fill();

    // Выпуклая шайба в карте высот
    hctx.fillStyle = 'rgb(200, 200, 200)';
    hctx.beginPath();
    hctx.arc(px, py, 9, 0, Math.PI * 2);
    hctx.fill();

    // Головка винта или шестигранного болта
    actx.save();
    actx.translate(px, py);
    actx.rotate(angle);
    hctx.save();
    hctx.translate(px, py);
    hctx.rotate(angle);

    if (isHex) {
      actx.fillStyle = '#383530';
      actx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        if (k === 0) actx.moveTo(Math.cos(a) * 5.8, Math.sin(a) * 5.8);
        else actx.lineTo(Math.cos(a) * 5.8, Math.sin(a) * 5.8);
      }
      actx.closePath();
      actx.fill();
      actx.strokeStyle = 'rgba(18, 16, 14, 0.75)';
      actx.lineWidth = 1;
      actx.stroke();

      hctx.fillStyle = 'rgb(225, 225, 225)';
      hctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        if (k === 0) hctx.moveTo(Math.cos(a) * 5.8, Math.sin(a) * 5.8);
        else hctx.lineTo(Math.cos(a) * 5.8, Math.sin(a) * 5.8);
      }
      hctx.closePath();
      hctx.fill();
    } else {
      // Круглая шляпка со шлицем (прямым или крестовым)
      const headG = actx.createRadialGradient(-1.5, -1.5, 0.5, 0, 0, 6);
      headG.addColorStop(0, '#4a4741');
      headG.addColorStop(1, '#201e1c');
      actx.fillStyle = headG;
      actx.beginPath();
      actx.arc(0, 0, 5.8, 0, Math.PI * 2);
      actx.fill();
      hctx.fillStyle = 'rgb(222, 222, 222)';
      hctx.beginPath();
      hctx.arc(0, 0, 5.8, 0, Math.PI * 2);
      hctx.fill();

      // Шлиц (углубление в карте высот и тёмная прорезь на albedo)
      actx.fillStyle = 'rgba(14, 13, 12, 0.9)';
      hctx.fillStyle = 'rgb(28, 28, 28)';
      actx.fillRect(-4.6, -1.0, 9.2, 2.0);
      hctx.fillRect(-4.6, -1.0, 9.2, 2.0);
      if (i % 2 === 0) {
        actx.fillRect(-1.0, -4.6, 2.0, 9.2);
        hctx.fillRect(-1.0, -4.6, 2.0, 9.2);
      }
    }
    actx.restore();
    hctx.restore();
  }

  // Крупные вертикальные разводы сырости от потолка и заклёпки на нижнем металлическом отбойнике
  for (let i = 0; i < 20; i++) {
    const dx = rand() * size;
    const dw = 18 + rand() * 64;
    const dh = 140 + rand() * 290;
    const sg = actx.createLinearGradient(0, 0, 0, dh);
    sg.addColorStop(0, `rgba(18, 16, 13, ${(0.34 + rand() * 0.26).toFixed(2)})`);
    sg.addColorStop(0.65, `rgba(38, 28, 18, ${(0.12 + rand() * 0.14).toFixed(2)})`);
    sg.addColorStop(1, 'rgba(28, 22, 16, 0)');
    actx.fillStyle = sg;
    actx.fillRect(dx, 0, dw, dh);
  }
  // Ржавые потёки прямо вдоль вертикальных швов (x=0, 512) сверху до самого отбойника
  for (const sx of [0, 512]) {
    const sg = actx.createLinearGradient(sx, 0, sx, size * 0.92);
    sg.addColorStop(0, 'rgba(58, 30, 14, 0.42)');
    sg.addColorStop(0.55, 'rgba(42, 24, 14, 0.18)');
    sg.addColorStop(1, 'rgba(34, 20, 12, 0.28)');
    actx.fillStyle = sg;
    actx.fillRect(sx, 0, 14, size * 0.92);
    if (sx > 0) actx.fillRect(sx - 14, 0, 14, size * 0.92);
  }
  const baseRivetY = Math.round(size * 0.952);
  for (let rx = 44; rx < size; rx += 92) {
    actx.fillStyle = 'rgba(10, 9, 8, 0.65)';
    actx.beginPath(); actx.arc(rx + 1.5, baseRivetY + 2, 6.5, 0, Math.PI * 2); actx.fill();
    actx.fillStyle = '#3b2b20';
    actx.beginPath(); actx.arc(rx, baseRivetY, 6, 0, Math.PI * 2); actx.fill();
    actx.fillStyle = 'rgba(116, 78, 48, 0.35)';
    actx.beginPath(); actx.arc(rx - 1.5, baseRivetY - 1.5, 2.2, 0, Math.PI * 2); actx.fill();
    hctx.fillStyle = 'rgb(235,235,235)';
    hctx.beginPath(); hctx.arc(rx, baseRivetY, 6, 0, Math.PI * 2); hctx.fill();
  }

  // Мягкая сырость, плесень, высолы и редкие трещины (без прямоугольных чиркашей!)
  drawStains(actx, size, size, rand, 28, 22, 20, 17, 0.36, 1.8);
  drawStains(actx, size, size, rand, 18, 72, 40, 19, 0.28, 1.9);
  drawStains(actx, size, size, rand, 12, 28, 38, 25, 0.24, 1.2);
  drawStains(actx, size, size, rand, 10, 132, 128, 118, 0.13, 1.3);
  drawStains(rctx, size, size, rand, 16, 48, 48, 48, 0.42, 1.4);
  drawBranchingCracks(actx, hctx, size, size, rand, 3, 0.46);

  const normalCanvas = buildNormalCanvas(height, 3.1);

  const wallMat = new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(normalCanvas, false, 1, 1),
    normalScale: new THREE.Vector2(1.05, 1.05),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.94,
    metalness: 0.04,
  });

  // Реалистичный выцветший советский промышленный трафарет (с перемычками, потёртостями и перекосом)
  const decalCanvas = document.createElement('canvas');
  decalCanvas.width = decalCanvas.height = size;
  const dctx = decalCanvas.getContext('2d');
  dctx.drawImage(albedo, 0, 0);

  const stencilLayer = document.createElement('canvas');
  stencilLayer.width = stencilLayer.height = size;
  const sctx = stencilLayer.getContext('2d');

  sctx.save();
  sctx.translate(size * 0.5, size * 0.36);
  sctx.rotate(-0.022); // лёгкий кривой прижим трафарета рабочим

  // Приглушённая облупленная охристо-серая краска (не яркая цифровая печать)
  sctx.fillStyle = 'rgba(148, 132, 92, 0.72)';
  sctx.font = 'bold 112px "Courier New", Consolas, monospace';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';
  sctx.fillText('Б-4', 0, -18);

  sctx.fillStyle = 'rgba(132, 122, 102, 0.65)';
  sctx.font = 'bold 38px "Courier New", Consolas, monospace';
  sctx.fillText('сек. II', 0, 56);

  // Тонкая потёртая черта и стрелка-трафарет
  sctx.fillStyle = 'rgba(118, 52, 42, 0.58)';
  sctx.fillRect(-130, 22, 260, 7);

  // Вырезаем характерные перемычки трафарета, чтобы буквы читались как настоящая трафаретная маска
  sctx.globalCompositeOperation = 'destination-out';
  sctx.fillStyle = 'rgba(0,0,0,1)';
  sctx.fillRect(-122, -78, 8, 140);
  sctx.fillRect(-52, -78, 7, 140);
  sctx.fillRect(36, -78, 8, 140);
  sctx.fillRect(102, -78, 6, 140);
  sctx.fillRect(-170, -24, 340, 5);

  // Истирание краски шумом (проплешины от времени и сырости)
  for (let i = 0; i < 650; i++) {
    const px = (rand() - 0.5) * 340;
    const py = (rand() - 0.5) * 180;
    const r = 1 + rand() * 5.5;
    sctx.globalAlpha = 0.25 + rand() * 0.65;
    sctx.beginPath();
    sctx.arc(px, py, r, 0, Math.PI * 2);
    sctx.fill();
  }
  sctx.restore();

  // Лёгкий потёк краски вниз от букв
  sctx.save();
  for (const dx of [-88, -14, 62]) {
    const dg = sctx.createLinearGradient(0, size * 0.37, 0, size * 0.48);
    dg.addColorStop(0, 'rgba(130, 114, 78, 0.32)');
    dg.addColorStop(1, 'rgba(130, 114, 78, 0)');
    sctx.fillStyle = dg;
    sctx.fillRect(size * 0.5 + dx, size * 0.37, 3 + rand() * 4, size * 0.11);
  }
  sctx.restore();

  dctx.save();
  dctx.globalAlpha = 0.78;
  dctx.drawImage(stencilLayer, 0, 0);
  dctx.restore();
  drawStains(dctx, size, size, rand, 10, 22, 20, 17, 0.28, 1.5);

  const wallStencilMat = new THREE.MeshStandardMaterial({
    map: configureTexture(decalCanvas, true, 1, 1),
    normalMap: wallMat.normalMap,
    normalScale: wallMat.normalScale,
    roughnessMap: wallMat.roughnessMap,
    roughness: 0.94,
    metalness: 0.04,
  });

  // Вторая вариация стены: сдвиг по X + сплошная перекраска нижней панели (убирает повтор скола!)
  const altCanvas = document.createElement('canvas');
  altCanvas.width = altCanvas.height = size;
  const altCtx = altCanvas.getContext('2d');
  const shiftX = Math.round(size * 0.44);
  altCtx.drawImage(albedo, shiftX, 0, size - shiftX, size, 0, 0, size - shiftX, size);
  altCtx.drawImage(albedo, 0, 0, shiftX, size, size - shiftX, 0, shiftX, size);
  altCtx.fillStyle = 'rgba(34, 40, 34, 0.92)';
  altCtx.fillRect(0, size * 0.566, size, size * 0.338);
  drawStains(altCtx, size, size, rand, 24, 24, 26, 22, 0.38, 1.6);
  drawStains(altCtx, size, size, rand, 16, 62, 34, 17, 0.28, 1.8);

  const wallAltMat = new THREE.MeshStandardMaterial({
    map: configureTexture(altCanvas, true, 1, 1),
    normalMap: wallMat.normalMap,
    normalScale: new THREE.Vector2(0.62, 0.62),
    roughnessMap: wallMat.roughnessMap,
    roughness: 0.94,
    metalness: 0.04,
  });

  // Третья чистая вариация (ровная грязно-болотная панель без повторяющейся дыры)
  const cleanCanvas = document.createElement('canvas');
  cleanCanvas.width = cleanCanvas.height = size;
  const cleanCtx = cleanCanvas.getContext('2d');
  cleanCtx.drawImage(albedo, 0, 0);
  cleanCtx.fillStyle = 'rgba(30, 34, 29, 0.82)';
  cleanCtx.fillRect(0, size * 0.568, size, size * 0.35);
  drawStains(cleanCtx, size, size, rand, 24, 34, 38, 32, 0.28, 1.4);
  drawStains(cleanCtx, size, size, rand, 14, 16, 15, 13, 0.36, 1.2);
  const wallCleanMat = new THREE.MeshStandardMaterial({
    map: configureTexture(cleanCanvas, true, 1, 1),
    normalMap: wallMat.normalMap,
    normalScale: wallMat.normalScale,
    roughnessMap: wallMat.roughnessMap,
    roughness: 0.94,
    metalness: 0.04,
  });

  return { wallMat, wallAltMat, wallCleanMat, wallStencilMat };
}

// Внутренние стены офиса дежурного: выцветшие советские обои сверху, оливковая масляная панель снизу (без бетонных болтов!)
export function createOfficeWallMaterial() {
  return cached('officeWall', () => {
    const s = 512;
    const rand = mulberry32(6197);
    const a = document.createElement('canvas');
    const h = document.createElement('canvas');
    const r = document.createElement('canvas');
    a.width = h.width = r.width = s;
    a.height = h.height = r.height = s;
    const actx = a.getContext('2d');
    const hctx = h.getContext('2d');
    const rctx = r.getContext('2d');

    // Верх: выцветшая серо-бежевая штукатурка/обои с вертикальными швами полотен
    actx.fillStyle = '#5a584d';
    actx.fillRect(0, 0, s, s * 0.62);
    hctx.fillStyle = '#888888';
    hctx.fillRect(0, 0, s, s);
    rctx.fillStyle = '#e8e8e8';
    rctx.fillRect(0, 0, s, s * 0.62);

    // Вертикальные полоски/стыки обоев
    for (let x = 0; x < s; x += 64) {
      actx.fillStyle = 'rgba(28, 26, 22, 0.14)';
      actx.fillRect(x, 0, 2, s * 0.62);
      hctx.fillStyle = '#6c6c6c';
      hctx.fillRect(x, 0, 2, s * 0.62);
    }
    for (let x = 16; x < s; x += 32) {
      actx.fillStyle = 'rgba(110, 106, 92, 0.08)';
      actx.fillRect(x, 0, 12, s * 0.62);
    }
    // Низ: советская полуматовая оливково-зелёная масляная панель
    actx.fillStyle = '#334036';
    actx.fillRect(0, s * 0.62, s, s * 0.38);
    rctx.fillStyle = '#a8a8a8';
    rctx.fillRect(0, s * 0.62, s, s * 0.38);
    // Узкий крашеный деревянный бордюр-молдинг
    actx.fillStyle = '#2b241c';
    actx.fillRect(0, s * 0.605, s, 10);
    actx.fillStyle = '#4e4233';
    actx.fillRect(0, s * 0.605, s, 3);
    hctx.fillStyle = '#d4d4d4';
    hctx.fillRect(0, s * 0.605, s, 10);

    // Подтёки от потолка и потёртости у плинтуса
    const topGrad = actx.createLinearGradient(0, 0, 0, s * 0.34);
    topGrad.addColorStop(0, 'rgba(18, 16, 12, 0.72)');
    topGrad.addColorStop(0.6, 'rgba(34, 24, 15, 0.28)');
    topGrad.addColorStop(1, 'rgba(18, 17, 14, 0)');
    actx.fillStyle = topGrad;
    actx.fillRect(0, 0, s, s * 0.34);
    // Бурые потёки протечки и отслоившиеся пятна на масляной панели
    for (let i = 0; i < 14; i++) {
      const dx = rand() * s;
      const dw = 14 + rand() * 44;
      const dh = 90 + rand() * 210;
      const dg = actx.createLinearGradient(0, 0, 0, dh);
      dg.addColorStop(0, `rgba(40, 26, 14, ${(0.38 + rand() * 0.24).toFixed(2)})`);
      dg.addColorStop(1, 'rgba(40, 26, 14, 0)');
      actx.fillStyle = dg;
      actx.fillRect(dx, 0, dw, dh);
    }
    drawStains(actx, s, s, rand, 36, 28, 24, 18, 0.36, 2.0);
    drawStains(actx, s, s, rand, 18, 56, 34, 16, 0.26, 1.5);
    drawStains(actx, s, s, rand, 16, 18, 18, 14, 0.42, 1.3);
    // Грязь и потёртости у самого пола
    const botGrad = actx.createLinearGradient(0, s * 0.78, 0, s);
    botGrad.addColorStop(0, 'rgba(14, 13, 10, 0)');
    botGrad.addColorStop(1, 'rgba(14, 12, 9, 0.62)');
    actx.fillStyle = botGrad;
    actx.fillRect(0, s * 0.78, s, s * 0.22);

    // Мелкая зернистость штукатурки/бумаги (без «пупырей» под косым светом)
    for (let i = 0; i < 3200; i++) {
      const gx = rand() * s;
      const gy = rand() * s;
      const v = rand() < 0.5 ? 255 : 0;
      actx.fillStyle = `rgba(${v},${v},${v},0.022)`;
      actx.fillRect(gx, gy, 2, 2);
      hctx.fillStyle = `rgba(${v},${v},${v},0.028)`;
      hctx.fillRect(gx, gy, 2, 2);
    }

    return new THREE.MeshStandardMaterial({
      map: configureTexture(a, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(h, 1.15), false, 1, 1),
      normalScale: new THREE.Vector2(0.28, 0.28),
      roughnessMap: configureTexture(r, false, 1, 1),
      roughness: 0.94,
      metalness: 0.02,
      envMapIntensity: 0.12,
    });
  });
}

// Старый потёртый линолеум/плитка в Офисе 104
export function createOfficeFloorMaterial() {
  return cached('officeFloor', () => {
    const s = 512;
    const rand = mulberry32(6247);
    const a = document.createElement('canvas');
    const h = document.createElement('canvas');
    const r = document.createElement('canvas');
    a.width = h.width = r.width = s;
    a.height = h.height = r.height = s;
    const actx = a.getContext('2d');
    const hctx = h.getContext('2d');
    const rctx = r.getContext('2d');
    const tile = 64;
    hctx.fillStyle = '#909090';
    hctx.fillRect(0, 0, s, s);
    rctx.fillStyle = '#b4b4b4';
    rctx.fillRect(0, 0, s, s);
    for (let ry = 0; ry < s / tile; ry++) {
      for (let rx = 0; rx < s / tile; rx++) {
        const dark = (rx + ry) % 2 === 0;
        const j = Math.floor((rand() - 0.5) * 10);
        actx.fillStyle = dark ? `rgb(${56 + j},${52 + j},${44 + j})` : `rgb(${84 + j},${76 + j},${62 + j})`;
        actx.fillRect(rx * tile, ry * tile, tile, tile);
        actx.strokeStyle = 'rgba(20, 18, 15, 0.55)';
        actx.lineWidth = 1.5;
        actx.strokeRect(rx * tile, ry * tile, tile, tile);
        hctx.strokeStyle = '#404040';
        hctx.strokeRect(rx * tile, ry * tile, tile, tile);
      }
    }
    // Потёртые круги от стула, грязь с ботинок, пятна ржавчины и сколы на старом линолеуме
    drawStains(actx, s, s, rand, 38, 20, 18, 14, 0.44, 1.0);
    drawStains(actx, s, s, rand, 16, 56, 36, 18, 0.24, 1.2);
    drawBranchingCracks(actx, hctx, s, s, rand, 2, 0.34);
    for (let i = 0; i < 110; i++) {
      actx.strokeStyle = `rgba(24,22,18,${(0.14 + rand() * 0.20).toFixed(2)})`;
      actx.lineWidth = 1 + rand() * 0.8;
      const sx = rand() * s;
      const sy = rand() * s;
      actx.beginPath();
      actx.moveTo(sx, sy);
      actx.lineTo(sx + (rand() - 0.5) * 44, sy + (rand() - 0.5) * 30);
      actx.stroke();
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(a, true, 3, 1),
      normalMap: configureTexture(buildNormalCanvas(h, 1.8), false, 3, 1),
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughnessMap: configureTexture(r, false, 3, 1),
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.16,
    });
  });
}

// Пробковая доска объявлений в офисе дежурного (детализированная, матовая, без пластикового блика)
export function createNoticeBoardMaterial() {
  return cached('noticeBoard', () => {
    const w = 512;
    const h = 384;
    const rand = mulberry32(7129);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = w;
    c.height = hc.height = h;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');

    ctx.fillStyle = '#4c3826';
    ctx.fillRect(0, 0, w, h);
    hctx.fillStyle = '#707070';
    hctx.fillRect(0, 0, w, h);
    // Мелкая натуральная пробка + следы от старых кнопок
    for (let i = 0; i < 2400; i++) {
      const shade = 52 + Math.floor(rand() * 44);
      ctx.fillStyle = `rgba(${shade + 18}, ${shade - 2}, ${shade - 22}, 0.42)`;
      const px = rand() * w;
      const py = rand() * h;
      const sz = 1 + rand() * 3.5;
      ctx.fillRect(px, py, sz, sz * 0.8);
      hctx.fillStyle = `rgba(${90 + Math.floor(rand() * 80)},${90 + Math.floor(rand() * 80)},${90 + Math.floor(rand() * 80)},0.4)`;
      hctx.fillRect(px, py, sz, sz);
    }
    // Виньетка потёртости по краям доски
    const edge = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.65);
    edge.addColorStop(0, 'rgba(0,0,0,0)');
    edge.addColorStop(1, 'rgba(18,12,8,0.52)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);

    const pin = (px, py, col = '#6f2620') => {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath(); ctx.arc(px + 2, py + 2, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(220,200,190,0.28)';
      ctx.beginPath(); ctx.arc(px - 1.3, py - 1.3, 1.5, 0, Math.PI * 2); ctx.fill();
      hctx.fillStyle = '#f0f0f0';
      hctx.beginPath(); hctx.arc(px, py, 4.5, 0, Math.PI * 2); hctx.fill();
    };
    const drawSheet = (sx, sy, sw, sh, rot, col, fn) => {
      ctx.save();
      ctx.translate(sx + sw * 0.5, sy + sh * 0.5);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fillRect(-sw * 0.5 + 3, -sh * 0.5 + 4, sw, sh);
      ctx.fillStyle = col;
      ctx.fillRect(-sw * 0.5, -sh * 0.5, sw, sh);
      ctx.strokeStyle = 'rgba(60,52,40,0.28)';
      ctx.strokeRect(-sw * 0.5, -sh * 0.5, sw, sh);
      fn(sw, sh);
      ctx.restore();
    };

    // Лист 1: План-схема секции с красной обводкой комнаты 104
    drawSheet(24, 26, 178, 152, -0.04, '#b5ac92', (sw, sh) => {
      ctx.strokeStyle = 'rgba(42,46,42,0.45)';
      ctx.lineWidth = 1.5;
      for (let gx = -sw * 0.4; gx <= sw * 0.4; gx += 22) {
        ctx.beginPath(); ctx.moveTo(gx, -sh * 0.3); ctx.lineTo(gx, sh * 0.38); ctx.stroke();
      }
      ctx.strokeRect(-sw * 0.38, -sh * 0.28, sw * 0.76, sh * 0.62);
      ctx.strokeStyle = 'rgba(130,36,30,0.78)';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(sw * 0.08, -sh * 0.22, 42, 34);
      ctx.fillStyle = '#332d25';
      ctx.font = 'bold 11px "Courier New", monospace';
      ctx.fillText('СХЕМА · Б-4', -sw * 0.38, -sh * 0.36);
      pin(0, -sh * 0.42, '#5a6266');
    });

    // Лист 2: График дежурств
    drawSheet(222, 22, 134, 172, 0.03, '#a99f86', (sw, sh) => {
      ctx.fillStyle = '#2d2820';
      ctx.font = 'bold 10px "Courier New", monospace';
      ctx.fillText('ДЕЖУРСТВА', -sw * 0.36, -sh * 0.36);
      for (let ly = -sh * 0.26; ly < sh * 0.38; ly += 14) {
        ctx.fillStyle = 'rgba(38,34,28,0.48)';
        ctx.fillRect(-sw * 0.4, ly, sw * 0.8, 1.5);
        ctx.fillRect(-sw * 0.38, ly + 4, sw * (0.28 + rand() * 0.38), 3);
      }
      ctx.strokeStyle = 'rgba(120,38,34,0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(24, 34, 18, 0, Math.PI * 2); ctx.stroke();
      pin(0, -sh * 0.44, '#6f2620');
    });

    // Лист 3: Оборванный бланк приказа + скотч
    drawSheet(372, 38, 114, 148, -0.07, '#9e9f91', (sw, sh) => {
      ctx.fillStyle = '#2a2a24';
      ctx.font = 'bold 10px "Courier New", monospace';
      ctx.fillText('ПРИКАЗ №14', -sw * 0.38, -sh * 0.34);
      ctx.fillStyle = 'rgba(38,36,30,0.52)';
      for (let ly = -sh * 0.2; ly < sh * 0.36; ly += 12) {
        ctx.fillRect(-sw * 0.38, ly, sw * (0.45 + rand() * 0.3), 2.5);
      }
      ctx.fillStyle = 'rgba(195,185,140,0.45)';
      ctx.fillRect(-20, -sh * 0.56, 42, 16);
      pin(-32, -sh * 0.42, '#6f5c2a');
    });

    // Лист 4: Записка от руки снизу слева
    drawSheet(54, 198, 162, 134, 0.05, '#b6ab8e', (sw, sh) => {
      ctx.fillStyle = '#6c2420';
      ctx.font = 'bold 13px "Courier New", monospace';
      ctx.fillText('ДВЕРЬ ДЕРЖАТЬ', -sw * 0.4, -18);
      ctx.fillText('ЗАКРЫТОЙ', -sw * 0.32, 4);
      ctx.fillStyle = 'rgba(36,32,26,0.55)';
      ctx.fillRect(-sw * 0.36, 22, sw * 0.68, 2);
      ctx.fillRect(-sw * 0.36, 36, sw * 0.5, 2);
      pin(0, -sh * 0.41, '#6f2620');
    });

    // Лист 5: Журнал смен + стикер
    drawSheet(246, 214, 196, 132, -0.02, '#a39982', (sw, sh) => {
      ctx.fillStyle = 'rgba(42,38,30,0.52)';
      for (let ly = -sh * 0.34; ly < sh * 0.38; ly += 13) {
        ctx.fillRect(-sw * 0.42, ly, sw * (0.5 + rand() * 0.32), 2);
      }
      ctx.fillStyle = '#b99f54';
      ctx.fillRect(28, 6, 54, 48);
      ctx.fillStyle = '#2d2820';
      ctx.font = 'bold 10px "Courier New", monospace';
      ctx.fillText('03:47', 38, 30);
      pin(-sw * 0.36, -sh * 0.4, '#5a6266');
      pin(sw * 0.36, -sh * 0.38, '#5a6266');
    });

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.0), false, 1, 1),
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.05,
    });
  });
}

// Настенные часы в офисе (стрелки застыли на 03:47)
export function createClockFaceMaterial() {
  return cached('clockFace', () => {
    const s = 256;
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const ctx = c.getContext('2d');
    const cx = s * 0.5;
    const cy = s * 0.5;
    ctx.fillStyle = '#a9a28d';
    ctx.beginPath(); ctx.arc(cx, cy, cx - 4, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createRadialGradient(cx, cy, 40, cx, cy, cx);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(30,26,20,0.45)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, cx - 4, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 5 === 0;
      const r0 = major ? cx - 34 : cx - 22;
      ctx.strokeStyle = '#1e1c18';
      ctx.lineWidth = major ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * (cx - 12), cy + Math.sin(ang) * (cx - 12));
      ctx.stroke();
    }
    // 03:47
    const drawHand = (ang, len, w, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.stroke();
    };
    drawHand((3.78 / 12) * Math.PI * 2 - Math.PI * 0.5, 58, 7, '#1a1814');
    drawHand((47 / 60) * Math.PI * 2 - Math.PI * 0.5, 84, 4.5, '#1a1814');
    drawHand((12 / 60) * Math.PI * 2 - Math.PI * 0.5, 92, 2, '#6a2620');
    ctx.fillStyle = '#1a1814';
    ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.42,
      metalness: 0.05,
    });
  });
}

// Потухший пыльный ЭЛТ-экран на столе дежурного (locked / unlocked)
export function createMonitorScreenMaterial(unlocked = false) {
  return cached(unlocked ? 'monitorScreen_unlocked' : 'monitorScreen_locked', () => {
    const w = 256;
    const h = 192;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.65);
    g.addColorStop(0, unlocked ? '#131d15' : '#191412');
    g.addColorStop(1, '#080b09');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Сканлайны
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
    ctx.fillStyle = unlocked ? 'rgba(104, 148, 102, 0.62)' : 'rgba(148, 106, 78, 0.62)';
    ctx.font = 'bold 14px "Courier New", monospace';
    ctx.fillText('БЛОК 4 · ОФИС 104', 20, 36);
    if (unlocked) {
      ctx.fillText('БЛОКИРОВКА: СНЯТА', 20, 68);
      ctx.fillText('ЩИТОК ЛИФТА: ГОТОВ', 20, 96);
      ctx.fillText('СВЯЗЬ: ПОМЕХИ', 20, 124);
    } else {
      ctx.fillText('ПИТАНИЕ: БЛОК.', 20, 68);
      ctx.fillText('ЩИТОК: ОТКЛЮЧЁН', 20, 96);
      ctx.fillText('[E] СНЯТЬ БЛОК.', 20, 124);
    }
    ctx.fillStyle = unlocked ? 'rgba(110, 152, 108, 0.56)' : 'rgba(154, 114, 82, 0.5)';
    ctx.fillRect(20, 142, 10, 14);
    const monTex = configureTexture(c, true, 1, 1);
    return new THREE.MeshStandardMaterial({
      map: monTex,
      emissive: new THREE.Color(unlocked ? 0x2a4628 : 0x3b261b),
      emissiveMap: monTex,
      emissiveIntensity: 0.78,
      roughness: 0.25,
      metalness: 0.2,
    });
  });
}

// Старая офисная клавиатура с реальной сеткой клавиш и рельефом
export function createKeyboardMaterial() {
  return cached('keyboardTop', () => {
    const w = 512;
    const h = 192;
    const rand = mulberry32(8831);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = w;
    c.height = hc.height = h;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');

    // Утопленная тёмная подложка под клавишами
    ctx.fillStyle = '#2e2b25';
    ctx.fillRect(0, 0, w, h);
    hctx.fillStyle = '#383838';
    hctx.fillRect(0, 0, w, h);

    // Светлая бежевая рамка корпуса
    ctx.strokeStyle = '#6c6556';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    hctx.strokeStyle = '#c8c8c8';
    hctx.lineWidth = 10;
    hctx.strokeRect(5, 5, w - 10, h - 10);

    const drawKey = (x, y, kw, kh, darker = false) => {
      const tint = Math.floor((rand() - 0.5) * 14);
      const base = darker ? 72 : 108;
      ctx.fillStyle = `rgb(${base + tint},${base - 4 + tint},${base - 14 + tint})`;
      ctx.fillRect(x + 2, y + 2, kw - 4, kh - 4);
      // Фаска сверху
      ctx.fillStyle = darker ? 'rgba(130,124,112,0.22)' : 'rgba(182,174,154,0.34)';
      ctx.fillRect(x + 3, y + 3, kw - 6, 4);
      // Тёмный низ клавиши
      ctx.fillStyle = 'rgba(20,18,15,0.45)';
      ctx.fillRect(x + 2, y + kh - 5, kw - 4, 3);
      // Едва заметная буква
      if (kw < 80) {
        ctx.fillStyle = 'rgba(28,26,22,0.55)';
        ctx.fillRect(x + 7, y + 9, Math.min(10, kw - 14), 2.5);
      }
      hctx.fillStyle = '#dcdcdc';
      hctx.fillRect(x + 3, y + 3, kw - 6, kh - 6);
    };

    // Верхний ряд F1-F12
    drawKey(16, 16, 26, 24, true);
    for (let i = 0; i < 4; i++) drawKey(58 + i * 27, 16, 26, 24);
    for (let i = 0; i < 4; i++) drawKey(174 + i * 27, 16, 26, 24);
    for (let i = 0; i < 4; i++) drawKey(290 + i * 27, 16, 26, 24);
    // Индикаторы светодиодов над NumPad
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 0 ? '#3a4a36' : '#262420';
      ctx.fillRect(424 + i * 22, 22, 10, 5);
    }
    // Основной алфавитный блок (4 ряда)
    const rows = [
      { y: 48, xs: [16, 43, 70, 97, 124, 151, 178, 205, 232, 259, 286, 313, 340], lastW: 52 },
      { y: 76, xs: [16, 56, 83, 110, 137, 164, 191, 218, 245, 272, 299, 326, 353], firstW: 38, lastW: 39 },
      { y: 104, xs: [16, 62, 89, 116, 143, 170, 197, 224, 251, 278, 305, 332], firstW: 44, lastW: 60 },
      { y: 132, xs: [16, 70, 97, 124, 151, 178, 205, 232, 259, 286, 313, 340], firstW: 52, lastW: 52 },
    ];
    rows.forEach((row) => {
      row.xs.forEach((kx, i) => {
        const kw = i === 0 && row.firstW ? row.firstW : i === row.xs.length - 1 && row.lastW ? row.lastW : 26;
        drawKey(kx, row.y, kw, 27, i === 0 || i === row.xs.length - 1);
      });
    });
    // Нижний ряд с длинным пробелом
    drawKey(16, 160, 38, 24, true);
    drawKey(56, 160, 34, 24, true);
    drawKey(92, 160, 174, 24, false); // Space
    drawKey(268, 160, 34, 24, true);
    drawKey(304, 160, 36, 24, true);
    drawKey(342, 160, 50, 24, true);
    // NumPad справа
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 4; col++) {
        drawKey(404 + col * 24, 48 + r * 27, 23, 25, col === 3 || r === 0);
      }
    }

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.72,
      metalness: 0.08,
    });
  });
}

// Корешок архивной папки-скоросшивателя с этикеткой, номером дела и металлическим кольцом
export function createBinderSpineMaterial(tintHex = '#4b3f30', key = 'a') {
  return cached(`binderSpine_${key}`, () => {
    const w = 96;
    const h = 384;
    const rand = mulberry32(4300 + key.charCodeAt(0) * 19);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = w;
    c.height = hc.height = h;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = tintHex;
    ctx.fillRect(0, 0, w, h);
    hctx.fillStyle = '#909090';
    hctx.fillRect(0, 0, w, h);
    // Потёртая картонка по краям корешка
    ctx.fillStyle = 'rgba(20,16,12,0.34)';
    ctx.fillRect(0, 0, 8, h);
    ctx.fillRect(w - 8, 0, 8, h);
    ctx.fillStyle = 'rgba(180,170,150,0.12)';
    ctx.fillRect(10, 0, 3, h);
    // Кармашек-этикетка сверху
    ctx.fillStyle = '#a89f86';
    ctx.fillRect(14, 48, w - 28, 128);
    ctx.strokeStyle = 'rgba(32,28,22,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 48, w - 28, 128);
    hctx.fillStyle = '#c8c8c8';
    hctx.fillRect(14, 48, w - 28, 128);
    // Полосы и штамп дела
    ctx.fillStyle = '#25221c';
    ctx.fillRect(22, 66, w - 44, 5);
    ctx.fillStyle = 'rgba(38,34,28,0.62)';
    for (let ly = 86; ly < 156; ly += 14) {
      ctx.fillRect(22, ly, 24 + rand() * 26, 4);
    }
    // Нижняя тёмная полоса-усилитель
    ctx.fillStyle = 'rgba(18,16,14,0.42)';
    ctx.fillRect(0, 212, w, 18);
    // Металлическое отверстие-люверс для пальца
    ctx.fillStyle = '#181614';
    ctx.beginPath(); ctx.arc(w * 0.5, h - 68, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6f6c62';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(w * 0.5, h - 68, 16, 0, Math.PI * 2); ctx.stroke();
    hctx.fillStyle = '#202020';
    hctx.beginPath(); hctx.arc(w * 0.5, h - 68, 14, 0, Math.PI * 2); hctx.fill();
    drawStains(ctx, w, h, rand, 12, 24, 20, 14, 0.28, 1.5);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 1.8), false, 1, 1),
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughness: 0.90,
      metalness: 0.04,
    });
  });
}

// Обложка красной картонной папки «Журнал Б-4» на столе
export function createFolderCoverMaterial() {
  return cached('folderCover', () => {
    const w = 256;
    const h = 320;
    const rand = mulberry32(7411);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#583430';
    ctx.fillRect(0, 0, w, h);
    drawStains(ctx, w, h, rand, 18, 22, 14, 12, 0.34, 1.2);
    // Тёмный тканевый корешок слева
    ctx.fillStyle = '#2e1d1b';
    ctx.fillRect(0, 0, 28, h);
    // Потёртая рамка
    ctx.strokeStyle = 'rgba(180,150,130,0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 18, w - 50, h - 36);
    // Бумажная этикетка по центру
    ctx.fillStyle = '#aba188';
    ctx.fillRect(62, 68, 144, 72);
    ctx.strokeStyle = '#3b3226';
    ctx.lineWidth = 2;
    ctx.strokeRect(62, 68, 144, 72);
    ctx.fillStyle = '#26211a';
    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ЖУРНАЛ', 134, 96);
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.fillText('БЛОК 4 · 104', 134, 120);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.90,
      metalness: 0.02,
    });
  });
}

// Ребристый грязный резиново-ворсовый коврик у порога офиса
export function createDoorMatMaterial() {
  return cached('doorMat', () => {
    const w = 256;
    const h = 160;
    const rand = mulberry32(9127);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = w;
    c.height = hc.height = h;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#25211c';
    ctx.fillRect(0, 0, w, h);
    hctx.fillStyle = '#606060';
    hctx.fillRect(0, 0, w, h);
    // Окантовка по периметру
    ctx.strokeStyle = '#181613';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    hctx.strokeStyle = '#c8c8c8';
    hctx.lineWidth = 12;
    hctx.strokeRect(6, 6, w - 12, h - 12);
    // Поперечные резиновые рёбра, забитые грязью
    for (let y = 18; y < h - 18; y += 8) {
      const wear = 0.6 + 0.4 * Math.abs((y - h * 0.5) / (h * 0.5));
      const tone = Math.round(32 + rand() * 14);
      ctx.fillStyle = `rgb(${tone + 4},${tone},${tone - 4})`;
      ctx.fillRect(16, y, w - 32, 4);
      hctx.fillStyle = `rgb(${Math.round(160 * wear + 60)},${Math.round(160 * wear + 60)},${Math.round(160 * wear + 60)})`;
      hctx.fillRect(16, y, w - 32, 4);
    }
    // Вытоптанное грязное пятно по центру и песок
    drawStains(ctx, w, h, rand, 18, 42, 34, 24, 0.36, 0.8);
    drawStains(ctx, w, h, rand, 12, 16, 14, 12, 0.44, 0.9);
    for (let i = 0; i < 420; i++) {
      const s = 48 + Math.floor(rand() * 44);
      ctx.fillStyle = `rgba(${s + 8},${s},${s - 10},0.28)`;
      ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2);
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.4), false, 1, 1),
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.08,
    });
  });
}

// Архивная картонная коробка (гофрокартон, скотч, наклейка, прорезь-ручка)
export function createArchiveBoxMaterial() {
  return cached('archiveBox', () => {
    const s = 256;
    const rand = mulberry32(9311);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = s;
    c.height = hc.height = s;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#5e4e3a';
    ctx.fillRect(0, 0, s, s);
    hctx.fillStyle = '#909090';
    hctx.fillRect(0, 0, s, s);
    // Гофрировка картона
    for (let y = 0; y < s; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(28,22,14,0.10)' : 'rgba(130,112,86,0.08)';
      ctx.fillRect(0, y, s, 1.5);
      hctx.fillStyle = y % 6 === 0 ? '#787878' : '#a0a0a0';
      hctx.fillRect(0, y, s, 1.5);
    }
    drawStains(ctx, s, s, rand, 18, 28, 22, 14, 0.34, 1.1);
    // Вертикальная полоса потёртого скотча
    ctx.fillStyle = 'rgba(148, 130, 92, 0.38)';
    ctx.fillRect(s * 0.44, 0, 28, s);
    // Тёмная прорезь-ручка сверху
    const rrect = (c2, x, y, rw, rh, rr) => {
      if (c2.roundRect) c2.roundRect(x, y, rw, rh, rr);
      else c2.rect(x, y, rw, rh);
    };
    ctx.fillStyle = '#120f0b';
    ctx.beginPath();
    rrect(ctx, s * 0.30, 48, s * 0.40, 26, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(30,24,16,0.65)';
    ctx.lineWidth = 3;
    ctx.stroke();
    hctx.fillStyle = '#181818';
    hctx.beginPath();
    rrect(hctx, s * 0.30, 48, s * 0.40, 26, 12);
    hctx.fill();
    // Потёртая бумажная бирка
    ctx.fillStyle = '#9e957d';
    ctx.fillRect(46, 118, 164, 78);
    ctx.strokeStyle = '#383024';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 118, 164, 78);
    ctx.fillStyle = '#242019';
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('АРХИВ Б-4', s * 0.5, 148);
    ctx.font = 'bold 15px "Courier New", monospace';
    ctx.fillText('1988–1991', s * 0.5, 178);
    // Потёртые тёмные кромки
    ctx.strokeStyle = 'rgba(20,16,10,0.48)';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, s - 10, s - 10);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.0), false, 1, 1),
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.94,
      metalness: 0.02,
      envMapIntensity: 0.1,
    });
  });
}

// Стальная крашеная картотека с ржавчиной и царапинами
export function createCabinetMetalMaterial() {
  return cached('cabinetMetal', () => {
    const s = 256;
    const rand = mulberry32(9421);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = s;
    c.height = hc.height = s;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#363d39';
    ctx.fillRect(0, 0, s, s);
    hctx.fillStyle = '#909090';
    hctx.fillRect(0, 0, s, s);
    drawStains(ctx, s, s, rand, 24, 24, 26, 22, 0.36, 1.4);
    drawStains(ctx, s, s, rand, 14, 72, 40, 20, 0.30, 1.5);
    // Царапины до металла и потёртые края
    for (let i = 0; i < 42; i++) {
      const sx = rand() * s;
      const sy = rand() * s;
      ctx.strokeStyle = rand() < 0.5 ? 'rgba(92,98,92,0.34)' : 'rgba(20,22,20,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (rand() - 0.5) * 38, sy + (rand() - 0.5) * 18); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(72,42,22,0.45)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, s - 8, s - 8);
    for (let i = 0; i < 1200; i++) {
      const v = rand() < 0.5 ? 255 : 0;
      hctx.fillStyle = `rgba(${v},${v},${v},0.06)`;
      hctx.fillRect(rand() * s, rand() * s, 2, 2);
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 1.6), false, 1, 1),
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.68,
      metalness: 0.58,
      envMapIntensity: 0.22,
    });
  });
}

// Потёртая дерматиновая обивка офисного кресла
export function createChairFabricMaterial() {
  return cached('chairFabric', () => {
    const s = 256;
    const rand = mulberry32(9511);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = s;
    c.height = hc.height = s;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#2d322c';
    ctx.fillRect(0, 0, s, s);
    hctx.fillStyle = '#888888';
    hctx.fillRect(0, 0, s, s);
    // Мелкое зерно дерматина + протёртый центр
    const worn = ctx.createRadialGradient(s * 0.5, s * 0.5, 10, s * 0.5, s * 0.5, s * 0.52);
    worn.addColorStop(0, 'rgba(66, 62, 50, 0.42)');
    worn.addColorStop(1, 'rgba(18, 20, 17, 0.48)');
    ctx.fillStyle = worn;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1800; i++) {
      const px = rand() * s;
      const py = rand() * s;
      const v = rand() < 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${v},${v},${v},0.035)`;
      ctx.fillRect(px, py, 2, 2);
      hctx.fillStyle = `rgba(${v},${v},${v},0.09)`;
      hctx.fillRect(px, py, 2, 2);
    }
    // Потёртая строчка и заломы
    ctx.strokeStyle = 'rgba(18,20,16,0.55)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(18, 18, s - 36, s - 36);
    ctx.setLineDash([]);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 1.8), false, 1, 1),
      normalScale: new THREE.Vector2(0.5, 0.5),
      roughness: 0.78,
      metalness: 0.08,
      envMapIntensity: 0.16,
    });
  });
}

// Перфорированная жестяная офисная мусорка (DoubleSide, с рёбрами и ржавчиной)
export function createTrashBinMaterial() {
  return cached('trashBin', () => {
    const s = 256;
    const rand = mulberry32(9613);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = s;
    c.height = hc.height = s;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#323836';
    ctx.fillRect(0, 0, s, s);
    hctx.fillStyle = '#909090';
    hctx.fillRect(0, 0, s, s);
    // Вертикальные штампованные рёбра жёсткости
    for (let x = 0; x < s; x += 16) {
      ctx.fillStyle = 'rgba(16,18,17,0.34)';
      ctx.fillRect(x, 0, 4, s);
      hctx.fillStyle = '#505050';
      hctx.fillRect(x, 0, 4, s);
    }
    // Горизонтальные пояски
    for (const y of [22, 128, 224]) {
      ctx.fillStyle = 'rgba(84,90,86,0.28)';
      ctx.fillRect(0, y, s, 8);
      hctx.fillStyle = '#d4d4d4';
      hctx.fillRect(0, y, s, 8);
    }
    drawStains(ctx, s, s, rand, 18, 68, 38, 20, 0.30, 1.4);
    drawStains(ctx, s, s, rand, 16, 16, 16, 14, 0.38, 1.3);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.72,
      metalness: 0.56,
      envMapIntensity: 0.18,
      side: THREE.DoubleSide,
    });
  });
}

// Табличка над дверью офиса
export function createOfficeSignMaterial() {
  return cached('officeSign', () => {
    const w = 256;
    const h = 72;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#252926';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#585c54';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = 'rgba(202, 194, 174, 0.8)';
    ctx.font = 'bold 24px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ДЕЖУРНЫЙ · 104', w * 0.5, h * 0.5 + 1);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.72,
      metalness: 0.35,
    });
  });
}

// Офисная металлическая дверь со смотровым окном (с PBR-рельефом)
export function createOfficeDoorMaterial() {
  return cached('officeDoor', () => {
    const w = 256;
    const h = 512;
    const rand = mulberry32(7331);
    const c = document.createElement('canvas');
    const hc = document.createElement('canvas');
    c.width = hc.width = w;
    c.height = hc.height = h;
    const ctx = c.getContext('2d');
    const hctx = hc.getContext('2d');
    ctx.fillStyle = '#383a34';
    ctx.fillRect(0, 0, w, h);
    hctx.fillStyle = '#888888';
    hctx.fillRect(0, 0, w, h);
    drawStains(ctx, w, h, rand, 18, 22, 18, 16, 0.36, 1.5);
    ctx.strokeStyle = '#1b1c19';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 22, w - 36, h - 44);
    hctx.strokeStyle = '#383838';
    hctx.lineWidth = 6;
    hctx.strokeRect(18, 22, w - 36, h - 44);
    ctx.strokeStyle = 'rgba(110, 112, 102, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 28, w - 48, h - 56);
    // Нижняя филёнка и металлический отбойник
    ctx.fillStyle = '#2a2b27';
    ctx.fillRect(36, 286, w - 72, 152);
    hctx.fillStyle = '#5e5e5e';
    hctx.fillRect(36, 286, w - 72, 152);
    ctx.fillStyle = '#222422';
    ctx.fillRect(14, h - 46, w - 28, 36);
    hctx.fillStyle = '#c8c8c8';
    hctx.fillRect(14, h - 46, w - 28, 36);
    // Царапины вокруг замка и ручки
    for (let i = 0; i < 24; i++) {
      ctx.strokeStyle = `rgba(120,122,114,${(0.12 + rand() * 0.16).toFixed(2)})`;
      ctx.lineWidth = 1;
      const sx = w - 62 + rand() * 34;
      const sy = 230 + rand() * 58;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (rand() - 0.5) * 14, sy + (rand() - 0.5) * 10); ctx.stroke();
    }
    // Армированное окно сверху
    const g = ctx.createLinearGradient(52, 62, w - 52, 212);
    g.addColorStop(0, '#101516');
    g.addColorStop(1, '#1c2426');
    ctx.fillStyle = g;
    ctx.fillRect(52, 62, w - 104, 150);
    hctx.fillStyle = '#303030';
    hctx.fillRect(52, 62, w - 104, 150);
    ctx.strokeStyle = 'rgba(130, 138, 134, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.save();
    ctx.beginPath(); ctx.rect(52, 62, w - 104, 150); ctx.clip();
    for (let d = -160; d < 280; d += 18) {
      ctx.beginPath(); ctx.moveTo(52 + d, 62); ctx.lineTo(52 + d - 100, 212); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(52 + d, 62); ctx.lineTo(52 + d + 100, 212); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#484a42';
    ctx.lineWidth = 5;
    ctx.strokeRect(52, 62, w - 104, 150);
    hctx.strokeStyle = '#e0e0e0';
    hctx.lineWidth = 6;
    hctx.strokeRect(52, 62, w - 104, 150);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(hc, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.72,
      metalness: 0.52,
      envMapIntensity: 0.18,
    });
  });
}

export function createFloorMaterial() {
  return cached('floor', _createFloorMaterial);
}

function _createFloorMaterial() {
  const size = 1024;
  const rand = mulberry32(7719);
  const fbm = makeNoise2D(128, 2203);
  const fbmFine = makeNoise2D(128, 5501);

  const fField = buildFbmField(256, fbm, 5, 4);
  const ffField = buildFbmField(256, fbmFine, 4, 18);
  const wField = buildFbmField(256, fbm, 4, 4, 0.85, 0.85, 0.4, 0.2);

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');

  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  const tilePx = 256;

  for (let y = 0; y < size; y++) {
    const ty = (y / tilePx) | 0;
    const gy = y % tilePx;
    const gyEdge = Math.min(gy, tilePx - gy);
    const fy = y * 0.25;

    for (let x = 0; x < size; x++) {
      const fx = x * 0.25;
      const n = sampleFieldBilinear(fField, 256, fx, fy);
      const nf = sampleFieldBilinear(ffField, 256, fx, fy);
      const wet = sampleFieldBilinear(wField, 256, fx, fy);
      const grain = (Math.sin(x * 19.19 + y * 47.73) * 28411.13) % 1;
      const micro = (grain - Math.floor(grain)) * 2 - 1;

      const tx = (x / tilePx) | 0;
      const tileTint = ((tx * 17 + ty * 31) % 29) - 14;

      const gx = x % tilePx;
      // Неровная кромка шва и грязный край плитки вместо идеальной чёрной сетки
      const edgeJit = (nf - 0.5) * 4.2;
      const edgeDist = Math.min(gx, tilePx - gx, gyEdge) + edgeJit;
      const isGrout = edgeDist < 6.5;
      const isBevel = edgeDist >= 6.5 && edgeDist < 15;
      const isDirtyEdge = edgeDist >= 15 && edgeDist < 28;

      const idx = (y * size + x) * 4;
      let cr = 56 + n * 30 + nf * 18 + tileTint * 1.15 + micro * 4;
      let cg = 55 + n * 28 + nf * 16 + tileTint * 0.95 + micro * 4;
      let cb = 50 + n * 24 + nf * 14 + tileTint * 0.75 + micro * 3;
      let hv = 162 + n * 48 + nf * 32 + micro * 9;
      let rv = 132 + n * 76 - nf * 26;
      // Естественный мягкий отблеск на потёртых участках (без запечённой зеркальной «лужи»)
      if (wet < 0.44) {
        const wFactor = (0.44 - wet) / 0.44;
        cr *= 1 - wFactor * 0.14;
        cg *= 1 - wFactor * 0.13;
        cb *= 1 - wFactor * 0.12;
        rv = Math.max(98, rv - wFactor * 52);
      }

      if (isDirtyEdge) {
        const d = (edgeDist - 15) / 13;
        const grimeK = 0.84 + 0.16 * d;
        cr *= grimeK; cg *= grimeK; cb *= grimeK * 0.96;
        rv = Math.min(242, rv + (1 - d) * 34);
      }

      if (isBevel) {
        const b = Math.max(0, (edgeDist - 6.5) / 8.5);
        hv *= 0.62 + 0.38 * b;
        cr *= 0.76 + 0.24 * b;
        cg *= 0.76 + 0.24 * b;
        cb *= 0.75 + 0.25 * b;
        rv = Math.min(245, rv + (1 - b) * 45);
      }

      if (isGrout) {
        // Забитый пылью и крошкой цементный раствор вместо глухого чёрного маркера
        cr = 30 + nf * 22 + micro * 3;
        cg = 29 + nf * 20 + micro * 3;
        cb = 26 + nf * 17 + micro * 2;
        hv = 32 + nf * 28;
        rv = 244;
      }

      aImg.data[idx] = Math.max(0, Math.min(255, cr));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, cg));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, cb));
      aImg.data[idx + 3] = 255;

      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.max(0, Math.min(255, hv));
      hImg.data[idx + 3] = 255;

      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Мелкая крошка и мусор на полу
  for (let i = 0; i < 420; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const rad = 1 + rand() * 3.2;
    const tone = 35 + Math.floor(rand() * 55);
    actx.fillStyle = `rgb(${tone},${tone - 2},${tone - 5})`;
    actx.beginPath();
    actx.arc(px, py, rad, 0, Math.PI * 2);
    actx.fill();
    hctx.fillStyle = 'rgb(245,245,245)';
    hctx.beginPath();
    hctx.arc(px, py, rad, 0, Math.PI * 2);
    hctx.fill();
  }

  drawStains(actx, size, size, rand, 18, 22, 20, 18, 0.22, 0.9);
  drawStains(actx, size, size, rand, 6, 48, 34, 24, 0.10, 1.0);
  drawBranchingCracks(actx, hctx, size, size, rand, 3, 0.36);

  const normalCanvas = buildNormalCanvas(height, 3.3);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(normalCanvas, false, 1, 1),
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.88,
    metalness: 0.16,
  });
}

export function createCeilingMaterial() {
  return cached('ceiling', _createCeilingMaterial);
}

function _createCeilingMaterial() {
  const size = 512;
  const rand = mulberry32(9081);
  const fbm = makeNoise2D(128, 6103);
  const fbmFine = makeNoise2D(128, 1117);
  const fField = buildFbmField(128, fbm, 4, 4);
  const ffField = buildFbmField(128, fbmFine, 4, 18);

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');
  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  const tile = 128;
  for (let y = 0; y < size; y++) {
    const gy = y % tile;
    const fy = y * 0.25;
    const ty = (y / tile) | 0;
    for (let x = 0; x < size; x++) {
      const gx = x % tile;
      const fx = x * 0.25;
      const tx = (x / tile) | 0;
      const n = sampleFieldBilinear(fField, 128, fx, fy);
      const nf = sampleFieldBilinear(ffField, 128, fx, fy);
      const micro = ((Math.sin(x * 17.3 + y * 53.7) * 24113.19) % 1);
      const m = (micro - Math.floor(micro)) * 2 - 1;
      const tileTone = ((tx * 13 + ty * 29) % 15) - 7;

      const edge = Math.min(gx, tile - gx, gy, tile - gy);
      const isProfile = edge < 5;
      const isLip = edge >= 5 && edge < 8;

      const idx = (y * size + x) * 4;
      // Перфорированная старая подвесная плитка с грязным тоном
      const speck = m > 0.62 ? -14 : 0;
      let r = 46 + n * 24 + nf * 14 + tileTone + speck;
      let g = 45 + n * 22 + nf * 13 + tileTone + speck;
      let b = 41 + n * 19 + nf * 11 + tileTone * 0.8 + speck;
      let h = 152 + nf * 42 + speck * 3;
      let rv = 228 + n * 20;

      if (isLip) {
        r *= 0.72; g *= 0.72; b *= 0.72;
        h = 92;
      } else if (isProfile) {
        // Матовый тёмный Т-профиль (не светится от envMap в темноте!)
        r = 26 + nf * 10;
        g = 26 + nf * 9;
        b = 24 + nf * 9;
        h = 180;
        rv = 212 + nf * 18;
      }

      aImg.data[idx] = Math.max(0, Math.min(255, r));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, g));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, b));
      aImg.data[idx + 3] = 255;

      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.max(0, Math.min(255, h));
      hImg.data[idx + 3] = 255;

      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Реалистичные бурые разводы сырости и ржавчина вдоль профилей плит
  for (let i = 0; i < 12; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const rad = 28 + rand() * 78;
    const sg = actx.createRadialGradient(px, py, 6, px, py, rad);
    sg.addColorStop(0.0, 'rgba(34, 24, 14, 0.42)');
    sg.addColorStop(0.75, 'rgba(58, 38, 20, 0.28)');
    sg.addColorStop(0.92, 'rgba(72, 48, 26, 0.44)');
    sg.addColorStop(1.0, 'rgba(72, 48, 26, 0)');
    actx.fillStyle = sg;
    actx.beginPath();
    actx.arc(px, py, rad, 0, Math.PI * 2);
    actx.fill();
  }
  drawStains(actx, size, size, rand, 24, 14, 13, 12, 0.42, 1.0);
  drawStains(actx, size, size, rand, 12, 66, 38, 18, 0.22, 1.0);
  drawBranchingCracks(actx, hctx, size, size, rand, 2, 0.36);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 2.5), false, 1, 1),
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.94,
    metalness: 0.04,
    envMapIntensity: 0.14,
  });
}

// Проработанная текстура металлического корпуса потолочного светильника (потёртая эмаль, копоть, ржавчина)
export function createLampHousingMaterial() {
  return cached('lampHousing', () => {
    const w = 512;
    const h = 256;
    const rand = mulberry32(4813);
    const fbm = makeNoise2D(64, 4801);
    const fField = buildFbmField(128, fbm, 4, 5);

    const albedo = document.createElement('canvas');
    const height = document.createElement('canvas');
    const rough = document.createElement('canvas');
    albedo.width = height.width = rough.width = w;
    albedo.height = height.height = rough.height = h;
    const actx = albedo.getContext('2d');
    const hctx = height.getContext('2d');
    const rctx = rough.getContext('2d');
    const aImg = actx.createImageData(w, h);
    const hImg = hctx.createImageData(w, h);
    const rImg = rctx.createImageData(w, h);

    for (let y = 0; y < h; y++) {
      const fy = (y / h) * 128;
      const v = y / h;
      const edgeWear = Math.max(0, 1 - Math.min(v, 1 - v) / 0.18);
      for (let x = 0; x < w; x++) {
        const fx = (x / w) * 128;
        const n = sampleFieldBilinear(fField, 128, fx, fy);
        const u = x / w;
        const endSoot = Math.max(0, 1 - Math.min(u, 1 - u) / 0.22);
        const isRust = n + edgeWear * 0.4 > 0.78;
        let r = 64 + n * 24 - endSoot * 26;
        let g = 65 + n * 23 - endSoot * 28;
        let b = 60 + n * 20 - endSoot * 28;
        let hv = 160 + n * 35;
        let rv = 110 + n * 48 + endSoot * 65;
        if (isRust) {
          r = 66 + n * 28; g = 34 + n * 16; b = 20 + n * 10;
          hv = 120 + n * 30;
          rv = 215;
        }
        const idx = (y * w + x) * 4;
        aImg.data[idx] = Math.max(0, Math.min(255, r));
        aImg.data[idx + 1] = Math.max(0, Math.min(255, g));
        aImg.data[idx + 2] = Math.max(0, Math.min(255, b));
        aImg.data[idx + 3] = 255;
        hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.min(255, hv);
        hImg.data[idx + 3] = 255;
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.min(255, rv);
        rImg.data[idx + 3] = 255;
      }
    }
    actx.putImageData(aImg, 0, 0);
    hctx.putImageData(hImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);

    // Вентиляционные прорези и царапины на корпусе
    actx.fillStyle = 'rgba(12, 11, 10, 0.8)';
    hctx.fillStyle = 'rgb(20, 20, 20)';
    for (let i = 0; i < 6; i++) {
      actx.fillRect(60 + i * 22, h * 0.2, 8, h * 0.22);
      hctx.fillRect(60 + i * 22, h * 0.2, 8, h * 0.22);
      actx.fillRect(w - 180 + i * 22, h * 0.2, 8, h * 0.22);
      hctx.fillRect(w - 180 + i * 22, h * 0.2, 8, h * 0.22);
    }
    drawStains(actx, w, h, rand, 10, 18, 16, 13, 0.34, 1.0);

    return new THREE.MeshStandardMaterial({
      map: configureTexture(albedo, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(height, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: configureTexture(rough, false, 1, 1),
      roughness: 0.65,
      metalness: 0.72,
    });
  });
}

// Кастомный GLSL-шейдер самой люминесцентной трубки:
// выгоревшие чёрные электроды по краям, пыль на стекле, горячее ядро (Fresnel) и бегущий газоразряд
export function createLampTubeShaderMaterial(colorHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uPower: { value: 1.0 },
      uTime: { value: 0.0 },
      uPhase: { value: Math.random() * 50 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uTime;
      uniform float uPhase;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        // Потемневшие от старости концы трубки (выгоревшие электроды)
        float endDist = min(vUv.y, 1.0 - vUv.y);
        float burn = smoothstep(0.0, 0.14, endDist);
        float sootRing = 1.0 - 0.68 * exp(-pow((endDist - 0.045) / 0.04, 2.0));

        // Пыльные разводы на колбе лампы
        float dust = 0.86 + 0.14 * sin(vUv.y * 29.0 + vUv.x * 11.0 + uPhase) * cos(vUv.y * 13.0);

        // Бегущая волна газового разряда и лёгкий гул 100 Гц
        float plasma = 0.92 + 0.08 * sin(vUv.y * 22.0 - uTime * 26.0 + uPhase);
        float hum = 0.95 + 0.05 * sin(uTime * 62.0 + uPhase);

        // Горячая сердцевина и мягкое падение к краю трубки
        float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
        float core = mix(0.62, 1.35, pow(ndv, 0.75));

        vec3 offCol = vec3(0.075, 0.072, 0.065) * sootRing * dust;
        vec3 onCol = uColor * core * burn * sootRing * dust * plasma * hum * 1.18;
        vec3 col = mix(offCol, onCol, clamp(uPower, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createRustMetalMaterial(tint = [68, 66, 62]) {
  const key = `metal_${tint.join('_')}`;
  return cached(key, () => {
    const base = cached('metal_base_textures', () => _createRustMetalBase());
    return new THREE.MeshStandardMaterial({
      map: base.map,
      normalMap: base.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughnessMap: base.roughnessMap,
      metalnessMap: base.metalnessMap,
      roughness: 0.9,
      metalness: 0.62,
      envMapIntensity: 0.25,
      color: new THREE.Color(tint[0] / 72, tint[1] / 70, tint[2] / 65),
    });
  });
}

function _createRustMetalBase() {
  const size = 512;
  const rand = mulberry32(3191);
  const fbm = makeNoise2D(64, 4447);
  const fbmFine = makeNoise2D(64, 7211);
  const fbmPit = makeNoise2D(64, 9127);
  const tint = [62, 60, 56];

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  const metal = document.createElement('canvas');
  albedo.width = height.width = rough.width = metal.width = size;
  albedo.height = height.height = rough.height = metal.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');
  const mctx = metal.getContext('2d');
  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);
  const mImg = mctx.createImageData(size, size);

  const fField = buildFbmField(128, fbm, 5, 3);
  const ffField = buildFbmField(128, fbmFine, 4, 9);
  const pitField = buildFbmField(128, fbmPit, 3, 6);

  for (let y = 0; y < size; y++) {
    const fy = y * 0.25;
    for (let x = 0; x < size; x++) {
      const fx = x * 0.25;
      const n = sampleFieldBilinear(fField, 128, fx, fy);
      const nf = sampleFieldBilinear(ffField, 128, fx, fy);
      const pit = sampleFieldBilinear(pitField, 128, fx, fy);
      const idx = (y * size + x) * 4;

      // Более заметная (но всё ещё спокойная) ржавчина для связи балок и коробов с мокрым потолком
      const rustRaw = (n + (nf - 0.5) * 0.16) - 0.52;
      const rust = rustRaw > 0 ? Math.min(1, rustRaw / 0.26) : 0;
      const shallowPit = rust > 0.2 ? Math.max(0, (pit - 0.44) * 1.1) * rust : 0;

      // Тёмная крашеная/оцинкованная сталь + тёмно-бурый окисел
      const ao = 1.0 - shallowPit * 0.28;
      const r = (tint[0] * (0.78 + n * 0.28 + nf * 0.08) + rust * 34) * ao;
      const g = (tint[1] * (0.78 + n * 0.28 + nf * 0.08) + rust * 10) * ao;
      const b = (tint[2] * (0.78 + n * 0.28 + nf * 0.07) - rust * 10) * ao;

      // Плавная глубина без высокочастотной «сыпи» (не мерцает пикселями от фонаря!)
      const h = 148 + (nf - 0.5) * 14 - rust * 34 - shallowPit * 22;
      const rv = 112 + nf * 28 + rust * 96;
      const mv = 186 - rust * 124;

      aImg.data[idx] = Math.max(0, Math.min(255, r));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, g));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, b));
      aImg.data[idx + 3] = 255;

      const hc = Math.max(0, Math.min(255, h));
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hc;
      hImg.data[idx + 3] = 255;

      const rc = Math.max(0, Math.min(255, rv));
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rc;
      rImg.data[idx + 3] = 255;

      const mc = Math.max(0, Math.min(255, mv));
      mImg.data[idx] = mImg.data[idx + 1] = mImg.data[idx + 2] = mc;
      mImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);
  mctx.putImageData(mImg, 0, 0);

  // Редкие тонкие потёртости
  for (let i = 0; i < 20; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 14 + rand() * 64;
    const ang = (rand() - 0.5) * 2.2;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    const lw = 0.7 + rand() * 0.8;

    actx.strokeStyle = 'rgba(118,114,106,0.18)';
    actx.lineWidth = lw;
    actx.beginPath(); actx.moveTo(x, y); actx.lineTo(x2, y2); actx.stroke();

    hctx.strokeStyle = 'rgba(105,105,105,0.45)';
    hctx.lineWidth = lw;
    hctx.beginPath(); hctx.moveTo(x, y); hctx.lineTo(x2, y2); hctx.stroke();

    rctx.strokeStyle = 'rgba(72,72,72,0.45)';
    rctx.lineWidth = lw;
    rctx.beginPath(); rctx.moveTo(x, y); rctx.lineTo(x2, y2); rctx.stroke();
  }

  return {
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 1.6), false, 1, 1),
    roughnessMap: configureTexture(rough, false, 1, 1),
    metalnessMap: configureTexture(metal, false, 1, 1),
  };
}

export function createWoodMaterial(variant = 0) {
  const v = variant % 3;
  return cached(`wood_${v}`, () => _createWoodMaterial(v));
}

function _createWoodMaterial(variant = 0) {
  const size = 512;
  const rand = mulberry32(8821 + variant * 1337);
  const fbm = makeNoise2D(96, 8821 + variant * 409);
  const fbmFine = makeNoise2D(96, 3319 + variant * 701);

  const palettes = [
    { base: [60, 50, 39], paint: null, stencil: 'Б-4 / ГРУЗ', sub: '28 кг', stencilCol: 'rgba(18, 16, 14, 0.52)' },
    { base: [50, 43, 35], paint: null, stencil: 'ВЕРХ ↑', sub: 'Сек. II', stencilCol: 'rgba(116, 34, 28, 0.58)' },
    { base: [56, 48, 38], paint: [45, 50, 40], stencil: 'С-14 / 07', sub: 'ИНВ.', stencilCol: 'rgba(176, 166, 138, 0.44)' },
  ];
  const pal = palettes[variant] || palettes[0];

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;
  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');
  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  const plankCount = variant === 1 ? 5 : 4;
  const plankW = size / plankCount;
  // Индивидуальный тон, грязь и смещение волокон для каждой доски
  const plankMeta = Array.from({ length: plankCount }, () => ({
    tint: (rand() - 0.5) * 16,
    offsetX: rand() * 3.1,
    offsetY: rand() * 3.1,
    freq: 0.22 + rand() * 0.16,
  }));

  for (let y = 0; y < size; y++) {
    const v = y / size;
    // Глубокое потемнение к низу (сырость, грязь пола) и копоть сверху
    const botDamp = 0.42 + 0.58 * Math.min(1, (1 - v) / 0.38);
    const topAO = 0.72 + 0.28 * Math.min(1, v / 0.16);
    const edgeV = Math.min(botDamp, topAO);

    for (let x = 0; x < size; x++) {
      const pIdx = Math.min(plankCount - 1, Math.floor(x / plankW));
      const meta = plankMeta[pIdx];
      const lx = x - pIdx * plankW;
      const u = x / size;

      const warp = fbm(u * 1.4 + meta.offsetX, v * 0.45 + meta.offsetY, 4, 4) * 10.5;
      const ring = Math.sin((lx + warp) * meta.freq) * 0.5 + 0.5;
      const fiber = fbmFine((u * 10) + meta.offsetX, v * 0.65 + meta.offsetY, 3, 6);
      const grime = fbm(u * 1.8 + 0.4, v * 1.8 + 0.9, 4, 3);
      const streak = fbmFine((u * 26) + meta.offsetY, v * 1.1, 2, 8);

      const seamDist = Math.min(lx, plankW - lx);
      const isSeam = seamDist < 3.8;
      const isBevel = seamDist >= 3.8 && seamDist < 11.0;

      const idx = (y * size + x) * 4;
      const dirtMul = (0.76 + 0.30 * grime) * edgeV;
      let r = (pal.base[0] + meta.tint + ring * 13 + fiber * 12 + streak * 5) * dirtMul;
      let g = (pal.base[1] + meta.tint * 0.8 + ring * 10 + fiber * 9 + streak * 4) * dirtMul;
      let b = (pal.base[2] + meta.tint * 0.6 + ring * 7 + fiber * 7 + streak * 3) * dirtMul;
      let h = 132 + ring * 24 + fiber * 36 + streak * 14;
      let rv = 204 + (1 - ring) * 28 + (1 - fiber) * 16 - (v > 0.78 ? 24 : 0);

      // Для варианта 2 — облезлая оливковая армейская/техническая краска поверх старых досок
      if (pal.paint) {
        const chipEdge = Math.min(u, 1 - u, v, 1 - v);
        const keepPaint = grime > 0.30 && chipEdge > 0.04 && seamDist > 6;
        if (keepPaint) {
          r = (pal.paint[0] + meta.tint * 0.5 + fiber * 10 + grime * 14) * edgeV;
          g = (pal.paint[1] + meta.tint * 0.5 + fiber * 11 + grime * 14) * edgeV;
          b = (pal.paint[2] + meta.tint * 0.4 + fiber * 8 + grime * 10) * edgeV;
          h += 18;
          rv = 166 + (1 - grime) * 42;
        }
      }

      if (isBevel) {
        const bk = (seamDist - 3.8) / 7.2;
        r *= 0.46 + 0.54 * bk;
        g *= 0.46 + 0.54 * bk;
        b *= 0.46 + 0.54 * bk;
        h *= 0.52 + 0.48 * bk;
      }
      if (isSeam) {
        r = 18; g = 15; b = 12;
        h = 34;
        rv = 242;
      }

      aImg.data[idx] = Math.max(0, Math.min(255, r));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, g));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, b));
      aImg.data[idx + 3] = 255;

      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.max(0, Math.min(255, h));
      hImg.data[idx + 3] = 255;

      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Сучки, сколы и тёмные пятна сырости/масла
  for (let i = 0; i < 8; i++) {
    const px = 22 + rand() * (size - 44);
    const py = 46 + rand() * (size - 92);
    const rx = 4 + rand() * 5;
    const ry = 9 + rand() * 12;
    const kg = actx.createRadialGradient(px, py, 1, px, py, ry);
    kg.addColorStop(0, 'rgba(20, 14, 10, 0.85)');
    kg.addColorStop(0.55, 'rgba(42, 30, 20, 0.45)');
    kg.addColorStop(1, 'rgba(42, 30, 20, 0)');
    actx.save();
    actx.translate(px, py);
    actx.scale(rx / ry, 1);
    actx.fillStyle = kg;
    actx.beginPath();
    actx.arc(0, 0, ry, 0, Math.PI * 2);
    actx.fill();
    actx.restore();
  }

  // Тёмные потёки масла/грязи и плесени
  drawStains(actx, size, size, rand, 18, 16, 14, 10, 0.42, 1.45);
  drawStains(rctx, size, size, rand, 10, 44, 44, 44, 0.36, 1.2);

  // Потёртая трафаретная маркировка — тот же шрифт, перемычки и износ, что на стенах (Б-4 / сек. II)
  const stCanvas = document.createElement('canvas');
  stCanvas.width = stCanvas.height = size;
  const sctx = stCanvas.getContext('2d');
  sctx.save();
  sctx.translate(size * 0.5 + (rand() - 0.5) * 32, size * (variant === 1 ? 0.34 : 0.46) + (rand() - 0.5) * 18);
  sctx.rotate((rand() - 0.5) * 0.05);

  sctx.font = 'bold 52px "Courier New", Consolas, monospace';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';
  sctx.fillStyle = pal.stencilCol;
  sctx.fillText(pal.stencil, 0, -14);

  // Тонкая черта между заголовком и подписью, как на стене
  sctx.fillStyle = variant === 1 ? 'rgba(118, 42, 34, 0.55)' : 'rgba(92, 82, 58, 0.48)';
  sctx.fillRect(-105, 16, 210, 4);

  sctx.font = 'bold 26px "Courier New", Consolas, monospace';
  sctx.fillStyle = pal.stencilCol;
  sctx.fillText(pal.sub, 0, 42);

  // Характерные перемычки трафарета и точечное облупление краски
  sctx.globalCompositeOperation = 'destination-out';
  sctx.fillStyle = 'rgba(0,0,0,1)';
  for (const bx of [-78, -28, 22, 72]) {
    sctx.fillRect(bx, -52, 4.5, 118);
  }
  sctx.fillRect(-135, -18, 270, 3);
  for (let i = 0; i < 340; i++) {
    const px = (rand() - 0.5) * 290;
    const py = (rand() - 0.5) * 130;
    const r = 1 + rand() * 3.8;
    sctx.globalAlpha = 0.25 + rand() * 0.65;
    sctx.beginPath();
    sctx.arc(px, py, r, 0, Math.PI * 2);
    sctx.fill();
  }
  sctx.restore();

  actx.save();
  actx.globalAlpha = 0.85;
  actx.drawImage(stCanvas, 0, 0);
  actx.restore();

  // Ржавые ореолы вокруг гвоздей по торцам досок
  for (let p = 0; p < plankCount; p++) {
    const base = p * plankW;
    for (const ny of [22, size - 22]) {
      for (const nx of [base + 22, base + plankW - 22]) {
        const rg = actx.createRadialGradient(nx, ny, 2, nx, ny, 14);
        rg.addColorStop(0, 'rgba(44, 24, 14, 0.62)');
        rg.addColorStop(1, 'rgba(44, 24, 14, 0)');
        actx.fillStyle = rg;
        actx.beginPath();
        actx.arc(nx, ny, 14, 0, Math.PI * 2);
        actx.fill();

        actx.fillStyle = 'rgba(20, 17, 15, 0.9)';
        actx.beginPath();
        actx.arc(nx, ny, 3.6, 0, Math.PI * 2);
        actx.fill();
        hctx.fillStyle = 'rgb(225, 225, 225)';
        hctx.beginPath();
        hctx.arc(nx, ny, 3.4, 0, Math.PI * 2);
        hctx.fill();
      }
    }
  }

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 1.9), false, 1, 1),
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.93,
    metalness: 0.03,
    envMapIntensity: 0.14,
  });
}

// Проработанная текстура столешницы небольшого технического столика
export function createTableTopMaterial() {
  return cached('tableTop', _createTableTopMaterial);
}

function _createTableTopMaterial() {
  const size = 512;
  const rand = mulberry32(5519);
  const fbm = makeNoise2D(96, 2293);

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;
  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');

  // Потёртая тёмно-оливковая стальная эмаль
  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  const fField = buildFbmField(128, fbm, 4, 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    const fy = y * 0.25;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n = sampleFieldBilinear(fField, 128, x * 0.25, fy);
      const border = Math.min(u, v, 1 - u, 1 - v);
      // Плавная граница износа по краям без ступенек и бинарного порога
      const borderFade = Math.max(0, Math.min(1, (0.095 - border) / 0.095));
      const noiseFade = Math.max(0, Math.min(1, (n - 0.30) / 0.28));
      const rustEdge = borderFade * borderFade * noiseFade;
      const worn = Math.max(0, Math.min(1, (n - 0.56) / 0.34));
      const idx = (y * size + x) * 4;

      const r = 46 + n * 22 + worn * 28 + rustEdge * 42;
      const g = 52 + n * 22 + worn * 22 + rustEdge * 12;
      const b = 45 + n * 18 + worn * 18 - rustEdge * 8;

      aImg.data[idx] = Math.min(255, r);
      aImg.data[idx + 1] = Math.min(255, g);
      aImg.data[idx + 2] = Math.min(255, b);
      aImg.data[idx + 3] = 255;

      const h = 152 + n * 26 - rustEdge * 32;
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.max(0, Math.min(255, h));
      hImg.data[idx + 3] = 255;

      const rv = 128 + n * 52 + rustEdge * 82;
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Мягкие потёртости и неглубокие царапины (без резких ступенчатых диагоналей в normalMap)
  drawStains(actx, size, size, rand, 14, 18, 16, 12, 0.34, 1.0);
  drawStains(rctx, size, size, rand, 8, 36, 36, 36, 0.42, 1.0);
  actx.lineCap = 'round';
  hctx.lineCap = 'round';
  rctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 16 + rand() * 78;
    const ang = rand() * Math.PI * 2;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    const lw = 1.1 + rand() * 0.9;
    actx.strokeStyle = 'rgba(128, 124, 114, 0.18)';
    actx.lineWidth = lw;
    actx.beginPath();
    actx.moveTo(x, y);
    actx.lineTo(x2, y2);
    actx.stroke();

    hctx.strokeStyle = 'rgba(98, 98, 98, 0.32)';
    hctx.lineWidth = lw + 0.8;
    hctx.beginPath();
    hctx.moveTo(x, y);
    hctx.lineTo(x2, y2);
    hctx.stroke();

    rctx.strokeStyle = 'rgba(68, 68, 68, 0.38)';
    rctx.lineWidth = lw + 0.6;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.lineTo(x2, y2);
    rctx.stroke();
  }

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 1.4), false, 1, 1),
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.72,
    metalness: 0.42,
    envMapIntensity: 0.28,
  });
}

// Детализированная этикетка промышленной батарейки
export function createBatteryLabelMaterial() {
  return cached('batteryLabel', _createBatteryLabelMaterial);
}

function _createBatteryLabelMaterial() {
  const w = 512;
  const h = 256;
  const rand = mulberry32(9904);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Тёмный графитовый корпус
  ctx.fillStyle = '#1f221e';
  ctx.fillRect(0, 0, w, h);

  // Оливково-медный верхний пояс
  ctx.fillStyle = '#73855d';
  ctx.fillRect(0, 0, w, 66);

  // Тонкая латунная полоса
  ctx.fillStyle = '#9c7d42';
  ctx.fillRect(0, 66, w, 10);

  // Полоса снизу
  ctx.fillStyle = '#2b2d28';
  ctx.fillRect(0, h - 38, w, 38);

  // Маркировка с двух сторон цилиндра
  for (const cx of [128, 384]) {
    ctx.fillStyle = '#151714';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('R20  1.5V', cx, 42);

    ctx.fillStyle = '#d4cfc2';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('ПИТАНИЕ', cx, 134);

    ctx.fillStyle = '#8d967c';
    ctx.font = '18px monospace';
    ctx.fillText('ТЕХ. СЕРИЯ 04', cx, 168);

    // Знаки + и -
    ctx.fillStyle = '#a8874b';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('+', cx, 102);
    ctx.fillStyle = '#9a968c';
    ctx.fillText('−', cx, h - 12);
  }

  // Потёртости и царапины
  drawStains(ctx, w, h, rand, 12, 16, 15, 13, 0.25, 1.0);
  for (let i = 0; i < 36; i++) {
    ctx.strokeStyle = `rgba(180,175,160,${(0.08 + rand() * 0.16).toFixed(2)})`;
    ctx.lineWidth = 1;
    const x = rand() * w;
    const y = rand() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 34, y + (rand() - 0.5) * 14);
    ctx.stroke();
  }

  return new THREE.MeshStandardMaterial({
    map: configureTexture(canvas, true, 1, 1),
    roughness: 0.42,
    metalness: 0.28,
    emissive: new THREE.Color(0x1f2b1c),
    emissiveIntensity: 0.45,
  });
}

// Керамический корпус предохранителя с маркировкой
export function createFuseBodyMaterial() {
  return cached('fuseBody', _createFuseBodyMaterial);
}

function _createFuseBodyMaterial() {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c8be9f';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#8b6830';
  ctx.fillRect(0, 18, w, 12);
  ctx.fillRect(0, h - 30, w, 12);

  ctx.fillStyle = '#2c261c';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('250V 16A', w * 0.5, 74);

  drawStains(ctx, w, h, mulberry32(411), 8, 42, 34, 24, 0.22, 1.0);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(canvas, true, 1, 1),
    roughness: 0.36,
    metalness: 0.14,
    emissive: new THREE.Color(0x6b4e1e),
    emissiveIntensity: 0.55,
  });
}

// Органическая сырая кожа монстра с венами, грязью и normalMap
export function createEntitySkinMaterial() {
  return cached('entitySkin', _createEntitySkinMaterial);
}

function _createEntitySkinMaterial() {
  const size = 512;
  const rand = mulberry32(6661);
  const fbm = makeNoise2D(96, 6613);
  const fbmFine = makeNoise2D(96, 3137);

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');

  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  const fField = buildFbmField(128, fbm, 4, 4);
  const ffField = buildFbmField(128, fbmFine, 3, 14);

  for (let y = 0; y < size; y++) {
    const fy = (y >> 2) << 7;
    for (let x = 0; x < size; x++) {
      const fIdx = fy + (x >> 2);
      const n = fField[fIdx];
      const nf = ffField[fIdx];
      const idx = (y * size + x) * 4;

      // Бледная трупно-серая, слегка синюшно-грязная плоть
      const r = 48 + n * 44 + nf * 18;
      const g = 46 + n * 38 + nf * 16;
      const b = 42 + n * 32 + nf * 14;

      const h = 115 + n * 75 + nf * 42;
      const rv = 88 + n * 92 - nf * 25; // местами влажная, блестит от фонаря

      aImg.data[idx] = Math.min(255, r);
      aImg.data[idx + 1] = Math.min(255, g);
      aImg.data[idx + 2] = Math.min(255, b);
      aImg.data[idx + 3] = 255;

      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.min(255, h);
      hImg.data[idx + 3] = 255;

      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Тёмные вены и засохшая кровь/грязь
  for (let i = 0; i < 24; i++) {
    let x = rand() * size;
    let y = rand() * size;
    let ang = rand() * Math.PI * 2;
    actx.beginPath();
    hctx.beginPath();
    actx.moveTo(x, y);
    hctx.moveTo(x, y);
    actx.strokeStyle = i % 3 === 0 ? 'rgba(62, 20, 18, 0.55)' : 'rgba(26, 28, 30, 0.5)';
    actx.lineWidth = 1.2 + rand() * 2.4;
    hctx.strokeStyle = 'rgb(200,200,200)';
    hctx.lineWidth = 2.2;
    for (let s = 0; s < 14; s++) {
      ang += (rand() - 0.5) * 0.9;
      x += Math.cos(ang) * (8 + rand() * 14);
      y += Math.sin(ang) * (8 + rand() * 14);
      actx.lineTo(x, y);
      hctx.lineTo(x, y);
    }
    actx.stroke();
    hctx.stroke();
  }
  drawStains(actx, size, size, rand, 14, 24, 14, 12, 0.36, 1.3);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 2.8), false, 1, 1),
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.56,
    metalness: 0.14,
  });
}

export function createHazardDoorMaterial() {
  return cached('hazardDoor', _createHazardDoorMaterial);
}

function _createHazardDoorMaterial() {
  const size = 512;
  const rand = mulberry32(6012);
  const fbm = makeNoise2D(64, 6012);
  const canvas = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  const metal = document.createElement('canvas');
  canvas.width = height.width = rough.width = metal.width = size;
  canvas.height = height.height = rough.height = metal.height = size;
  const ctx = canvas.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');
  const mctx = metal.getContext('2d');

  // Базовая потёртая эмаль с мелкой горизонтальной шлифовкой, ржавчиной и сколами по низу
  const aImg = ctx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);
  const mImg = mctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    const brush = (rand() - 0.5) * 7;
    const bottomWear = Math.max(0, (v - 0.72) / 0.28);
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n = fbm(u, v, 5, 5);
      const nf = fbm(u + 0.37, v + 0.19, 4, 14);
      const rustMask = Math.max(0, (n - 0.56) * 2.2 + bottomWear * 0.48 * nf);
      const edgeDist = Math.min(u, 1 - u, Math.abs(u - 0.5), v, 1 - v);
      const edgeWear = Math.max(0, 1 - edgeDist / 0.04) * nf;

      let r = 56 + (n - 0.5) * 20 + (nf - 0.5) * 14 + brush * 0.6;
      let g = 58 + (n - 0.5) * 18 + (nf - 0.5) * 12 + brush * 0.6;
      let b = 52 + (n - 0.5) * 16 + (nf - 0.5) * 10 + brush * 0.5;
      r = r * (1 - rustMask * 0.65) + 92 * rustMask * 0.65 + edgeWear * 26;
      g = g * (1 - rustMask * 0.65) + 46 * rustMask * 0.65 + edgeWear * 22;
      b = b * (1 - rustMask * 0.65) + 28 * rustMask * 0.65 + edgeWear * 18;

      const idx = (y * size + x) * 4;
      aImg.data[idx] = Math.max(18, Math.min(180, r));
      aImg.data[idx + 1] = Math.max(18, Math.min(175, g));
      aImg.data[idx + 2] = Math.max(16, Math.min(165, b));
      aImg.data[idx + 3] = 255;

      const hv = Math.max(0, Math.min(255, Math.round(135 + (nf - 0.5) * 45 + brush * 2 - rustMask * 40)));
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hv;
      hImg.data[idx + 3] = 255;

      const rv = Math.max(95, Math.min(250, Math.round(156 + rustMask * 80 - edgeWear * 42)));
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;

      const mv = Math.max(40, Math.min(220, Math.round(165 - rustMask * 95 + edgeWear * 45)));
      mImg.data[idx] = mImg.data[idx + 1] = mImg.data[idx + 2] = mv;
      mImg.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);
  mctx.putImageData(mImg, 0, 0);

  // Утопленные филёнки и ряды заклёпок на обеих створках
  for (const [px, pw] of [[24, 212], [276, 212]]) {
    ctx.strokeStyle = 'rgba(18, 18, 16, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(px, 26, pw, size - 52);
    hctx.strokeStyle = '#383838';
    hctx.lineWidth = 5;
    hctx.strokeRect(px, 26, pw, size - 52);
    ctx.strokeStyle = 'rgba(130, 128, 118, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(px + 4, 30, pw - 8, size - 60);

    for (let ry = 42; ry < size - 36; ry += 42) {
      for (const rx of [px + 12, px + pw - 12]) {
        ctx.fillStyle = 'rgba(20, 19, 17, 0.65)';
        ctx.beginPath();
        ctx.arc(rx, ry + 1, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(105, 102, 92, 0.58)';
        ctx.beginPath();
        ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
        ctx.fill();
        hctx.fillStyle = '#ececec';
        hctx.beginPath();
        hctx.arc(rx, ry, 3, 0, Math.PI * 2);
        hctx.fill();
      }
    }
  }

  // Затёртая предупреждающая полоса
  ctx.save();
  ctx.beginPath();
  ctx.rect(18, size * 0.72, size - 36, size * 0.13);
  ctx.clip();
  ctx.fillStyle = '#191917';
  ctx.fillRect(18, size * 0.72, size - 36, size * 0.13);
  ctx.fillStyle = '#8b6d34';
  for (let x = -size; x < size * 2; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, size * 0.72);
    ctx.lineTo(x + 22, size * 0.72);
    ctx.lineTo(x - 16, size * 0.85);
    ctx.lineTo(x - 38, size * 0.85);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  drawStains(ctx, size, size, rand, 18, 22, 18, 16, 0.52, 1.9);

  // Резиновый уплотнительный стык двух створок по центру
  ctx.fillStyle = '#0e0f0e';
  ctx.fillRect(size * 0.486, 0, size * 0.028, size);
  ctx.fillStyle = 'rgba(85, 84, 78, 0.32)';
  ctx.fillRect(size * 0.498, 0, 2, size);
  hctx.fillStyle = '#161616';
  hctx.fillRect(size * 0.486, 0, size * 0.028, size);
  rctx.fillStyle = '#efefef';
  rctx.fillRect(size * 0.486, 0, size * 0.028, size);
  mctx.fillStyle = '#0f0f0f';
  mctx.fillRect(size * 0.486, 0, size * 0.028, size);

  // Армированные смотровые окна с диагональной проволочной сеткой
  for (const wx of [size * 0.17, size * 0.59]) {
    const wy = size * 0.25;
    const ww = size * 0.24;
    const wh = size * 0.25;
    const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
    g.addColorStop(0, '#101516');
    g.addColorStop(0.5, '#192224');
    g.addColorStop(1, '#090b0c');
    ctx.fillStyle = g;
    ctx.fillRect(wx, wy, ww, wh);
    ctx.save();
    ctx.beginPath();
    ctx.rect(wx, wy, ww, wh);
    ctx.clip();
    ctx.strokeStyle = 'rgba(130, 138, 134, 0.22)';
    ctx.lineWidth = 1.2;
    for (let d = -wh; d < ww + wh; d += 14) {
      ctx.beginPath();
      ctx.moveTo(wx + d, wy);
      ctx.lineTo(wx + d - wh * 0.7, wy + wh);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(wx + d, wy);
      ctx.lineTo(wx + d + wh * 0.7, wy + wh);
      ctx.stroke();
    }
    ctx.restore();
    rctx.fillStyle = '#3c3c3c';
    rctx.fillRect(wx, wy, ww, wh);
    mctx.fillStyle = '#262626';
    mctx.fillRect(wx, wy, ww, wh);
    hctx.fillStyle = '#202020';
    hctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = '#4c4a42';
    ctx.lineWidth = 5;
    ctx.strokeRect(wx, wy, ww, wh);
  }

  // Трафаретная надпись с перемычками (в стиле стен бункера)
  ctx.save();
  ctx.fillStyle = 'rgba(202, 194, 174, 0.62)';
  ctx.font = 'bold 46px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ЛИФТ', size * 0.5, size * 0.145);
  ctx.font = 'bold 20px "Courier New", monospace';
  ctx.fillStyle = 'rgba(186, 176, 152, 0.48)';
  ctx.fillText('№ 2', size * 0.5, size * 0.205);
  ctx.fillStyle = 'rgba(54, 54, 49, 0.65)';
  ctx.fillRect(size * 0.39, size * 0.142, size * 0.22, 2.2);
  ctx.restore();

  drawStains(ctx, size, size, rand, 24, 18, 16, 14, 0.42, 1.8);
  for (let s = 0; s < 35; s++) {
    const sx = rand() * size;
    const sy = rand() * size;
    const len = 10 + rand() * 34;
    ctx.strokeStyle = `rgba(145, 142, 132, ${0.08 + rand() * 0.12})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (rand() - 0.5) * 6, sy + len);
    ctx.stroke();
  }

  return new THREE.MeshStandardMaterial({
    map: configureTexture(canvas, true, 1, 1),
    bumpMap: configureTexture(height, false, 1, 1),
    bumpScale: 0.032,
    roughnessMap: configureTexture(rough, false, 1, 1),
    metalnessMap: configureTexture(metal, false, 1, 1),
    roughness: 0.86,
    metalness: 0.78,
    envMapIntensity: 0.22,
  });
}

// Рифлёный стальной лист пола кабины лифта (чечевичное рифление)
export function createDiamondPlateMaterial() {
  return cached('diamondPlate', () => {
    const size = 256;
    const fbm = makeNoise2D(64, 7741);
    const albedo = document.createElement('canvas');
    const bump = document.createElement('canvas');
    const rough = document.createElement('canvas');
    albedo.width = bump.width = rough.width = size;
    albedo.height = bump.height = rough.height = size;
    const actx = albedo.getContext('2d');
    const bctx = bump.getContext('2d');
    const rctx = rough.getContext('2d');
    actx.fillStyle = '#2d302f';
    actx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#606060';
    bctx.fillRect(0, 0, size, size);
    rctx.fillStyle = '#a8a8a8';
    rctx.fillRect(0, 0, size, size);
    const step = 32;
    for (let gy = 0; gy < size; gy += step) {
      for (let gx = 0; gx < size; gx += step) {
        const horiz = ((gx / step) + (gy / step)) % 2 === 0;
        const cx = gx + step * 0.5;
        const cy = gy + step * 0.5;
        const n = fbm(gx / size, gy / size, 3, 4);
        const shade = Math.round(52 + n * 28);
        actx.save();
        actx.translate(cx, cy);
        if (!horiz) actx.rotate(Math.PI * 0.5);
        actx.fillStyle = `rgb(${shade + 6}, ${shade + 7}, ${shade + 5})`;
        actx.beginPath();
        actx.ellipse(0, 0, 10, 3.2, 0, 0, Math.PI * 2);
        actx.fill();
        actx.restore();
        bctx.save();
        bctx.translate(cx, cy);
        if (!horiz) bctx.rotate(Math.PI * 0.5);
        bctx.fillStyle = '#dcdcdc';
        bctx.beginPath();
        bctx.ellipse(0, 0, 10, 3.2, 0, 0, Math.PI * 2);
        bctx.fill();
        bctx.restore();
        rctx.save();
        rctx.translate(cx, cy);
        if (!horiz) rctx.rotate(Math.PI * 0.5);
        rctx.fillStyle = '#5c5c5c';
        rctx.beginPath();
        rctx.ellipse(0, 0, 10, 3.2, 0, 0, Math.PI * 2);
        rctx.fill();
        rctx.restore();
      }
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(albedo, true, 1, 1),
      bumpMap: configureTexture(bump, false, 1, 1),
      bumpScale: 0.025,
      roughnessMap: configureTexture(rough, false, 1, 1),
      roughness: 0.72,
      metalness: 0.72,
      envMapIntensity: 0.25,
    });
  });
}

// Аварийная связь внутри кабины лифта
export function createEmergencyPhoneMaterial() {
  return cached('emergencyPhone', () => {
    const w = 128;
    const h = 192;
    const rand = mulberry32(6521);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#332422';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#181110';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = 'rgba(206, 188, 168, 0.78)';
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('АВАР. СВЯЗЬ', w * 0.5, 32);
    // Прорези динамика
    ctx.fillStyle = '#140f0f';
    for (let y = 52; y < 108; y += 10) {
      ctx.fillRect(28, y, w - 56, 4);
    }
    // Решётка микрофона снизу
    for (let y = 134; y < 164; y += 8) {
      ctx.fillRect(36, y, w - 72, 3);
    }
    drawStains(ctx, w, h, rand, 10, 18, 14, 14, 0.34, 1.4);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.74,
      metalness: 0.42,
      envMapIntensity: 0.16,
    });
  });
}

// Внутренний пульт управления внутри кабины лифта (кнопка 2 этажа, 1, СТОП)
export function createCabinPanelMaterial() {
  return cached('cabinPanel', () => {
    const w = 160;
    const h = 320;
    const rand = mulberry32(6481);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#262927';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#141514';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.strokeStyle = 'rgba(130, 128, 118, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = 'rgba(196, 188, 168, 0.72)';
    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('КАБИНА', w * 0.5, 42);
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillStyle = 'rgba(208, 198, 174, 0.85)';
    ctx.fillText('2', 42, 114);
    ctx.fillStyle = 'rgba(165, 158, 140, 0.65)';
    ctx.fillText('1', 42, 186);
    ctx.font = 'bold 12px "Courier New", monospace';
    ctx.fillStyle = 'rgba(178, 92, 82, 0.78)';
    ctx.fillText('СТОП', w * 0.5, 276);
    drawStains(ctx, w, h, rand, 10, 20, 16, 14, 0.34, 1.4);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.68,
      metalness: 0.55,
      envMapIntensity: 0.18,
    });
  });
}

// Лицевая пластина пульта вызова лифта
export function createCallPanelMaterial() {
  return cached('callPanel', () => {
    const w = 128;
    const h = 256;
    const rand = mulberry32(6401);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d302d';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.strokeStyle = 'rgba(130, 128, 118, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = 'rgba(198, 190, 170, 0.72)';
    ctx.font = 'bold 18px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ВЫЗОВ', w * 0.5, 42);
    ctx.strokeStyle = 'rgba(186, 176, 152, 0.58)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 78);
    ctx.lineTo(w * 0.5, 58);
    ctx.moveTo(w * 0.5 - 10, 68);
    ctx.lineTo(w * 0.5, 58);
    ctx.lineTo(w * 0.5 + 10, 68);
    ctx.stroke();
    ctx.fillStyle = 'rgba(165, 156, 138, 0.45)';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('БЛ.4-02', w * 0.5, h - 22);
    drawStains(ctx, w, h, rand, 10, 22, 18, 12, 0.36, 1.4);
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.72,
      metalness: 0.55,
      envMapIntensity: 0.16,
    });
  });
}

export function createPuddleMaterial(variant = 0) {
  return cached(`puddle_${variant}`, () => _createPuddleMaterial(variant));
}

function _createPuddleMaterial(variant = 0) {
  const size = 256;
  const rand = mulberry32(5151 + variant * 977);
  const fbm = makeNoise2D(64, 5151 + variant * 1301);
  const fbmDetail = makeNoise2D(64, 8231 + variant * 613);
  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = alphaCanvas.height = size;
  const ctx = alphaCanvas.getContext('2d');
  const img = ctx.createImageData(size, size);

  // 2–3 смещённых лепестка вместо одного идеального круга (у каждой лужи свой силуэт)
  const lobeCount = 2 + (variant % 2);
  const lobes = [];
  for (let i = 0; i < lobeCount; i++) {
    const ang = rand() * Math.PI * 2;
    const off = i === 0 ? 0.04 : 0.16 + rand() * 0.22;
    lobes.push({
      cx: Math.cos(ang) * off,
      cy: Math.sin(ang) * off,
      sx: 0.78 + rand() * 0.45,
      sy: 0.78 + rand() * 0.45,
      r: i === 0 ? 0.56 + rand() * 0.1 : 0.28 + rand() * 0.18,
    });
  }
  const wetRimR = 0.09 + rand() * 0.05;
  const oilTint = variant % 3 === 0 ? 1 : 0;

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    const dy0 = (ny - 0.5) * 2;
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const dx0 = (nx - 0.5) * 2;
      const wobble = (fbm(nx, ny, 5, 4) - 0.35) * 0.44 + (fbmDetail(nx, ny, 4, 9) - 0.5) * 0.12;
      let field = 99;
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        const lx = (dx0 - l.cx) / l.sx;
        const ly = (dy0 - l.cy) / l.sy;
        const d = Math.sqrt(lx * lx + ly * ly) - l.r;
        if (d < field) field = d;
      }
      // Гладкая кромка: влажная тёмная кайма чуть шире зеркала воды
      const edge = 1 - Math.max(0, Math.min(1, (field + wobble) / 0.11));
      const rim = 1 - Math.max(0, Math.min(1, (field + wobble - wetRimR) / 0.13));
      const edgeFalloff = Math.max(0, Math.min(1, 1 - Math.max(Math.abs(dx0), Math.abs(dy0)) / 0.98));
      const mask = Math.max(edge, rim * 0.55) * Math.min(1, edgeFalloff * 3.0);
      if (mask <= 0.004) continue;

      const inner = Math.max(0, Math.min(1, edge));
      const mud = fbmDetail(nx * 1.4 + 0.3, ny * 1.4 + 0.7, 3, 6);
      const base = 28 + mud * 14;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.round(base + oilTint * inner * 4);
      img.data[idx + 1] = Math.round(base + 2 + inner * 3);
      img.data[idx + 2] = Math.round(base + (oilTint ? 4 : 1));
      img.data[idx + 3] = Math.round(mask * (inner > 0.4 ? 172 : 112));
    }
  }
  ctx.putImageData(img, 0, 0);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(alphaCanvas, true, 1, 1),
    transparent: true,
    opacity: 0.38 + (variant % 3) * 0.04,
    roughness: 0.16 + (variant % 2) * 0.05,
    metalness: 0.18 + (variant % 3) * 0.03,
    envMapIntensity: 0.65,
    depthWrite: false,
  });
}

export function createDustTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(215, 206, 185, 0.75)');
  g.addColorStop(0.5, 'rgba(180, 170, 150, 0.25)');
  g.addColorStop(1, 'rgba(180, 170, 150, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Детализированный материал промышленной 200-литровой бочки (облупленная эмаль, ржавчина, маркировка, normalMap)
export function createBarrelMaterial(variant = 'olive') {
  return cached(`barrel_${variant}`, () => _createBarrelMaterial(variant));
}

function _createBarrelMaterial(variant) {
  const size = 512;
  const rand = mulberry32(variant === 'olive' ? 5111 : 7333);
  const fbm = makeNoise2D(128, variant === 'olive' ? 2213 : 4409);
  const fbmFine = makeNoise2D(128, variant === 'olive' ? 6607 : 8803);
  const fField = buildFbmField(128, fbm, 4, 4);
  const ffField = buildFbmField(128, fbmFine, 4, 18);

  const baseCol = variant === 'olive' ? [52, 60, 48] : [68, 42, 36];

  const albedo = document.createElement('canvas');
  const height = document.createElement('canvas');
  const rough = document.createElement('canvas');
  albedo.width = height.width = rough.width = size;
  albedo.height = height.height = rough.height = size;

  const actx = albedo.getContext('2d');
  const hctx = height.getContext('2d');
  const rctx = rough.getContext('2d');
  const aImg = actx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    // Грязь и ржавчина сильнее у нижнего и верхнего канта и у обручей (v ~ 0.33 и 0.67)
    const rimWear = Math.max(0, 1 - Math.min(v, 1 - v) / 0.14);
    const hoopWear = Math.max(0, 1 - Math.min(Math.abs(v - 0.33), Math.abs(v - 0.67)) / 0.06);
    const fy = y * 0.25;

    for (let x = 0; x < size; x++) {
      const fx = x * 0.25;
      const n = sampleFieldBilinear(fField, 128, fx, fy);
      const nf = sampleFieldBilinear(ffField, 128, fx, fy);
      const grain = (Math.sin(x * 13.7 + y * 41.3) * 19531.17) % 1;
      const micro = (grain - Math.floor(grain)) * 2 - 1;

      const rustScore = n * 0.55 + nf * 0.45 + rimWear * 0.42 + hoopWear * 0.34;
      const isRust = rustScore > 0.72;
      const rustAmt = isRust ? Math.min(1, (rustScore - 0.72) / 0.14) : 0;
      const isPaintChip = rustScore > 0.68 && rustScore <= 0.72;

      let r = baseCol[0] * (0.76 + nf * 0.46) + micro * 4;
      let g = baseCol[1] * (0.76 + nf * 0.46) + micro * 4;
      let b = baseCol[2] * (0.76 + nf * 0.46) + micro * 3;
      let h = 165 + nf * 32 + micro * 8;
      let rv = 112 + n * 48 + nf * 22;

      if (isPaintChip) {
        r += 16; g += 14; b += 12;
        h += 18;
      } else if (isRust) {
        const rr = 66 + nf * 36;
        const rg = 32 + nf * 18;
        const rb = 18 + nf * 10;
        r = r * (1 - rustAmt) + rr * rustAmt;
        g = g * (1 - rustAmt) + rg * rustAmt;
        b = b * (1 - rustAmt) + rb * rustAmt;
        h = 128 + nf * 48 - rustAmt * 28;
        rv = 195 + nf * 45;
      }

      // Потемнение снизу от масла и пыли пола
      const botGrime = 0.62 + 0.38 * Math.min(1, (1 - v) / 0.25);
      r *= botGrime; g *= botGrime; b *= botGrime;

      const idx = (y * size + x) * 4;
      aImg.data[idx] = Math.max(0, Math.min(255, r));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, g));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, b));
      aImg.data[idx + 3] = 255;

      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.max(0, Math.min(255, h));
      hImg.data[idx + 3] = 255;

      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(0, Math.min(255, rv));
      rImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Тонкие металлические царапины до светлого металла
  actx.save();
  rctx.save();
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 10 + rand() * 52;
    const ang = (rand() - 0.5) * 1.4;
    actx.strokeStyle = `rgba(148, 144, 136, ${(0.18 + rand() * 0.22).toFixed(2)})`;
    actx.lineWidth = 0.7 + rand() * 0.9;
    actx.beginPath();
    actx.moveTo(x, y);
    actx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    actx.stroke();
    rctx.strokeStyle = 'rgba(42, 42, 42, 0.65)';
    rctx.lineWidth = 1.1;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    rctx.stroke();
  }
  actx.restore();
  rctx.restore();

  // Приглушённая белая полоса и техническая маркировка
  actx.save();
  actx.fillStyle = 'rgba(176, 168, 148, 0.42)';
  actx.fillRect(0, size * 0.46, size, 3);
  actx.font = 'bold 26px "Courier New", monospace';
  actx.fillStyle = 'rgba(182, 174, 152, 0.48)';
  actx.textAlign = 'center';
  const label = variant === 'olive' ? 'МАСЛО  200 л' : 'ОГНЕОПАСНО';
  actx.fillText(label, size * 0.28, size * 0.54);
  actx.fillText(label, size * 0.78, size * 0.54);
  actx.restore();

  drawStains(actx, size, size, rand, 14, 18, 15, 12, 0.34, 1.4);

  return new THREE.MeshStandardMaterial({
    map: configureTexture(albedo, true, 1, 1),
    normalMap: configureTexture(buildNormalCanvas(height, 2.5), false, 1, 1),
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughnessMap: configureTexture(rough, false, 1, 1),
    roughness: 0.72,
    metalness: 0.76,
  });
}

// Тяжёлый грязный промасленный брезент/роба монстра (тканевое переплетение, складки, потёртости, normalMap)
export function createCoatMaterial() {
  return cached('entityCoat', () => {
    const size = 512;
    const rand = mulberry32(3917);
    const fbm = makeNoise2D(96, 3911);
    const fField = buildFbmField(128, fbm, 4, 4);

    const albedo = document.createElement('canvas');
    const height = document.createElement('canvas');
    const rough = document.createElement('canvas');
    albedo.width = height.width = rough.width = size;
    albedo.height = height.height = rough.height = size;
    const actx = albedo.getContext('2d');
    const hctx = height.getContext('2d');
    const rctx = rough.getContext('2d');
    const aImg = actx.createImageData(size, size);
    const hImg = hctx.createImageData(size, size);
    const rImg = rctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const fy = y * 0.25;
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const fx = x * 0.25;
        const n = sampleFieldBilinear(fField, 128, fx, fy);
        // Вертикальные складки ткани и мелкое переплетение нитей
        const weave = ((x & 3) < 2 ? 1 : 0) ^ ((y & 3) < 2 ? 1 : 0);
        const fold = Math.sin((x / size) * Math.PI * 14 + n * 4.5) * 0.5 + 0.5;
        const wet = n < 0.36 ? (0.36 - n) / 0.36 : 0;
        const grime = 0.65 + 0.35 * (1 - v);

        const base = (5 + n * 6 + fold * 5 + weave * 1.6) * grime * (1 - wet * 0.35);
        const idx = (y * size + x) * 4;
        aImg.data[idx] = base * 1.06;
        aImg.data[idx + 1] = base * 1.0;
        aImg.data[idx + 2] = base * 0.9;
        aImg.data[idx + 3] = 255;

        const hv = 85 + fold * 95 + weave * 22 + n * 35;
        hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = Math.min(255, hv);
        hImg.data[idx + 3] = 255;

        const rv = 228 - wet * 90 + (1 - fold) * 18;
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(90, Math.min(255, rv));
        rImg.data[idx + 3] = 255;
      }
    }
    actx.putImageData(aImg, 0, 0);
    hctx.putImageData(hImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);
    drawStains(actx, size, size, rand, 18, 12, 10, 8, 0.42, 1.8);
    drawStains(actx, size, size, rand, 8, 38, 18, 14, 0.25, 1.4);

    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x11100e),
      map: configureTexture(albedo, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(height, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: configureTexture(rough, false, 1, 1),
      roughness: 0.99,
      metalness: 0.0,
      envMapIntensity: 0.02,
      side: THREE.DoubleSide,
    });
  });
}

// Прорисованная текстура жуткого искажённого лица (мягкие провалы глазниц, впалые щёки, теневой рот, без квадратов!)
export function createCreepyFaceMaterial() {
  return cached('entityFace', () => {
    const size = 512;
    const rand = mulberry32(9119);
    const fbm = makeNoise2D(96, 9103);
    const fField = buildFbmField(128, fbm, 4, 5);

    const albedo = document.createElement('canvas');
    const height = document.createElement('canvas');
    albedo.width = height.width = size;
    albedo.height = height.height = size;
    const actx = albedo.getContext('2d');
    const hctx = height.getContext('2d');
    const aImg = actx.createImageData(size, size);
    const hImg = hctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const fy = y * 0.25;
      for (let x = 0; x < size; x++) {
        const n = sampleFieldBilinear(fField, 128, x * 0.25, fy);
        const idx = (y * size + x) * 4;
        const r = 46 + n * 34;
        const g = 43 + n * 30;
        const b = 38 + n * 25;
        aImg.data[idx] = r;
        aImg.data[idx + 1] = g;
        aImg.data[idx + 2] = b;
        aImg.data[idx + 3] = 255;
        const hv = 135 + n * 58;
        hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hv;
        hImg.data[idx + 3] = 255;
      }
    }
    actx.putImageData(aImg, 0, 0);
    hctx.putImageData(hImg, 0, 0);

    // Глубокие мягкие асимметричные провалы глазниц (градиент в ЛОКАЛЬНЫХ координатах после translate!)
    const drawSocket = (cx, cy, rx, ry) => {
      actx.save();
      actx.translate(cx, cy);
      actx.scale(rx / ry, 1);
      const g = actx.createRadialGradient(0, 0, 2, 0, 0, ry);
      g.addColorStop(0.0, 'rgba(2, 1, 1, 1.0)');
      g.addColorStop(0.5, 'rgba(8, 6, 5, 0.96)');
      g.addColorStop(0.82, 'rgba(22, 18, 15, 0.52)');
      g.addColorStop(1.0, 'rgba(22, 18, 15, 0)');
      actx.fillStyle = g;
      actx.beginPath();
      actx.arc(0, 0, ry, 0, Math.PI * 2);
      actx.fill();
      actx.restore();

      hctx.save();
      hctx.translate(cx, cy);
      hctx.scale(rx / ry, 1);
      const hg = hctx.createRadialGradient(0, 0, 2, 0, 0, ry);
      hg.addColorStop(0, 'rgba(10, 10, 10, 0.95)');
      hg.addColorStop(1, 'rgba(10, 10, 10, 0)');
      hctx.fillStyle = hg;
      hctx.beginPath();
      hctx.arc(0, 0, ry, 0, Math.PI * 2);
      hctx.fill();
      hctx.restore();
    };
    drawSocket(size * 0.455, size * 0.43, 18, 22);
    drawSocket(size * 0.545, size * 0.435, 17, 20);

    // Впалые щёки и носовая тень
    drawStains(actx, size, size, rand, 12, 14, 12, 10, 0.35, 1.5);
    const noseG = actx.createRadialGradient(size * 0.5, size * 0.54, 2, size * 0.5, size * 0.54, 26);
    noseG.addColorStop(0, 'rgba(8, 6, 5, 0.88)');
    noseG.addColorStop(1, 'rgba(8, 6, 5, 0)');
    actx.fillStyle = noseG;
    actx.fillRect(size * 0.43, size * 0.48, size * 0.14, size * 0.12);

    // Мягкий узкий рваный тёмный рот с морщинами (не круглая дыра!)
    actx.save();
    actx.translate(size * 0.5, size * 0.65);
    actx.scale(0.36, 1.0);
    const mouthG = actx.createRadialGradient(0, 0, 2, 0, 0, 42);
    mouthG.addColorStop(0, 'rgba(3, 1, 1, 0.98)');
    mouthG.addColorStop(0.55, 'rgba(14, 7, 6, 0.86)');
    mouthG.addColorStop(1, 'rgba(26, 20, 16, 0)');
    actx.fillStyle = mouthG;
    actx.beginPath();
    actx.arc(0, 0, 42, 0, Math.PI * 2);
    actx.fill();
    actx.restore();

    // Полосы старых шрамов/трещин кожи и грязь
    actx.save();
    actx.strokeStyle = 'rgba(22, 14, 12, 0.55)';
    for (let i = 0; i < 18; i++) {
      const sx = size * (0.28 + rand() * 0.44);
      const sy = size * (0.25 + rand() * 0.52);
      actx.lineWidth = 0.9 + rand() * 1.4;
      actx.beginPath();
      actx.moveTo(sx, sy);
      actx.lineTo(sx + (rand() - 0.5) * 34, sy + 10 + rand() * 28);
      actx.stroke();
    }
    actx.restore();

    // Едва заметные тусклые блики глубоко в глазах
    for (const [ex, ey] of [[size * 0.41, size * 0.425], [size * 0.59, size * 0.435]]) {
      const eg = actx.createRadialGradient(ex, ey, 0, ex, ey, 6);
      eg.addColorStop(0, 'rgba(155, 148, 132, 0.65)');
      eg.addColorStop(1, 'rgba(155, 148, 132, 0)');
      actx.fillStyle = eg;
      actx.beginPath();
      actx.arc(ex, ey, 6, 0, Math.PI * 2);
      actx.fill();
    }

    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x2c2823),
      map: configureTexture(albedo, true, 1, 1),
      normalMap: configureTexture(buildNormalCanvas(height, 2.2), false, 1, 1),
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughness: 0.96,
      metalness: 0.01,
      envMapIntensity: 0.03,
    });
  });
}

// Декали лицевой панели акустического датчика (трафарет, маркировка, заклёпки, потёртость)
export function createSensorFaceMaterial() {
  return cached('sensorFace', () => {
    const w = 256;
    const h = 184;
    const rand = mulberry32(4417);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#252421';
    ctx.fillRect(0, 0, w, h);

    // Лёгкая неоднородность крашеного алюминия
    for (let i = 0; i < 180; i++) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(60, 58, 52, 0.14)' : 'rgba(14, 13, 12, 0.18)';
      ctx.fillRect(x, y, 4 + rand() * 14, 2 + rand() * 8);
    }

    // Утопленная рамка панели
    ctx.strokeStyle = 'rgba(12, 11, 10, 0.85)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = 'rgba(84, 80, 72, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // Узкая полоса-предупреждение сверху справа
    ctx.fillStyle = '#735a2f';
    ctx.fillRect(146, 26, 82, 8);
    ctx.fillStyle = '#1b1a18';
    for (let x = 146; x < 228; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 26); ctx.lineTo(x + 7, 26); ctx.lineTo(x + 3, 34); ctx.lineTo(x - 4, 34);
      ctx.closePath();
      ctx.fill();
    }

    // Трафаретная маркировка датчика (тот же шрифт, что на стенах)
    ctx.fillStyle = 'rgba(162, 152, 126, 0.72)';
    ctx.font = 'bold 20px "Courier New", Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('АС-4', 150, 128);
    ctx.font = 'bold 12px "Courier New", Consolas, monospace';
    ctx.fillStyle = 'rgba(130, 124, 110, 0.62)';
    ctx.fillText('АКУСТ.', 150, 146);

    // Тонкие вент-прорези снизу
    ctx.fillStyle = '#0e0d0c';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(148 + i * 20, 158, 12, 4);
    }

    // Микро-заклёпки по краям панели
    for (const [rx, ry] of [[20, 20], [w - 20, 20], [20, h - 20], [w - 20, h - 20]]) {
      ctx.fillStyle = '#121110';
      ctx.beginPath(); ctx.arc(rx, ry, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#48453e';
      ctx.beginPath(); ctx.arc(rx - 0.5, ry - 0.5, 2.8, 0, Math.PI * 2); ctx.fill();
    }

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.78,
      metalness: 0.36,
      envMapIntensity: 0.18,
    });
  });
}

// Перфорированная металлическая сетка микрофона датчика
export function createMicGrilleMaterial() {
  return cached('micGrille', () => {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d2b27';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#0a0908';
    for (let y = 6; y < size; y += 8) {
      const off = ((y / 8) % 2) * 4;
      for (let x = 6 + off; x < size; x += 8) {
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.72,
      metalness: 0.48,
      envMapIntensity: 0.22,
    });
  });
}

// Текстура старого печатного листа-журнала (складка, сырые пятна, штамп, строки)
export function createNotePaperMaterial() {
  return cached('notePaper', () => {
    const w = 256;
    const h = 340;
    const rand = mulberry32(7731);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#bfb498';
    ctx.fillRect(0, 0, w, h);

    // Пожелтевшие края и пятна сырости
    const edgeG = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, h * 0.62);
    edgeG.addColorStop(0, 'rgba(180, 168, 138, 0)');
    edgeG.addColorStop(1, 'rgba(92, 76, 52, 0.52)');
    ctx.fillStyle = edgeG;
    ctx.fillRect(0, 0, w, h);

    drawStains(ctx, w, h, rand, 10, 62, 50, 34, 0.22, 1.1);

    // Горизонтальный сгиб листа посередине
    const foldG = ctx.createLinearGradient(0, h * 0.48, 0, h * 0.53);
    foldG.addColorStop(0, 'rgba(40, 34, 24, 0)');
    foldG.addColorStop(0.5, 'rgba(40, 34, 24, 0.28)');
    foldG.addColorStop(1, 'rgba(255, 248, 224, 0.16)');
    ctx.fillStyle = foldG;
    ctx.fillRect(0, h * 0.48, w, h * 0.05);

    // Штамп и шапка документа
    ctx.strokeStyle = 'rgba(98, 36, 30, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, 84, 30);
    ctx.fillStyle = 'rgba(98, 36, 30, 0.62)';
    ctx.font = 'bold 14px "Courier New", Consolas, monospace';
    ctx.fillText('БЛОК 4', 32, 42);

    ctx.fillStyle = 'rgba(34, 30, 26, 0.72)';
    ctx.font = 'bold 11px "Courier New", Consolas, monospace';
    ctx.fillText('СМЕНА № 14', 128, 36);
    ctx.fillRect(22, 66, w - 44, 1.5);

    // Строки текста (с естественной разной длиной и пробелами)
    ctx.fillStyle = 'rgba(32, 28, 24, 0.62)';
    let y = 88;
    for (let i = 0; i < 14; i++) {
      if (i === 5 || i === 10) { y += 10; continue; }
      const lw = 115 + rand() * 88;
      let x = 22;
      while (x < 22 + lw) {
        const seg = 14 + rand() * 34;
        ctx.fillRect(x, y, Math.min(seg, 22 + lw - x), 4);
        x += seg + 6 + rand() * 5;
      }
      y += 15;
    }

    // Косой мазок подписи снизу справа
    ctx.strokeStyle = 'rgba(30, 32, 46, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(148, 304);
    ctx.quadraticCurveTo(176, 288, 194, 302);
    ctx.quadraticCurveTo(208, 308, 224, 294);
    ctx.stroke();

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.94,
      metalness: 0.01,
      emissive: 0x262219,
      emissiveIntensity: 0.24,
    });
  });
}

// Перфорированные жалюзи вентиляционной решётки (глубокая тень между ламелями)
export function createVentGrilleMaterial() {
  return cached('ventGrille', () => {
    const w = 256;
    const h = 128;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070707';
    ctx.fillRect(0, 0, w, h);

    // Внешняя металлическая рамка
    ctx.strokeStyle = '#363530';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);

    // Поперечные ламели жалюзи с мягким градиентом верхней кромки
    for (let y = 18; y < h - 14; y += 13) {
      const g = ctx.createLinearGradient(0, y, 0, y + 8);
      g.addColorStop(0, '#41403b');
      g.addColorStop(0.45, '#252420');
      g.addColorStop(1, '#090908');
      ctx.fillStyle = g;
      ctx.fillRect(14, y, w - 28, 7);
    }

    // Две вертикальные перемычки-тяги
    ctx.fillStyle = '#2d2c28';
    ctx.fillRect(w * 0.34, 14, 6, h - 28);
    ctx.fillRect(w * 0.66 - 6, 14, 6, h - 28);

    // Угловые винты рамки
    for (const [rx, ry] of [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10]]) {
      ctx.fillStyle = '#181715';
      ctx.beginPath(); ctx.arc(rx, ry, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#525049';
      ctx.beginPath(); ctx.arc(rx - 0.5, ry - 0.5, 2.4, 0, Math.PI * 2); ctx.fill();
    }

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      roughness: 0.78,
      metalness: 0.34,
      envMapIntensity: 0.16,
    });
  });
}

// Лицевая панель главного электрощитка: PBR молотковая эмаль, ржавчина, потёртости, вольтметр, трафарет 380В
export function createPanelFaceMaterial() {
  return cached('panelFace', () => {
    const w = 512;
    const h = 560;
    const rand = mulberry32(6019);
    const fbm = makeNoise2D(64, 6019);
    const c = document.createElement('canvas');
    const bump = document.createElement('canvas');
    const rough = document.createElement('canvas');
    const metal = document.createElement('canvas');
    c.width = bump.width = rough.width = metal.width = w;
    c.height = bump.height = rough.height = metal.height = h;
    const ctx = c.getContext('2d');
    const bctx = bump.getContext('2d');
    const rctx = rough.getContext('2d');
    const mctx = metal.getContext('2d');

    const aImg = ctx.createImageData(w, h);
    const bImg = bctx.createImageData(w, h);
    const rImg = rctx.createImageData(w, h);
    const mImg = mctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const n = fbm(u, v, 5, 6);
        const nf = fbm(u + 0.31, v + 0.57, 4, 16);
        const hammer = (nf - 0.5) * 20;
        const edgeDist = Math.min(u, 1 - u, v, 1 - v);
        const edgeWear = Math.max(0, 1 - edgeDist / 0.05) * nf;
        const rust = Math.max(0, (n - 0.58) * 2.1 + (v > 0.78 ? (v - 0.78) * 1.4 : 0) * nf);

        let rr = 48 + (n - 0.5) * 22 + hammer * 0.65;
        let rg = 52 + (n - 0.5) * 20 + hammer * 0.65;
        let rb = 45 + (n - 0.5) * 18 + hammer * 0.58;
        rr = rr * (1 - rust * 0.65) + 96 * rust * 0.65 + edgeWear * 32;
        rg = rg * (1 - rust * 0.65) + 49 * rust * 0.65 + edgeWear * 26;
        rb = rb * (1 - rust * 0.65) + 29 * rust * 0.65 + edgeWear * 20;

        const idx = (y * w + x) * 4;
        aImg.data[idx] = Math.max(16, Math.min(180, rr));
        aImg.data[idx + 1] = Math.max(16, Math.min(176, rg));
        aImg.data[idx + 2] = Math.max(14, Math.min(168, rb));
        aImg.data[idx + 3] = 255;

        const hv = Math.max(0, Math.min(255, Math.round(135 + hammer * 2.2 - rust * 38)));
        bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = hv;
        bImg.data[idx + 3] = 255;

        const rv = Math.max(90, Math.min(250, Math.round(168 + rust * 72 - edgeWear * 48)));
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;

        const mv = Math.max(32, Math.min(215, Math.round(132 - rust * 88 + edgeWear * 68)));
        mImg.data[idx] = mImg.data[idx + 1] = mImg.data[idx + 2] = mv;
        mImg.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(aImg, 0, 0);
    bctx.putImageData(bImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);
    mctx.putImageData(mImg, 0, 0);

    // Внутренний утопленный шов дверцы
    ctx.strokeStyle = 'rgba(10, 10, 9, 0.92)';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    bctx.strokeStyle = '#303030';
    bctx.lineWidth = 9;
    bctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.strokeStyle = 'rgba(116, 118, 106, 0.30)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, w - 52, h - 52);

    // Утопленная тёмная ниша под 3 предохранителя с копотью над контактами
    ctx.fillStyle = '#151513';
    ctx.fillRect(62, 178, w - 124, 210);
    bctx.fillStyle = '#242424';
    bctx.fillRect(62, 178, w - 124, 210);
    rctx.fillStyle = '#dadada';
    rctx.fillRect(62, 178, w - 124, 210);
    mctx.fillStyle = '#1c1c1c';
    mctx.fillRect(62, 178, w - 124, 210);
    ctx.strokeStyle = '#40413a';
    ctx.lineWidth = 4;
    ctx.strokeRect(62, 178, w - 124, 210);
    for (let i = 0; i < 3; i++) {
      const sx = 118 + i * 138;
      const scorch = ctx.createRadialGradient(sx, 198, 4, sx, 198, 46);
      scorch.addColorStop(0, 'rgba(10, 9, 8, 0.65)');
      scorch.addColorStop(1, 'rgba(10, 9, 8, 0)');
      ctx.fillStyle = scorch;
      ctx.fillRect(sx - 50, 178, 100, 70);
    }

    // Потёртая табличка 380 В с винтами и сколами
    ctx.fillStyle = '#8d6c32';
    ctx.fillRect(66, 62, 176, 66);
    ctx.strokeStyle = '#262116';
    ctx.lineWidth = 3;
    ctx.strokeRect(66, 62, 176, 66);
    bctx.fillStyle = '#c8c8c8';
    bctx.fillRect(66, 62, 176, 66);
    drawStains(ctx, w, h, rand, 12, 16, 18, 14, 0.34, 1.5);
    ctx.fillStyle = '#181612';
    ctx.font = 'bold 34px "Courier New", Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('380 В', 154, 96);
    ctx.font = 'bold 14px "Courier New", Consolas, monospace';
    ctx.fillText('ОПАСНО', 154, 118);
    for (const [px, py] of [[74, 70], [234, 70], [74, 120], [234, 120]]) {
      ctx.fillStyle = '#2b2820';
      ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill();
    }

    // Аналоговый вольтметр сверху справа с пожелтевшим циферблатом, тенью стрелки и бликом стекла
    ctx.fillStyle = '#171715';
    ctx.beginPath(); ctx.arc(366, 98, 52, 0, Math.PI * 2); ctx.fill();
    const dialG = ctx.createRadialGradient(362, 92, 6, 366, 98, 44);
    dialG.addColorStop(0, '#c0b89e');
    dialG.addColorStop(0.75, '#9d957d');
    dialG.addColorStop(1, '#6e6856');
    ctx.fillStyle = dialG;
    ctx.beginPath(); ctx.arc(366, 98, 42, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#201e1a';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * 1.15 + (i / 16) * Math.PI * 0.7;
      const major = i % 2 === 0;
      ctx.beginPath();
      ctx.moveTo(366 + Math.cos(a) * (major ? 26 : 30), 108 + Math.sin(a) * (major ? 26 : 30));
      ctx.lineTo(366 + Math.cos(a) * 36, 108 + Math.sin(a) * 36);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(138, 42, 34, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(366, 108, 37, Math.PI * 1.66, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(368, 110); ctx.lineTo(342, 84); ctx.stroke();
    ctx.strokeStyle = '#8f2d2a';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(366, 108); ctx.lineTo(340, 82); ctx.stroke();
    ctx.fillStyle = '#1b1a18';
    ctx.beginPath(); ctx.arc(366, 108, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 14px "Courier New", Consolas, monospace';
    ctx.fillText('V', 366, 126);
    // Диагональный блик стекла
    rctx.fillStyle = '#484848';
    rctx.beginPath(); rctx.arc(366, 98, 42, 0, Math.PI * 2); rctx.fill();
    ctx.strokeStyle = 'rgba(225, 232, 226, 0.16)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(336, 116); ctx.lineTo(392, 68); ctx.stroke();

    // Подписи секций и царапины
    ctx.fillStyle = 'rgba(176, 168, 146, 0.72)';
    ctx.font = 'bold 20px "Courier New", Consolas, monospace';
    for (let i = 0; i < 3; i++) {
      ctx.fillText(['I', 'II', 'III'][i], 118 + i * 138, 412);
    }
    ctx.fillStyle = 'rgba(138, 130, 108, 0.56)';
    ctx.font = 'bold 18px "Courier New", Consolas, monospace';
    ctx.fillText('ЩИТ ЛИФТА · Б-4', w * 0.5, 498);

    // Вертикальные потёртости, царапины и подтёки ржавчины от заклёпок
    for (let s = 0; s < 42; s++) {
      const sx = rand() * w;
      const sy = rand() * h;
      const len = 8 + rand() * 32;
      ctx.strokeStyle = `rgba(148, 144, 134, ${0.07 + rand() * 0.12})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (rand() - 0.5) * 14, sy + len);
      ctx.stroke();
    }
    for (const [rx, ry] of [[38, 38], [w - 38, 38], [38, h - 38], [w - 38, h - 38], [38, h * 0.5], [w - 38, h * 0.5]]) {
      const drip = ctx.createLinearGradient(rx, ry, rx, ry + 34);
      drip.addColorStop(0, 'rgba(92, 48, 28, 0.42)');
      drip.addColorStop(1, 'rgba(92, 48, 28, 0)');
      ctx.fillStyle = drip;
      ctx.fillRect(rx - 3, ry, 6, 34);
      ctx.fillStyle = '#141412';
      ctx.beginPath(); ctx.arc(rx, ry, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#50524a';
      ctx.beginPath(); ctx.arc(rx - 1, ry - 1, 3.6, 0, Math.PI * 2); ctx.fill();
      bctx.fillStyle = '#f0f0f0';
      bctx.beginPath(); bctx.arc(rx, ry, 6, 0, Math.PI * 2); bctx.fill();
    }

    return new THREE.MeshStandardMaterial({
      map: configureTexture(c, true, 1, 1),
      bumpMap: configureTexture(bump, false, 1, 1),
      bumpScale: 0.026,
      roughnessMap: configureTexture(rough, false, 1, 1),
      metalnessMap: configureTexture(metal, false, 1, 1),
      roughness: 0.84,
      metalness: 0.55,
      envMapIntensity: 0.22,
    });
  });
}

// Плавная оптика отражателя фонарика без концентрических колец и ступенчатых полос (512×512 + честный дизеринг)
export function createFlashlightGoboTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const c = size * 0.5;
  const invC = 1 / c;
  const smoothstep = (e0, e1, v) => {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - c) * invC;
      const dy = (y - c) * invC;
      const r = Math.hypot(dx, dy);
      if (r >= 0.99) {
        const idx = (y * size + x) * 4;
        img.data[idx + 3] = 255;
        continue;
      }

      // Монотонное плавное падение без колец: ядро -> корона -> широкая мягкая засветка до нуля
      const hotspot = Math.exp(-r * r * 11.5) * 0.62;
      const corona = Math.exp(-r * r * 3.4) * 0.34;
      const spill = (1 - smoothstep(0.0, 0.98, r)) * 0.28;
      const edgeFade = 1 - smoothstep(0.68, 0.98, r);
      const lum = Math.min(1, (hotspot + corona + spill) * edgeFade);
      const warmShift = Math.min(1, r * 1.1);

      // Честный несмещённый дизеринг (убирает ступенчатый бандинг в тёмной зоне луча)
      const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      const dither = (h - Math.floor(h) - 0.5) * 2.2;

      const idx = (y * size + x) * 4;
      img.data[idx] = Math.max(0, Math.min(255, Math.round(lum * 255 + dither)));
      img.data[idx + 1] = Math.max(0, Math.min(255, Math.round(lum * (252 - warmShift * 12) + dither)));
      img.data[idx + 2] = Math.max(0, Math.min(255, Math.round(lum * (244 - warmShift * 26) + dither)));
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// Мягкая текстура конуса света под потолочной лампой
export function createLightConeTexture() {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, 'rgba(255, 250, 232, 0.24)');
  g.addColorStop(0.35, 'rgba(235, 226, 200, 0.10)');
  g.addColorStop(1.0, 'rgba(220, 210, 185, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Мягкий ореол вокруг горящей лампы
export function createLightHaloTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(255, 250, 232, 0.52)');
  g.addColorStop(0.32, 'rgba(235, 222, 192, 0.18)');
  g.addColorStop(1.0, 'rgba(220, 206, 175, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Контактная AO-тень под мебелью, ящиками и бочками (убирает ощущение «парящих» объектов)
export function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.36)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Периметральный градиент AO вдоль стыка стена-пол и стена-потолок (v=0 — край стены, v=1 — открытое пространство)
export function createEdgeAOTexture() {
  return cached('edgeAO', () => {
    const w = 16;
    const h = 128;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      // Плотный контактный AO в стыке (v=0) + мягкое затухание в центр
      const t = 1 - y / (h - 1);
      const baseAlpha = Math.pow(t, 1.65) * 228;
      for (let x = 0; x < w; x++) {
        const wave = 0.88 + 0.24 * Math.sin(x * 0.21) * Math.cos(x * 0.07);
        const alpha = Math.min(242, Math.round(baseAlpha * wave));
        const idx = (y * w + x) * 4;
        img.data[idx] = 6;
        img.data[idx + 1] = 5;
        img.data[idx + 2] = 4;
        img.data[idx + 3] = alpha;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  });
}

// Отдельная полоса AO для пола с запечённой пылью, песком и мелкой крошкой (0 лишних полигонов и draw calls!)
export function createEdgeAOFloorTexture() {
  return cached('edgeAOFloor', () => {
    const w = 128;
    const h = 128;
    const rand = mulberry32(4179);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const t = 1 - y / (h - 1);
      const baseAlpha = Math.pow(t, 1.55) * 234;
      for (let x = 0; x < w; x++) {
        const wave = 0.86 + 0.28 * Math.sin(x * 0.16) * Math.cos(x * 0.09);
        const alpha = Math.min(246, Math.round(baseAlpha * wave));
        const idx = (y * w + x) * 4;
        img.data[idx] = 7;
        img.data[idx + 1] = 6;
        img.data[idx + 2] = 5;
        img.data[idx + 3] = alpha;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Разнородные пыльные вкрапления, песок и крошка штукатурки у стыка со стеной
    for (let i = 0; i < 190; i++) {
      const px = rand() * w;
      const py = h - 3 - Math.pow(rand(), 2.0) * 56;
      const rx = 0.9 + rand() * 2.8;
      const ry = rx * (0.55 + rand() * 0.65);
      const tone = rand() < 0.35 ? 24 + Math.floor(rand() * 20) : 52 + Math.floor(rand() * 42);
      ctx.fillStyle = `rgba(${tone + 6},${tone + 2},${tone - 4},${(0.45 + rand() * 0.42).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  });
}

// Сырой сколотый бетон с щебнем и микротрещинами (для обломков на полу у разломов углов)
export function createBrokenConcreteMaterial() {
  return cached('brokenConcrete', () => {
    const size = 256;
    const fbm = makeNoise2D(64, 5179);
    const rand = mulberry32(5179);
    const albedo = document.createElement('canvas');
    const bump = document.createElement('canvas');
    const rough = document.createElement('canvas');
    albedo.width = bump.width = rough.width = size;
    albedo.height = bump.height = rough.height = size;
    const actx = albedo.getContext('2d');
    const bctx = bump.getContext('2d');
    const rctx = rough.getContext('2d');
    const aImg = actx.createImageData(size, size);
    const bImg = bctx.createImageData(size, size);
    const rImg = rctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const v = y / size;
        const n1 = fbm(u, v, 5, 5);
        const n2 = fbm(u + 0.31, v + 0.73, 4, 14);
        const grit = (rand() - 0.5) * 18;
        const base = 66 + (n1 - 0.5) * 44 + (n2 - 0.5) * 28 + grit;
        const idx = (y * size + x) * 4;
        aImg.data[idx] = Math.max(24, Math.min(130, base * 1.02));
        aImg.data[idx + 1] = Math.max(22, Math.min(126, base * 0.99));
        aImg.data[idx + 2] = Math.max(20, Math.min(120, base * 0.92));
        aImg.data[idx + 3] = 255;
        const hVal = Math.max(0, Math.min(255, Math.round(n1 * 150 + n2 * 95 + (rand() - 0.5) * 35)));
        bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = hVal;
        bImg.data[idx + 3] = 255;
        const rv = Math.max(210, Math.min(255, Math.round(238 - n2 * 24)));
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;
      }
    }
    actx.putImageData(aImg, 0, 0);
    bctx.putImageData(bImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);
    // Мелкие зёрна щебня и крошки внутри слома
    for (let i = 0; i < 65; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const rad = 1.5 + rand() * 3.8;
      const tone = 42 + Math.floor(rand() * 58);
      actx.fillStyle = `rgb(${tone + 4}, ${tone + 1}, ${tone - 3})`;
      actx.beginPath();
      actx.arc(px, py, rad, 0, Math.PI * 2);
      actx.fill();
      bctx.fillStyle = `rgb(${150 + Math.floor(rand() * 80)}, ${150 + Math.floor(rand() * 80)}, 180)`;
      bctx.beginPath();
      bctx.arc(px, py, rad, 0, Math.PI * 2);
      bctx.fill();
    }
    return new THREE.MeshStandardMaterial({
      map: configureTexture(albedo, true, 1, 1),
      bumpMap: configureTexture(bump, false, 1, 1),
      bumpScale: 0.04,
      roughnessMap: configureTexture(rough, false, 1, 1),
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.08,
    });
  });
}

// Рифлёная ржавая арматура А3/А400 (диагональные рёбра, окалина, коррозия)
export function createRebarMaterial() {
  return cached('rebarRibbed', () => {
    const w = 128;
    const h = 256;
    const fbm = makeNoise2D(64, 7309);
    const rand = mulberry32(7309);
    const albedo = document.createElement('canvas');
    const norm = document.createElement('canvas');
    const rough = document.createElement('canvas');
    const metal = document.createElement('canvas');
    albedo.width = norm.width = rough.width = metal.width = w;
    albedo.height = norm.height = rough.height = metal.height = h;
    const actx = albedo.getContext('2d');
    const nctx = norm.getContext('2d');
    const rctx = rough.getContext('2d');
    const mctx = metal.getContext('2d');
    const aImg = actx.createImageData(w, h);
    const rImg = rctx.createImageData(w, h);
    const mImg = mctx.createImageData(w, h);
    const hField = new Float32Array(w * h);

    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const n = fbm(u, v, 4, 6);
        const pit = fbm(u + 0.41, v + 0.27, 4, 14);
        // Две продольные ребра + серповидное диагональное рифление арматуры
        const sideSeam = Math.exp(-Math.pow((Math.abs(u - 0.5) - 0.48) * 28, 2)) + Math.exp(-Math.pow(u * 28, 2));
        const chev = Math.sin((v * 22 + (u < 0.5 ? u : 1 - u) * 3.4) * Math.PI * 2);
        const rib = Math.max(0, chev) * (1 - sideSeam * 0.5);
        const height = 0.35 + rib * 0.48 + sideSeam * 0.22 + (n - 0.5) * 0.16 - pit * 0.12;
        hField[y * w + x] = height;

        // Смесь тёмной окалины и рыже-бурой пластовой ржавчины
        const rust = Math.max(0, Math.min(1, (n - 0.26) * 1.65 + (1 - rib) * 0.28 + (rand() - 0.5) * 0.1));
        const baseIron = 46 + rib * 24 + sideSeam * 12;
        const rr = baseIron * (1 - rust) + (112 + pit * 46) * rust;
        const rg = baseIron * (1 - rust) + (56 + pit * 28) * rust;
        const rb = baseIron * (1 - rust) + (30 + pit * 16) * rust;

        const idx = (y * w + x) * 4;
        aImg.data[idx] = Math.max(18, Math.min(175, rr));
        aImg.data[idx + 1] = Math.max(16, Math.min(125, rg));
        aImg.data[idx + 2] = Math.max(14, Math.min(95, rb));
        aImg.data[idx + 3] = 255;

        const rv = Math.round(145 + rust * 102 - rib * 24);
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.max(95, Math.min(252, rv));
        rImg.data[idx + 3] = 255;

        const mv = Math.round(195 * (1 - rust * 0.85));
        mImg.data[idx] = mImg.data[idx + 1] = mImg.data[idx + 2] = Math.max(18, Math.min(210, mv));
        mImg.data[idx + 3] = 255;
      }
    }
    actx.putImageData(aImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);
    mctx.putImageData(mImg, 0, 0);

    const nImg = nctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const l = hField[y * w + ((x - 1 + w) % w)];
        const r = hField[y * w + ((x + 1) % w)];
        const u = hField[((y - 1 + h) % h) * w + x];
        const d = hField[((y + 1) % h) * w + x];
        const nx = (l - r) * 3.8;
        const ny = (u - d) * 3.8;
        const nz = 1;
        const len = Math.hypot(nx, ny, nz);
        const idx = (y * w + x) * 4;
        nImg.data[idx] = Math.round((nx / len * 0.5 + 0.5) * 255);
        nImg.data[idx + 1] = Math.round((ny / len * 0.5 + 0.5) * 255);
        nImg.data[idx + 2] = Math.round((nz / len * 0.5 + 0.5) * 255);
        nImg.data[idx + 3] = 255;
      }
    }
    nctx.putImageData(nImg, 0, 0);

    return new THREE.MeshStandardMaterial({
      map: configureTexture(albedo, true, 1, 2),
      normalMap: configureTexture(norm, false, 1, 2),
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: configureTexture(rough, false, 1, 2),
      metalnessMap: configureTexture(metal, false, 1, 2),
      roughness: 0.92,
      metalness: 0.78,
      envMapIntensity: 0.36,
    });
  });
}

// Неравномерная декаль масляного/влажного пятна для разбивки повторяющейся плитки пола
export function createFloorGrimeTexture() {
  return cached('floorGrime', () => {
    const size = 256;
    const fbm = makeNoise2D(64, 8821);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x / size - 0.5) * 2;
        const dy = (y / size - 0.5) * 2;
        const r = Math.hypot(dx, dy);
        const n = fbm(x / size, y / size, 4, 4);
        const mask = Math.max(0, 1 - (r + (n - 0.5) * 0.65) / 0.88);
        const alpha = Math.round(Math.pow(mask, 1.8) * 165);
        const idx = (y * size + x) * 4;
        img.data[idx] = 14 + Math.round(n * 12);
        img.data[idx + 1] = 13 + Math.round(n * 10);
        img.data[idx + 2] = 10 + Math.round(n * 8);
        img.data[idx + 3] = alpha;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Мелкая крошка и пыль в пятне грязи (0 лишних draw calls)
    const gRand = mulberry32(8829);
    for (let i = 0; i < 95; i++) {
      const ang = gRand() * Math.PI * 2;
      const dist = Math.pow(gRand(), 0.7) * size * 0.34;
      const px = size * 0.5 + Math.cos(ang) * dist;
      const py = size * 0.5 + Math.sin(ang) * dist;
      const s = 1 + gRand() * 2.4;
      const v = 32 + Math.floor(gRand() * 34);
      ctx.fillStyle = `rgba(${v + 4},${v},${v - 4},${(0.45 + gRand() * 0.35).toFixed(2)})`;
      ctx.fillRect(px, py, s, s);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  });
}

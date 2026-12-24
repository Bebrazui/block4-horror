import * as THREE from 'three';
import { findPath, worldToTile, tileToWorld, isWalkable } from './level.js';

// Процедурный шум для органичного дымового сгустка «Эхо» (без векторных кругов и палок)
function makeHash2(x, y, seed) {
  const v = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return v - Math.floor(v);
}

function vNoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = makeHash2(ix, iy, seed);
  const b = makeHash2(ix + 1, iy, seed);
  const c = makeHash2(ix, iy + 1, seed);
  const d = makeHash2(ix + 1, iy + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm2(x, y, seed) {
  return (
    vNoise(x, y, seed) * 0.52 +
    vNoise(x * 2.07, y * 2.07, seed + 13) * 0.28 +
    vNoise(x * 4.31, y * 4.31, seed + 29) * 0.14 +
    vNoise(x * 8.63, y * 8.63, seed + 53) * 0.06
  );
}

function createAnomalySmokeTexture(isCore) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const seed = isCore ? 41.3 : 89.7;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size - 0.5) * 2;
      const ny = (y / size - 0.5) * 2;
      const r = Math.hypot(nx, ny);
      if (r >= 1.0) continue;

      // Доменное искажение координат для рваных клубов дыма вместо ровного круга
      const wx = fbm2(nx * 2.4 + 3.1, ny * 2.4 + 1.7, seed) - 0.5;
      const wy = fbm2(nx * 2.4 + 7.4, ny * 2.4 + 5.2, seed + 7) - 0.5;
      const n = fbm2(nx * 3.1 + wx * 2.1, ny * 3.1 + wy * 2.1, seed + 19);
      const fine = fbm2(nx * 7.2 + wx * 1.4, ny * 7.2 + wy * 1.4, seed + 41);

      const radial = Math.max(0, 1 - r);
      const idx = (y * size + x) * 4;
      if (isCore) {
        const body = Math.max(0, radial * 1.25 - 0.18 + (n - 0.45) * 0.72);
        const alpha = Math.pow(Math.min(1, body), 1.6) * Math.min(1, radial * 2.6);
        const rim = Math.max(0, 1 - Math.abs(r - 0.48) * 3.2) * fine;
        const tone = 8 + Math.round(rim * 72 + (fine - 0.3) * 18);
        img.data[idx] = Math.max(4, Math.min(130, tone + 2));
        img.data[idx + 1] = Math.max(4, Math.min(126, tone));
        img.data[idx + 2] = Math.max(5, Math.min(124, tone - 2));
        img.data[idx + 3] = Math.max(0, Math.min(255, Math.round(alpha * 235)));
      } else {
        const wisp = Math.max(0, (n - 0.34) * 1.65) * Math.pow(radial, 1.35);
        const streak = 0.65 + fine * 0.55;
        const alpha = Math.min(1, wisp * streak * 1.1);
        const tone = 62 + Math.round(fine * 58);
        img.data[idx] = tone + 3;
        img.data[idx + 1] = tone;
        img.data[idx + 2] = tone - 4;
        img.data[idx + 3] = Math.max(0, Math.min(255, Math.round(alpha * 155)));
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class StalkerEntity {
  constructor(scene, spawnPos, patrolTiles) {
    this.scene = scene;
    this.patrolTiles = patrolTiles;
    this.pos = new THREE.Vector3(spawnPos.x, 0, spawnPos.z);
    this.mode = 'patrol'; // 'patrol' | 'investigate' | 'chase'
    this.path = [];
    this.pathTimer = 0;
    this.investigateTarget = null;
    this.memoryTimer = 0;
    this.moving = false;
    this.yaw = 0;
    this.spottedPlayed = false;
    this.stepTimer = 0;
    this.lungeTimer = 0;
    this.lungeCooldown = 4.0;
    this.lungeActive = false;
    this.lastCause = 'echo'; // 'echo' | 'sensor'
    this.sensorTimer = 0;
    this.time = 0;

    // 4-слойный объёмный дым/пустота: плотное ядро + медленно вращающиеся пепельные пряди
    this.root = new THREE.Group();
    this.root.position.set(spawnPos.x, 0, spawnPos.z);
    const coreTex = createAnomalySmokeTexture(true);
    const wispTex = createAnomalySmokeTexture(false);
    this.cloudSprites = [];
    for (let i = 0; i < 4; i++) {
      const isCore = i < 2;
      const mat = new THREE.SpriteMaterial({
        map: isCore ? coreTex : wispTex,
        transparent: true,
        opacity: isCore ? 0.84 - i * 0.14 : 0.42 - (i - 2) * 0.1,
        depthWrite: false,
        rotation: i * 1.4,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(0, 0.78 + i * 0.34, 0);
      const bw = isCore ? 1.05 + i * 0.18 : 1.45 + (i - 2) * 0.3;
      sp.scale.set(bw, bw * (isCore ? 1.38 : 1.25), 1);
      this.root.add(sp);
      this.cloudSprites.push(sp);
    }
    this.scene.add(this.root);
  }

  reset(spawnPos) {
    this.pos.set(spawnPos.x, 0, spawnPos.z);
    this.root.position.set(spawnPos.x, 0, spawnPos.z);
    this.mode = 'patrol';
    this.path = [];
    this.pathTimer = 0;
    this.investigateTarget = null;
    this.memoryTimer = 0;
    this.spottedPlayed = false;
    this.stepTimer = 0;
    this.lungeTimer = 0;
    this.lungeCooldown = 4.0;
    this.lungeActive = false;
    this.lastCause = 'echo';
    this.sensorTimer = 0;
  }

  hearNoise(worldPos, loudness = 1.0, source = 'echo') {
    const dist = Math.hypot(worldPos.x - this.pos.x, worldPos.z - this.pos.z);
    if (dist > 17 * loudness) return;
    this.investigateTarget = new THREE.Vector3(worldPos.x, 0, worldPos.z);
    if (source === 'sensor') {
      this.lastCause = 'sensor';
      this.sensorTimer = 8.0;
    }
    if (loudness >= 1.45) {
      this.mode = dist < 7.5 ? 'chase' : 'investigate';
    } else if (this.mode !== 'chase') {
      this.mode = 'investigate';
    }
    this.pathTimer = 0;
    this.memoryTimer = Math.max(this.memoryTimer, loudness >= 1.45 ? 5.5 : 4.0);
  }

  _hasLineOfSight(playerPos, isSolidAt) {
    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    const steps = Math.ceil(dist / 0.45);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isSolidAt(this.pos.x + dx * t, this.pos.z + dz * t)) {
        return false;
      }
    }
    return true;
  }

  update(dt, playerPos, playerState, audio) {
    this.time += dt;
    if (this.sensorTimer > 0) {
      this.sensorTimer -= dt;
      if (this.sensorTimer <= 0) this.lastCause = 'echo';
    }

    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);

    const isSolidAt = (x, z) => {
      const t = worldToTile(x, z);
      return !isWalkable(t.col, t.row);
    };

    // «Эхо» не видит, но чувствует близкий свет фонаря и шаги не в приседе
    const senseRange = playerState.crouching
      ? (playerState.flashlightOn ? 3.5 : 1.9)
      : (playerState.flashlightOn ? 8.5 : 4.8);

    const sensesPlayer = dist < senseRange && this._hasLineOfSight(playerPos, isSolidAt);

    if (sensesPlayer) {
      if (this.mode !== 'chase' && !this.spottedPlayed) {
        audio.playSpotStinger();
        this.spottedPlayed = true;
      }
      this.mode = 'chase';
      this.memoryTimer = playerState.crouching ? 3.2 : 5.5;
      this.investigateTarget = new THREE.Vector3(playerPos.x, 0, playerPos.z);
    } else if (this.mode === 'chase') {
      this.memoryTimer -= dt;
      if (this.memoryTimer <= 0) {
        this.mode = 'patrol';
        this.spottedPlayed = false;
        this.path = [];
      }
    } else if (this.mode === 'investigate') {
      this.memoryTimer -= dt;
      if (this.memoryTimer <= 0) {
        this.mode = 'patrol';
        this.investigateTarget = null;
        this.path = [];
      }
    }

    this.pathTimer -= dt;
    if (this.pathTimer <= 0 || this.path.length === 0) {
      const start = worldToTile(this.pos.x, this.pos.z);
      let goal = null;

      if (this.mode === 'chase' || (this.mode === 'investigate' && this.investigateTarget)) {
        goal = worldToTile(this.investigateTarget.x, this.investigateTarget.z);
        this.pathTimer = this.mode === 'chase' ? 0.32 : 0.7;
      } else {
        const pick = this.patrolTiles[Math.floor(Math.random() * this.patrolTiles.length)];
        goal = { col: pick.c, row: pick.r };
        this.pathTimer = 1.6;
      }

      if (goal) {
        this.path = findPath(start.col, start.row, goal.col, goal.row);
      }
    }

    let speed = 1.4;
    if (this.mode === 'investigate') {
      speed = 2.15;
      this.lungeActive = false;
    } else if (this.mode === 'chase') {
      this.lungeCooldown -= dt;
      if (this.lungeActive) {
        this.lungeTimer -= dt;
        if (this.lungeTimer <= 0 || !sensesPlayer) {
          this.lungeActive = false;
          this.lungeCooldown = 3.5 + Math.random() * 2.0;
        }
      } else if (sensesPlayer && dist > 2.6 && dist < 8.0 && this.lungeCooldown <= 0) {
        this.lungeActive = true;
        this.lungeTimer = 0.75 + Math.random() * 0.3;
        audio.playSpotStinger();
      }
      // Скорость ВСЕГДА ниже спринта игрока (4.55) — от «Эха» можно реально убежать и спрятаться
      const baseChase = 2.85 + playerState.fusesInstalled * 0.14;
      speed = this.lungeActive ? Math.min(3.85, baseChase + 0.8) : baseChase;
    } else {
      this.lungeActive = false;
    }

    this.moving = false;
    // При близкой прямой видимости/слышимости идём напрямую на игрока с проверкой стен
    if (sensesPlayer && dist < 5.0 && dist > 0.2) {
      const vx = dx / dist;
      const vz = dz / dist;
      const nx = this.pos.x + vx * speed * dt;
      const nz = this.pos.z + vz * speed * dt;
      if (!isSolidAt(nx, nz)) {
        this.pos.x = nx;
        this.pos.z = nz;
      }
      this.moving = true;
      this.yaw = Math.atan2(vx, vz);
    } else if (this.path.length > 0) {
      const next = this.path[0];
      const target = tileToWorld(next.c, next.r);
      const tx = target.x - this.pos.x;
      const tz = target.z - this.pos.z;
      const tdist = Math.hypot(tx, tz);

      if (tdist < 0.25) {
        this.path.shift();
      } else {
        const vx = tx / tdist;
        const vz = tz / tdist;
        this.pos.x += vx * speed * dt;
        this.pos.z += vz * speed * dt;
        this.moving = true;
        this.yaw = Math.atan2(vx, vz);
      }
    }

    // Обновляем клубящийся дым аномалии с разнонаправленным вращением и дыханием
    this.root.position.set(this.pos.x, 0, this.pos.z);
    const chaseBoost = this.mode === 'chase' ? 1.25 : 1.0;
    const flick = this.mode === 'chase' ? 0.9 + Math.sin(this.time * 19.0) * 0.1 : 1.0;
    for (let i = 0; i < this.cloudSprites.length; i++) {
      const sp = this.cloudSprites[i];
      const isCore = i < 2;
      const ph = this.time * (1.8 + i * 0.55) + i * 1.9;
      sp.position.x = Math.sin(ph) * (isCore ? 0.08 : 0.16) * chaseBoost;
      sp.position.z = Math.cos(ph * 0.78) * (isCore ? 0.08 : 0.16) * chaseBoost;
      sp.position.y = (isCore ? 0.88 + i * 0.44 : 1.05 + (i - 2) * 0.36) + Math.sin(ph * 1.2) * 0.09;
      const sc = (isCore ? 1.05 + i * 0.2 : 1.48 + (i - 2) * 0.28) * (1 + Math.sin(ph * 1.4) * 0.08) * (dist < 4.0 ? 1.12 : 1.0);
      sp.scale.set(sc, sc * (isCore ? 1.38 : 1.22), 1);
      sp.material.rotation += dt * (i % 2 === 0 ? 0.28 : -0.34) * chaseBoost;
      sp.material.opacity = (isCore ? (this.mode === 'chase' ? 0.90 : 0.72) - i * 0.12 : (this.mode === 'chase' ? 0.52 : 0.34) - (i - 2) * 0.08) * flick;
    }

    let stepped = false;
    if (this.moving) {
      const stepPeriod = this.lungeActive ? 0.32 : (this.mode === 'chase' ? 0.45 : (this.mode === 'investigate' ? 0.72 : 1.05));
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = stepPeriod * (0.9 + Math.random() * 0.2);
        stepped = true;
      }
    }

    return { dist, canSee: sensesPlayer, mode: this.mode, stepped, lunging: this.lungeActive };
  }

  dispose() {}
}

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
    // Цикл «спящий охотник»: тишина -> редкий визит/поиск -> отступление и снова тишина
    this.dormantTimer = 36 + Math.random() * 18;
    this.huntTimer = 0;
    this.retreatTimer = 0;
    this.mode = 'dormant'; // 'dormant' | 'investigate' | 'chase' | 'retreat'
    this.root.visible = false;
    this.scene.add(this.root);
  }

  reset(spawnPos) {
    this.pos.set(spawnPos.x, 0, spawnPos.z);
    this.root.position.set(spawnPos.x, 0, spawnPos.z);
    this.mode = 'dormant';
    this.root.visible = false;
    this.dormantTimer = 36 + Math.random() * 18;
    this.huntTimer = 0;
    this.retreatTimer = 0;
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

  _spawnFarFrom(playerPos) {
    let best = null;
    let bestD = -1;
    for (let i = 0; i < 12; i++) {
      const pick = this.patrolTiles[Math.floor(Math.random() * this.patrolTiles.length)];
      if (!pick) continue;
      const wp = tileToWorld(pick.c, pick.r);
      const d = Math.hypot(wp.x - playerPos.x, wp.z - playerPos.z);
      if (d > bestD) {
        bestD = d;
        best = wp;
      }
    }
    if (best) {
      this.pos.set(best.x, 0, best.z);
      this.root.position.set(best.x, 0, best.z);
    }
  }

  wakeUp(targetPos, playerPos = null, duration = 16, source = 'echo') {
    if (this.mode === 'dormant' && playerPos) {
      this._spawnFarFrom(playerPos);
    }
    this.mode = 'investigate';
    this.root.visible = true;
    this.investigateTarget = new THREE.Vector3(targetPos.x, 0, targetPos.z);
    this.huntTimer = Math.max(this.huntTimer, duration);
    this.memoryTimer = Math.max(this.memoryTimer, 6.5);
    this.pathTimer = 0;
    if (source === 'sensor') {
      this.lastCause = 'sensor';
      this.sensorTimer = 10.0;
    }
  }

  hearNoise(worldPos, loudness = 1.0, source = 'echo', playerPos = null) {
    // Мелкий шум (шаги в луже, открытие шкафа, подбор предохранителя) НЕ будит спящее «Эхо»
    if (this.mode === 'dormant') {
      if (source === 'sensor' || loudness >= 1.8) {
        this.wakeUp(worldPos, playerPos, source === 'sensor' ? 17 : 14, source);
      }
      return;
    }
    if (this.mode === 'retreat') return;
    const dist = Math.hypot(worldPos.x - this.pos.x, worldPos.z - this.pos.z);
    if (dist > 18 * Math.max(0.8, loudness)) return;
    this.investigateTarget = new THREE.Vector3(worldPos.x, 0, worldPos.z);
    if (source === 'sensor') {
      this.lastCause = 'sensor';
      this.sensorTimer = 9.0;
    }
    if (loudness >= 1.75 && dist < 8.5) {
      this.mode = 'chase';
      this.memoryTimer = Math.max(this.memoryTimer, 4.8);
    } else if (this.mode !== 'chase') {
      this.mode = 'investigate';
      this.memoryTimer = Math.max(this.memoryTimer, 4.2);
    }
    this.pathTimer = 0;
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

    // Фаза тишины: «Эхо» не маячит перед глазами, не дёргает свет и не трясёт экран
    if (this.mode === 'dormant') {
      this.root.visible = false;
      this.moving = false;
      this.lungeActive = false;
      this.dormantTimer -= dt;
      if (this.dormantTimer <= 0) {
        this.wakeUp(playerPos, playerPos, 13 + Math.random() * 6, 'echo');
        audio.playSpotStinger();
      }
      return { dist: 999, canSee: false, mode: 'dormant', stepped: false, lunging: false };
    }

    // Фаза отступления: быстро уходит в тень и снова даёт передышку
    if (this.mode === 'retreat') {
      this.retreatTimer -= dt;
      const fade = Math.max(0, Math.min(1, this.retreatTimer / 2.2));
      for (let i = 0; i < this.cloudSprites.length; i++) {
        this.cloudSprites[i].material.opacity *= 0.92;
      }
      if (this.retreatTimer <= 0 || fade <= 0.02) {
        this.mode = 'dormant';
        this.root.visible = false;
        this.spottedPlayed = false;
        this.path = [];
        this.dormantTimer = 26 + Math.random() * 18;
        return { dist: 999, canSee: false, mode: 'dormant', stepped: false, lunging: false };
      }
    }

    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);

    const closedDoors = playerState.officeDoors ? playerState.officeDoors.filter((od) => !od.open && od.closedCollider && !od.closedCollider.disabled) : [];
    const hitsClosedDoor = (x, z, padX = 0.05, padZ = 0.22) => {
      for (let i = 0; i < closedDoors.length; i++) {
        const b = closedDoors[i].closedCollider;
        // Дверной проём офиса занимает всю ширину стены тайла для «Эхо» (боковые простенки тоже непроходимы)
        if (x >= b.minX - 1.25 - padX && x <= b.maxX + 1.25 + padX && z >= b.minZ - padZ && z <= b.maxZ + padZ) {
          return true;
        }
      }
      return false;
    };
    const isSolidAt = (x, z) => {
      const t = worldToTile(x, z);
      return !isWalkable(t.col, t.row) || hitsClosedDoor(x, z, 0, 0.08);
    };

    // Если игрок спрятался в шкафу с выключенным фонарём — «Эхо» теряет след и проходит мимо
    const hiddenSafe = Boolean(playerState.hiding) && !playerState.flashlightOn;
    const senseRange = hiddenSafe
      ? 0
      : playerState.crouching
        ? (playerState.flashlightOn ? 3.8 : 1.7)
        : (playerState.flashlightOn ? 8.8 : 4.6);

    const sensesPlayer = !hiddenSafe && this.mode !== 'retreat' && dist < senseRange && this._hasLineOfSight(playerPos, isSolidAt);

    if (sensesPlayer) {
      if (this.mode !== 'chase' && !this.spottedPlayed) {
        audio.playSpotStinger();
        this.spottedPlayed = true;
      }
      this.mode = 'chase';
      this.huntTimer = Math.max(this.huntTimer, 8.0);
      this.memoryTimer = playerState.crouching ? 2.6 : 4.5;
      this.investigateTarget = new THREE.Vector3(playerPos.x, 0, playerPos.z);
    } else if (this.mode === 'chase') {
      this.memoryTimer -= dt * (hiddenSafe ? 1.8 : 1.0);
      if (this.memoryTimer <= 0) {
        this.mode = 'investigate';
        this.spottedPlayed = false;
        this.memoryTimer = 3.2;
      }
    } else if (this.mode === 'investigate') {
      this.huntTimer -= dt * (hiddenSafe ? 1.65 : 1.0);
      this.memoryTimer -= dt;
      if (this.huntTimer <= 0) {
        this.mode = 'retreat';
        this.retreatTimer = 2.4;
        this.path = [];
      } else if (this.memoryTimer <= 0) {
        // Осматривает соседний тайл и вскоре отступает
        const pick = this.patrolTiles[Math.floor(Math.random() * this.patrolTiles.length)];
        if (pick) this.investigateTarget = new THREE.Vector3(pick.c * 3.6, 0, pick.r * 3.6);
        this.memoryTimer = 3.8;
        this.pathTimer = 0;
      }
    }

    this.pathTimer -= dt;
    if (this.pathTimer <= 0 || this.path.length === 0) {
      const start = worldToTile(this.pos.x, this.pos.z);
      let goal = null;

      if (this.mode === 'chase' || (this.mode === 'investigate' && this.investigateTarget)) {
        goal = worldToTile(this.investigateTarget.x, this.investigateTarget.z);
        this.pathTimer = this.mode === 'chase' ? 0.34 : 0.72;
      } else {
        const pick = this.patrolTiles[Math.floor(Math.random() * this.patrolTiles.length)];
        goal = pick ? { col: pick.c, row: pick.r } : null;
        this.pathTimer = 1.4;
      }

      if (goal) {
        this.path = findPath(start.col, start.row, goal.col, goal.row);
      }
    }

    let speed = 1.85;
    if (this.mode === 'investigate') {
      speed = 2.2;
      this.lungeActive = false;
    } else if (this.mode === 'retreat') {
      speed = 2.6;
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
        this.lungeTimer = 0.7 + Math.random() * 0.25;
        audio.playSpotStinger();
      }
      const baseChase = 2.85 + playerState.fusesInstalled * 0.14;
      speed = this.lungeActive ? Math.min(3.85, baseChase + 0.8) : baseChase;
    }

    this.moving = false;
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
        const nx = this.pos.x + vx * speed * dt;
        const nz = this.pos.z + vz * speed * dt;
        if (!hitsClosedDoor(nx, nz, 0.12, 0.28)) {
          this.pos.x = nx;
          this.pos.z = nz;
          this.moving = true;
          this.yaw = Math.atan2(vx, vz);
        } else {
          // Упёрлось в закрытую дверь офиса: не проходит сквозь и быстрее теряет след
          this.path = [];
          this.memoryTimer -= dt * 2.2;
          this.huntTimer -= dt * 1.8;
        }
      }
    }

    this.root.visible = true;
    this.root.position.set(this.pos.x, 0, this.pos.z);
    if (this.mode !== 'retreat') {
      const chaseBoost = this.mode === 'chase' ? 1.2 : 1.0;
      const flick = this.mode === 'chase' ? 0.9 + Math.sin(this.time * 19.0) * 0.1 : 1.0;
      for (let i = 0; i < this.cloudSprites.length; i++) {
        const sp = this.cloudSprites[i];
        const isCore = i < 2;
        const ph = this.time * (1.8 + i * 0.55) + i * 1.9;
        sp.position.x = Math.sin(ph) * (isCore ? 0.08 : 0.15) * chaseBoost;
        sp.position.z = Math.cos(ph * 0.78) * (isCore ? 0.08 : 0.15) * chaseBoost;
        sp.position.y = (isCore ? 0.88 + i * 0.44 : 1.05 + (i - 2) * 0.36) + Math.sin(ph * 1.2) * 0.09;
        const sc = (isCore ? 0.95 + i * 0.18 : 1.38 + (i - 2) * 0.24) * (1 + Math.sin(ph * 1.4) * 0.08);
        sp.scale.set(sc, sc * (isCore ? 1.38 : 1.22), 1);
        sp.material.rotation += dt * (i % 2 === 0 ? 0.24 : -0.30) * chaseBoost;
        sp.material.opacity = (isCore ? (this.mode === 'chase' ? 0.78 : 0.56) - i * 0.12 : (this.mode === 'chase' ? 0.42 : 0.24) - (i - 2) * 0.06) * flick;
      }
    }

    let stepped = false;
    if (this.moving) {
      const stepPeriod = this.lungeActive ? 0.34 : (this.mode === 'chase' ? 0.46 : (this.mode === 'investigate' ? 0.74 : 0.95));
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = stepPeriod * (0.9 + Math.random() * 0.2);
        stepped = true;
      }
    }

    return { dist: this.mode === 'retreat' ? 999 : dist, canSee: sensesPlayer, mode: this.mode, stepped, lunging: this.lungeActive };
  }

  dispose() {}
}

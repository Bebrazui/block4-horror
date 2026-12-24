import * as THREE from 'three';
import { findPath, worldToTile, tileToWorld, isWalkable } from './level.js';

// Акустическая аномалия «Эхо».
// Не гуманоидная кукла: вблизи читается как смещающийся тёмно-пылевой сгусток помех в воздухе,
// обнаруживается по HRTF-шагам, дыханию, гаснущим лампам, наводкам на фонарь и толчкам предметов.
function createAnomalyCloudTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(18, 16, 15, 0.88)');
  g.addColorStop(0.38, 'rgba(42, 40, 38, 0.56)');
  g.addColorStop(0.68, 'rgba(128, 124, 114, 0.22)');
  g.addColorStop(1.0, 'rgba(100, 98, 92, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // Тонкие рваные нити помех, чтобы облако не выглядело идеальным кругом
  ctx.strokeStyle = 'rgba(165, 160, 148, 0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const r0 = 16 + (i % 3) * 7;
    const r1 = 40 + (i % 4) * 5;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * r0, 64 + Math.sin(a) * r0);
    ctx.lineTo(64 + Math.cos(a + 0.18) * r1, 64 + Math.sin(a + 0.18) * r1);
    ctx.stroke();
  }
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

    // Лёгкий визуальный след аномалии (3 смещающихся спрайта пылевой ряби — 0 кукольного вида,
    // но игрок ВСЕГДА видит, где опасность, когда «Эхо» рядом или в луче фонаря)
    this.root = new THREE.Group();
    this.root.position.set(spawnPos.x, 0, spawnPos.z);
    const tex = createAnomalyCloudTexture();
    this.cloudSprites = [];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.72 - i * 0.14,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(0, 0.75 + i * 0.48, 0);
      sp.scale.set(1.05 + i * 0.28, 1.35 + i * 0.18, 1);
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

    // Обновляем смещающийся пылевой след аномалии
    this.root.position.set(this.pos.x, 0, this.pos.z);
    const chaseBoost = this.mode === 'chase' ? 1.28 : 1.0;
    for (let i = 0; i < this.cloudSprites.length; i++) {
      const sp = this.cloudSprites[i];
      const ph = this.time * (2.6 + i * 0.9) + i * 2.1;
      sp.position.x = Math.sin(ph) * (0.14 + i * 0.06) * chaseBoost;
      sp.position.z = Math.cos(ph * 0.8) * (0.14 + i * 0.06) * chaseBoost;
      sp.position.y = 0.72 + i * 0.48 + Math.sin(ph * 1.3) * 0.1;
      const sc = (1.02 + i * 0.26 + Math.sin(ph * 1.7) * 0.12) * (dist < 4.0 ? 1.15 : 1.0);
      sp.scale.set(sc, sc * 1.22, 1);
      sp.material.opacity = (this.mode === 'chase' ? 0.76 : 0.48) - i * 0.12;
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

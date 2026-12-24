import * as THREE from 'three';
import { findPath, worldToTile, tileToWorld, isWalkable } from './level.js';

// Невидимая акустическая аномалия «Эхо».
// Никакой 3D-куклы нет — обнаруживается по HRTF-шагам, дыханию,
// волне гаснущих ламп вокруг себя, наводкам на фонарь и физическому толчку бочек/ящиков.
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
    this.lungeCooldown = 3.0;
    this.lungeActive = false;

    // Пустой корневой узел для обратной совместимости (никаких мешей не рендерится!)
    this.root = new THREE.Group();
    this.root.visible = false;
  }

  reset(spawnPos) {
    this.pos.set(spawnPos.x, 0, spawnPos.z);
    this.mode = 'patrol';
    this.path = [];
    this.pathTimer = 0;
    this.investigateTarget = null;
    this.memoryTimer = 0;
    this.spottedPlayed = false;
    this.stepTimer = 0;
    this.lungeTimer = 0;
    this.lungeCooldown = 3.0;
    this.lungeActive = false;
  }

  hearNoise(worldPos, loudness = 1.0) {
    const dist = Math.hypot(worldPos.x - this.pos.x, worldPos.z - this.pos.z);
    if (dist > 17 * loudness) return;
    this.investigateTarget = new THREE.Vector3(worldPos.x, 0, worldPos.z);
    if (loudness >= 1.2) {
      if (this.mode !== 'chase' && !this.spottedPlayed) {
        this.spottedPlayed = true;
      }
      this.mode = dist < 9.5 ? 'chase' : 'investigate';
    } else if (this.mode !== 'chase') {
      this.mode = 'investigate';
    }
    this.pathTimer = 0;
    this.memoryTimer = Math.max(this.memoryTimer, loudness >= 1.2 ? 6.5 : 4.5);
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
    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);

    const isSolidAt = (x, z) => {
      const t = worldToTile(x, z);
      return !isWalkable(t.col, t.row);
    };

    // «Эхо» не видит, но чувствует близкий свет фонаря и шаги не в приседе
    const senseRange = playerState.crouching
      ? (playerState.flashlightOn ? 3.8 : 2.1)
      : (playerState.flashlightOn ? 9.5 : 5.4);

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

    let speed = 1.55;
    if (this.mode === 'investigate') {
      speed = 2.45;
      this.lungeActive = false;
    } else if (this.mode === 'chase') {
      this.lungeCooldown -= dt;
      if (this.lungeActive) {
        this.lungeTimer -= dt;
        if (this.lungeTimer <= 0 || !sensesPlayer) {
          this.lungeActive = false;
          this.lungeCooldown = 2.6 + Math.random() * 1.8;
        }
      } else if (sensesPlayer && dist > 2.2 && dist < 8.5 && this.lungeCooldown <= 0) {
        this.lungeActive = true;
        this.lungeTimer = 0.85 + Math.random() * 0.4;
        audio.playSpotStinger();
      }
      const baseChase = 3.25 + playerState.fusesInstalled * 0.2;
      speed = this.lungeActive ? Math.min(4.75, baseChase + 1.35) : baseChase;
    } else {
      this.lungeActive = false;
    }

    this.moving = false;
    // При близкой прямой слышимости/видимости идём напрямую на игрока (не в центр тайла!)
    if (sensesPlayer && dist < 5.0 && dist > 0.2) {
      const vx = dx / dist;
      const vz = dz / dist;
      this.pos.x += vx * speed * dt;
      this.pos.z += vz * speed * dt;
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

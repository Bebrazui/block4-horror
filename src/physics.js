// Лёгкий клиент вынесенного потока физики (src/physicsWorker.js).
// На основном потоке нет cannon-es: только нулево-аллокационное выталкивание игрока по теневым позам
// и обмен Float32Array-буферами через Transferable.
function rotateVecByQuat(vx, vy, vz, qx, qy, qz, qw, out) {
  const tx = 2 * (qy * vz - qz * vy);
  const ty = 2 * (qz * vx - qx * vz);
  const tz = 2 * (qx * vy - qy * vx);
  out.x = vx + qw * tx + (qy * tz - qz * ty);
  out.y = vy + qw * ty + (qz * tx - qx * tz);
  out.z = vz + qw * tz + (qx * ty - qy * tx);
}

function pointToLocal(px, py, pz, bx, by, bz, qx, qy, qz, qw, out) {
  const dx = px - bx;
  const dy = py - by;
  const dz = pz - bz;
  rotateVecByQuat(dx, dy, dz, -qx, -qy, -qz, qw, out);
}

export class PhysicsWorld {
  constructor(audio, onLoudNoise) {
    this.audio = audio;
    this.onLoudNoise = onLoudNoise;
    this.worker = new Worker(new URL('./physicsWorker.js', import.meta.url), { type: 'module' });
    this.items = [];
    this.pendingPushes = [];
    this.pendingAnomaly = null;
    this.inFlight = false;
    this.tmpA = { x: 0, y: 0, z: 0 };
    this.tmpB = { x: 0, y: 0, z: 0 };
    this.stageGen = 0;

    this.worker.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === 'loaded') {
        this.inFlight = false;
        return;
      }
      if (msg.type !== 'state') return;
      this.inFlight = false;

      const poses = msg.poses;
      const n = this.items.length;
      if (poses && poses.length === n * 7) {
        for (let i = 0; i < n; i++) {
          const item = this.items[i];
          if (item.removed) continue;
          const o = i * 7;
          item.x = poses[o];
          item.y = poses[o + 1];
          item.z = poses[o + 2];
          item.qx = poses[o + 3];
          item.qy = poses[o + 4];
          item.qz = poses[o + 5];
          item.qw = poses[o + 6];
          item.mesh.position.set(item.x, item.y, item.z);
          item.mesh.quaternion.set(item.qx, item.qy, item.qz, item.qw);
          if (item.shadow) {
            item.shadow.position.x = item.x;
            item.shadow.position.z = item.z;
          }
        }
        // Возвращаем буфер воркеру без лишнего выделения памяти
        this.worker.postMessage({ type: 'returnBuf', buf: poses }, [poses.buffer]);
      }

      if (msg.impacts) {
        for (const imp of msg.impacts) {
          this.audio.playPhysicsImpact(imp.material, imp.vel, imp);
        }
      }
      if (msg.scrapes) {
        for (const sc of msg.scrapes) {
          this.audio.playPhysicsScrape(sc.material, sc.speed, sc);
        }
      }
      if (this.audio.updateBarrelRoll) {
        this.audio.updateBarrelRoll(msg.barrelRoll || null);
      }
      if (msg.loud && this.onLoudNoise) {
        for (const ld of msg.loud) {
          this.onLoudNoise(ld, ld.loudness);
        }
      }
    };
  }

  clearStage() {
    this.stageGen++;
    this.items = [];
    this.pendingPushes = [];
    this.pendingAnomaly = null;
    this.inFlight = false;
    if (this.audio && this.audio.updateBarrelRoll) this.audio.updateBarrelRoll(null);
  }

  loadLevelPhysics(wallBoxes, physicsSpecs) {
    this.clearStage();
    const bodySpecs = [];

    for (const spec of physicsSpecs) {
      const m = spec.mesh;
      const base = {
        kind: spec.kind,
        material: spec.material,
        mass: spec.mass,
        px: m.position.x,
        py: m.position.y,
        pz: m.position.z,
        qx: m.quaternion.x,
        qy: m.quaternion.y,
        qz: m.quaternion.z,
        qw: m.quaternion.w,
      };

      if (spec.kind === 'table') {
        bodySpecs.push({ ...base, w: spec.w, h: spec.h, d: spec.d });
        continue;
      }

      if (spec.kind === 'crate') {
        bodySpecs.push({ ...base, w: spec.w, h: spec.h, d: spec.d });
      } else if (spec.kind === 'barrel') {
        bodySpecs.push({ ...base, radius: spec.radius, height: spec.height });
      } else if (spec.kind === 'debris') {
        const geo = m.geometry;
        const posAttr = geo.attributes.position;
        const positions = new Float32Array(posAttr.array);
        const indices = geo.index ? new Uint32Array(geo.index.array) : null;
        bodySpecs.push({
          ...base,
          positions,
          indices,
          sx: m.scale.x,
          sy: m.scale.y,
          sz: m.scale.z,
        });
      } else {
        continue;
      }

      this.items.push({
        mesh: m,
        shadow: spec.shadow || null,
        kind: spec.kind,
        halfW: spec.kind === 'crate' ? spec.w * 0.5 : (spec.radius || 0.32),
        halfD: spec.kind === 'crate' ? spec.d * 0.5 : (spec.radius || 0.32),
        halfH: spec.kind === 'crate' ? spec.h * 0.5 : (spec.height ? spec.height * 0.5 : 0.47),
        x: base.px,
        y: base.py,
        z: base.pz,
        qx: base.qx,
        qy: base.qy,
        qz: base.qz,
        qw: base.qw,
      });
    }

    this.worker.postMessage({ type: 'load', wallBoxes, bodies: bodySpecs });
  }

  updatePlayer() {}

  applyAnomalyPush(anomalyPos, strength = 1.0) {
    this.pendingAnomaly = { x: anomalyPos.x, z: anomalyPos.z, strength };
  }

  pickupDebris(mesh) {
    const idx = this.items.findIndex((it) => it.mesh === mesh && !it.removed);
    if (idx === -1) return false;
    this.items[idx].removed = true;
    this.worker.postMessage({ type: 'remove', idx });
    return true;
  }

  throwStone(mesh, origin, dir, speed = 10.5) {
    mesh.position.set(origin.x, origin.y, origin.z);
    this.items.push({
      mesh,
      shadow: null,
      kind: 'debris',
      halfW: 0.065,
      halfD: 0.065,
      halfH: 0.065,
      x: origin.x,
      y: origin.y,
      z: origin.z,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 1,
      removed: false,
    });
    this.worker.postMessage({
      type: 'spawnThrow',
      px: origin.x,
      py: origin.y,
      pz: origin.z,
      vx: dir.x * speed,
      vy: dir.y * speed + 1.8,
      vz: dir.z * speed,
    });
  }

  resolvePlayerAgainstBodies(pos, playerRadius = 0.26) {
    const tmpA = this.tmpA;
    const tmpB = this.tmpB;

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.removed || item.kind === 'debris' || item.y > 1.25) continue;

      let nx = 0;
      let nz = 0;
      let push = 0;

      if (item.kind === 'barrel') {
        rotateVecByQuat(0, 1, 0, item.qx, item.qy, item.qz, item.qw, tmpA);
        if (Math.abs(tmpA.y) > 0.72) {
          const dx = pos.x - item.x;
          const dz = pos.z - item.z;
          const dist = Math.hypot(dx, dz);
          const minDist = item.halfW + playerRadius;
          if (dist >= minDist || dist < 0.0001) continue;
          push = minDist - dist;
          nx = dx / dist;
          nz = dz / dist;
        } else {
          const alen = Math.hypot(tmpA.x, tmpA.z) || 1;
          const ux = tmpA.x / alen;
          const uz = tmpA.z / alen;
          const dx = pos.x - item.x;
          const dz = pos.z - item.z;
          const proj = Math.max(-item.halfH, Math.min(item.halfH, dx * ux + dz * uz));
          const pdx = pos.x - (item.x + ux * proj);
          const pdz = pos.z - (item.z + uz * proj);
          const dist = Math.hypot(pdx, pdz);
          const minDist = item.halfW + playerRadius;
          if (dist >= minDist || dist < 0.0001) continue;
          push = minDist - dist;
          nx = pdx / dist;
          nz = pdz / dist;
        }
      } else if (item.kind === 'crate') {
        pointToLocal(pos.x, item.y, pos.z, item.x, item.y, item.z, item.qx, item.qy, item.qz, item.qw, tmpA);
        const cx = Math.max(-item.halfW, Math.min(tmpA.x, item.halfW));
        const cz = Math.max(-item.halfD, Math.min(tmpA.z, item.halfD));
        const dx = tmpA.x - cx;
        const dz = tmpA.z - cz;
        const distSq = dx * dx + dz * dz;
        if (distSq >= playerRadius * playerRadius) continue;
        const dist = Math.sqrt(distSq);
        let lx = 0;
        let lz = 0;
        if (dist > 0.0001) {
          lx = dx / dist;
          lz = dz / dist;
          push = playerRadius - dist;
        } else {
          const ox = item.halfW - Math.abs(tmpA.x);
          const oz = item.halfD - Math.abs(tmpA.z);
          if (ox < oz) { lx = tmpA.x >= 0 ? 1 : -1; push = ox + playerRadius; }
          else { lz = tmpA.z >= 0 ? 1 : -1; push = oz + playerRadius; }
        }
        rotateVecByQuat(lx, 0, lz, item.qx, item.qy, item.qz, item.qw, tmpB);
        const len = Math.hypot(tmpB.x, tmpB.z);
        if (len < 0.0001) continue;
        nx = tmpB.x / len;
        nz = tmpB.z / len;
      }

      if (push <= 0.0001) continue;
      pos.x += nx * push * 0.9;
      pos.z += nz * push * 0.9;

      if (push > 0.01) {
        const pushK = item.kind === 'barrel' ? 0.32 : 0.16;
        this.pendingPushes.push({
          idx: i,
          dvx: -nx * push * pushK * 11,
          dvz: -nz * push * pushK * 11,
        });
      }
    }
  }

  step(dt) {
    if (this.inFlight) return;
    this.inFlight = true;
    const pushes = this.pendingPushes.length ? this.pendingPushes : null;
    const anomaly = this.pendingAnomaly;
    this.pendingPushes = [];
    this.pendingAnomaly = null;
    this.worker.postMessage({ type: 'step', dt, pushes, anomaly });
  }
}

import * as CANNON from 'cannon-es';

// Выделенный поток физики (cannon-es) — не блокирует рендер и ввод на основном потоке.
const world = new CANNON.World({
  gravity: new CANNON.Vec3(0, -9.82, 0),
});
world.broadphase = new CANNON.SAPBroadphase(world);
world.allowSleep = true;
world.solver.iterations = 10;

const floorMat = new CANNON.Material('floor');
const woodMat = new CANNON.Material('wood');
const metalMat = new CANNON.Material('metal');
const concreteMat = new CANNON.Material('concrete');

world.addContactMaterial(new CANNON.ContactMaterial(floorMat, woodMat, { friction: 0.62, restitution: 0.08 }));
world.addContactMaterial(new CANNON.ContactMaterial(floorMat, metalMat, { friction: 0.42, restitution: 0.16 }));
world.addContactMaterial(new CANNON.ContactMaterial(floorMat, concreteMat, { friction: 0.86, restitution: 0.14 }));
world.addContactMaterial(new CANNON.ContactMaterial(concreteMat, concreteMat, { friction: 0.82, restitution: 0.16 }));
world.addContactMaterial(new CANNON.ContactMaterial(woodMat, concreteMat, { friction: 0.72, restitution: 0.12 }));
world.addContactMaterial(new CANNON.ContactMaterial(metalMat, concreteMat, { friction: 0.52, restitution: 0.18 }));
world.addContactMaterial(new CANNON.ContactMaterial(woodMat, woodMat, { friction: 0.55, restitution: 0.06 }));
world.addContactMaterial(new CANNON.ContactMaterial(metalMat, metalMat, { friction: 0.35, restitution: 0.22 }));

const floorBody = new CANNON.Body({ mass: 0, material: floorMat });
floorBody.addShape(new CANNON.Plane());
floorBody.quaternion.setFromEuler(-Math.PI * 0.5, 0, 0);
world.addBody(floorBody);

let staticBodies = [];
let dynamicItems = [];
let pendingImpacts = [];
let pendingLoud = [];
let poseBuf = new Float32Array(0);
let busy = false;

function buildConvexFromRaw(positions, indices, sx, sy, sz) {
  const verts = [];
  const vertMap = new Map();
  const count = positions.length / 3;
  const remap = new Array(count);

  for (let i = 0; i < count; i++) {
    const x = positions[i * 3] * sx;
    const y = positions[i * 3 + 1] * sy;
    const z = positions[i * 3 + 2] * sz;
    const key = `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`;
    const existing = vertMap.get(key);
    if (existing !== undefined) {
      remap[i] = existing;
    } else {
      const idx = verts.length;
      verts.push(new CANNON.Vec3(x, y, z));
      vertMap.set(key, idx);
      remap[i] = idx;
    }
  }

  const faces = [];
  if (indices && indices.length > 0) {
    for (let i = 0; i < indices.length; i += 3) {
      const a = remap[indices[i]];
      const b = remap[indices[i + 1]];
      const c = remap[indices[i + 2]];
      if (a !== b && b !== c && a !== c) faces.push([a, b, c]);
    }
  } else {
    for (let i = 0; i < count; i += 3) {
      const a = remap[i];
      const b = remap[i + 1];
      const c = remap[i + 2];
      if (a !== b && b !== c && a !== c) faces.push([a, b, c]);
    }
  }

  if (verts.length < 4 || faces.length < 4) return new CANNON.Sphere(0.06);
  try {
    return new CANNON.ConvexPolyhedron({ vertices: verts, faces });
  } catch {
    return new CANNON.Sphere(0.06);
  }
}

function clearStage() {
  for (const b of staticBodies) world.removeBody(b);
  for (const item of dynamicItems) world.removeBody(item.body);
  staticBodies = [];
  dynamicItems = [];
  pendingImpacts = [];
  pendingLoud = [];
}

function loadLevel(wallBoxes, bodies) {
  clearStage();

  for (const box of wallBoxes) {
    const sx = (box.maxX - box.minX) * 0.5;
    const sz = (box.maxZ - box.minZ) * 0.5;
    const body = new CANNON.Body({
      mass: 0,
      material: concreteMat,
      position: new CANNON.Vec3((box.minX + box.maxX) * 0.5, 1.675, (box.minZ + box.maxZ) * 0.5),
    });
    body.addShape(new CANNON.Box(new CANNON.Vec3(sx, 1.675, sz)));
    world.addBody(body);
    staticBodies.push(body);
  }

  for (const spec of bodies) {
    if (spec.kind === 'table') {
      const body = new CANNON.Body({
        mass: 0,
        material: metalMat,
        position: new CANNON.Vec3(spec.px, spec.py, spec.pz),
      });
      body.quaternion.set(spec.qx, spec.qy, spec.qz, spec.qw);
      const legX = spec.w * 0.5 - 0.055;
      const legZ = spec.d * 0.5 - 0.055;
      const legH = spec.h - 0.03;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          body.addShape(
            new CANNON.Box(new CANNON.Vec3(0.025, legH * 0.5, 0.025)),
            new CANNON.Vec3(sx * legX, legH * 0.5, sz * legZ)
          );
        }
      }
      body.addShape(new CANNON.Box(new CANNON.Vec3(spec.w * 0.5, 0.02, spec.d * 0.5)), new CANNON.Vec3(0, spec.h - 0.015, 0));
      body.addShape(new CANNON.Box(new CANNON.Vec3(spec.w * 0.45, 0.012, spec.d * 0.45)), new CANNON.Vec3(0, spec.h * 0.28, 0));
      world.addBody(body);
      staticBodies.push(body);
      continue;
    }

    const mat = spec.material === 'metal' ? metalMat : (spec.material === 'wood' ? woodMat : concreteMat);
    let body = null;
    if (spec.kind === 'crate') {
      body = new CANNON.Body({
        mass: spec.mass ?? 22,
        material: mat,
        linearDamping: 0.46,
        angularDamping: 0.56,
        sleepSpeedLimit: 0.22,
        sleepTimeLimit: 0.45,
        position: new CANNON.Vec3(spec.px, spec.py, spec.pz),
      });
      body.quaternion.set(spec.qx, spec.qy, spec.qz, spec.qw);
      body.addShape(new CANNON.Box(new CANNON.Vec3(spec.w * 0.5, spec.h * 0.5, spec.d * 0.5)));
    } else if (spec.kind === 'barrel') {
      body = new CANNON.Body({
        mass: spec.mass ?? 16,
        material: mat,
        linearDamping: 0.24,
        angularDamping: 0.34,
        sleepSpeedLimit: 0.2,
        sleepTimeLimit: 0.45,
        position: new CANNON.Vec3(spec.px, spec.py, spec.pz),
      });
      body.quaternion.set(spec.qx, spec.qy, spec.qz, spec.qw);
      body.addShape(new CANNON.Cylinder(spec.radius, spec.radius, spec.height, 24));
    } else if (spec.kind === 'debris') {
      body = new CANNON.Body({
        mass: spec.mass ?? 1.6,
        material: mat,
        linearDamping: 0.2,
        angularDamping: 0.28,
        position: new CANNON.Vec3(spec.px, spec.py + 0.04, spec.pz),
      });
      body.quaternion.set(spec.qx, spec.qy, spec.qz, spec.qw);
      body.addShape(buildConvexFromRaw(spec.positions, spec.indices, spec.sx, spec.sy, spec.sz));
    }

    if (!body) continue;
    const item = {
      body,
      kind: spec.kind,
      material: spec.material,
      radius: spec.radius || 0.32,
      lastImpactMs: 0,
      lastScrapeMs: 0,
    };
    body.addEventListener('collide', (e) => {
      const now = performance.now();
      const q = item.body.quaternion;
      const upY = Math.abs(1 - 2 * (q.x * q.x + q.z * q.z));
      const ni = e.contact.ni;
      const isBarrel = item.kind === 'barrel';
      const isBarrelFloorFace = isBarrel && upY < 0.5 && Math.abs(ni.y) > 0.65 && item.body.position.y <= item.radius + 0.08;
      const minCooldown = isBarrelFloorFace ? 280 : (isBarrel ? 220 : 85);
      if (now - item.lastImpactMs < minCooldown) return;
      const impactVel = Math.abs(e.contact.getImpactVelocityAlongNormal());
      const minVel = isBarrelFloorFace ? 1.45 : (isBarrel ? 0.62 : 0.42);
      if (impactVel < minVel) return;
      item.lastImpactMs = now;
      pendingImpacts.push({
        material: item.material,
        vel: impactVel,
        x: item.body.position.x,
        y: item.body.position.y,
        z: item.body.position.z,
      });
      if (impactVel > 2.3) {
        pendingLoud.push({
          x: item.body.position.x,
          y: item.body.position.y,
          z: item.body.position.z,
          loudness: Math.min(2.2, impactVel * 0.45),
        });
      }
    });

    world.addBody(body);
    dynamicItems.push(item);
  }

  poseBuf = new Float32Array(dynamicItems.length * 7);
}

self.onmessage = (e) => {
  const msg = e.data;
  if (msg.type === 'load') {
    loadLevel(msg.wallBoxes, msg.bodies);
    self.postMessage({ type: 'loaded', count: dynamicItems.length });
    return;
  }
  if (msg.type === 'returnBuf') {
    if (msg.buf && msg.buf.length === dynamicItems.length * 7) poseBuf = msg.buf;
    return;
  }
  if (msg.type === 'remove') {
    const item = dynamicItems[msg.idx];
    if (item && item.body) {
      item.removed = true;
      world.removeBody(item.body);
      item.body = null;
    }
    return;
  }
  if (msg.type === 'spawnThrow') {
    const body = new CANNON.Body({
      mass: 1.4,
      material: concreteMat,
      linearDamping: 0.54,
      angularDamping: 0.78,
      sleepSpeedLimit: 0.28,
      sleepTimeLimit: 0.35,
      position: new CANNON.Vec3(msg.px, Math.max(0.18, msg.py), msg.pz),
      velocity: new CANNON.Vec3(msg.vx, msg.vy, msg.vz),
      angularVelocity: new CANNON.Vec3(3.2, 2.4, -1.8),
    });
    // Плоскогранная форма вместо идеального шара — камень перекатывается 1–2 раза и останавливается
    body.addShape(new CANNON.Box(new CANNON.Vec3(0.068, 0.052, 0.062)));
    const item = { body, kind: 'debris', material: 'concrete', lastImpactMs: 0, lastScrapeMs: 0, removed: false };
    body.addEventListener('collide', (ev) => {
      const now = performance.now();
      if (now - item.lastImpactMs < 85) return;
      const impactVel = Math.abs(ev.contact.getImpactVelocityAlongNormal());
      if (impactVel < 0.24) return;
      item.lastImpactMs = now;
      pendingImpacts.push({ material: 'concrete', vel: Math.max(0.9, impactVel), x: body.position.x, y: body.position.y, z: body.position.z });
      if (impactVel > 1.4) {
        pendingLoud.push({ x: body.position.x, y: body.position.y, z: body.position.z, loudness: Math.min(2.4, Math.max(1.6, impactVel * 0.5)) });
      }
    });
    world.addBody(body);
    dynamicItems.push(item);
    poseBuf = new Float32Array(dynamicItems.length * 7);
    return;
  }
  if (msg.type === 'step') {
    if (busy) return;
    busy = true;

    // Применяем толчки от игрока
    if (msg.pushes) {
      for (const p of msg.pushes) {
        const item = dynamicItems[p.idx];
        if (!item || !item.body) continue;
        const b = item.body;
        b.wakeUp();
        const maxSpeed = item.kind === 'barrel' ? 1.6 : 0.95;
        b.velocity.x += p.dvx;
        b.velocity.z += p.dvz;
        const h = Math.hypot(b.velocity.x, b.velocity.z);
        if (h > maxSpeed) {
          const s = maxSpeed / h;
          b.velocity.x *= s;
          b.velocity.z *= s;
        }
      }
    }

    // Невидимая аномалия «Эхо» толкает/катит бочки, ящики и обломки мимо себя
    if (msg.anomaly) {
      const { x: ax, z: az, strength } = msg.anomaly;
      for (const item of dynamicItems) {
        if (!item.body) continue;
        const b = item.body;
        const dx = b.position.x - ax;
        const dz = b.position.z - az;
        const dist = Math.hypot(dx, dz);
        const range = item.kind === 'debris' ? 2.4 : 1.75;
        if (dist >= range || dist < 0.05) continue;
        const falloff = (1 - dist / range) * strength;
        const inv = 1 / dist;
        b.wakeUp();
        const maxV = item.kind === 'barrel' ? 1.85 : (item.kind === 'debris' ? 2.6 : 0.85);
        b.velocity.x += dx * inv * falloff * (item.kind === 'debris' ? 0.45 : 0.22);
        b.velocity.z += dz * inv * falloff * (item.kind === 'debris' ? 0.45 : 0.22);
        const h = Math.hypot(b.velocity.x, b.velocity.z);
        if (h > maxV) {
          const s = maxV / h;
          b.velocity.x *= s;
          b.velocity.z *= s;
        }
      }
    }

    world.step(1 / 120, Math.min(msg.dt, 0.05), 4);

    const n = dynamicItems.length;
    if (poseBuf.length !== n * 7) poseBuf = new Float32Array(n * 7);

    const now = performance.now();
    const scrapes = [];
    let barrelRoll = null;
    for (let i = 0; i < n; i++) {
      const item = dynamicItems[i];
      if (!item.body) {
        const o = i * 7;
        poseBuf[o] = 0; poseBuf[o + 1] = -99; poseBuf[o + 2] = 0;
        poseBuf[o + 3] = 0; poseBuf[o + 4] = 0; poseBuf[o + 5] = 0; poseBuf[o + 6] = 1;
        continue;
      }
      const b = item.body;
      if (b.velocity.y > 2.2) b.velocity.y = 2.2;
      // Страховка от проваливания камней/обломков сквозь стык стена-пол и бесконечного переката
      if (item.kind === 'debris') {
        if (b.position.y < 0.052) {
          b.position.y = 0.052;
          if (b.velocity.y < 0) b.velocity.y *= -0.22;
        }
        if (b.position.y < 0.14) {
          const hs = Math.hypot(b.velocity.x, b.velocity.z);
          if (hs < 0.22) {
            b.velocity.x *= 0.78;
            b.velocity.z *= 0.78;
            b.angularVelocity.scale(0.72, b.angularVelocity);
            if (hs < 0.04 && b.angularVelocity.length() < 0.15) {
              b.velocity.set(0, 0, 0);
              b.angularVelocity.set(0, 0, 0);
              b.sleep();
            }
          }
        }
      }
      const o = i * 7;
      poseBuf[o] = b.position.x;
      poseBuf[o + 1] = b.position.y;
      poseBuf[o + 2] = b.position.z;
      poseBuf[o + 3] = b.quaternion.x;
      poseBuf[o + 4] = b.quaternion.y;
      poseBuf[o + 5] = b.quaternion.z;
      poseBuf[o + 6] = b.quaternion.w;

      const speed = Math.hypot(b.velocity.x, b.velocity.z);
      if (item.kind === 'barrel' && b.position.y < 0.9) {
        const rollSpeed = Math.max(speed, b.angularVelocity.length() * (item.radius || 0.32));
        if (rollSpeed > 0.08 && (!barrelRoll || rollSpeed > barrelRoll.speed)) {
          barrelRoll = { speed: rollSpeed, x: b.position.x, y: b.position.y, z: b.position.z };
        }
      } else {
        const motion = Math.max(speed, b.angularVelocity.length() * 0.35);
        if (motion > 0.28 && b.position.y < 1.35 && now - item.lastScrapeMs > 125) {
          item.lastScrapeMs = now;
          scrapes.push({
            material: item.material,
            speed: motion,
            x: b.position.x,
            y: b.position.y,
            z: b.position.z,
          });
        }
      }
    }

    const impacts = pendingImpacts.length ? pendingImpacts : null;
    const loud = pendingLoud.length ? pendingLoud : null;
    pendingImpacts = [];
    pendingLoud = [];

    const out = poseBuf;
    poseBuf = new Float32Array(0);
    self.postMessage(
      { type: 'state', poses: out, impacts, scrapes: scrapes.length ? scrapes : null, loud, barrelRoll },
      [out.buffer]
    );
    busy = false;
  }
};

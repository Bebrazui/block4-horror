import * as THREE from 'three';

const MAX_LAMPS = 10;

// Физическая взвесь пыли: видна ТОЛЬКО в конусе фонарика и под горящими лампами,
// с законом Стокса (скорость оседания ~ r²), конвекцией, броуновским дрожанием и сдвигом воздуха от игрока.
export class PhysicalDust {
  constructor(scene, count = 220) {
    this.count = count;
    this.boxSize = 11.0;
    this.half = this.boxSize * 0.5;
    this.maxY = 3.18;

    this.positions = new Float32Array(count * 3);
    this.velocities = new Float32Array(count * 3);
    this.radii = new Float32Array(count); // условный размер пылинки 0.65..1.65
    this.seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this.positions[i * 3] = (Math.random() - 0.5) * this.boxSize;
      this.positions[i * 3 + 1] = 0.2 + Math.random() * (this.maxY - 0.2);
      this.positions[i * 3 + 2] = (Math.random() - 0.5) * this.boxSize;
      const r = 0.65 + Math.pow(Math.random(), 1.8) * 1.0; // большинство пылинок мелкие
      this.radii[i] = r;
      this.seeds[i] = Math.random() * 100;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute('aRadius', new THREE.BufferAttribute(this.radii, 1));
    this.geo.setAttribute('aSeed', new THREE.BufferAttribute(this.seeds, 1));

    const lampPositions = Array.from({ length: MAX_LAMPS }, () => new THREE.Vector3(0, -100, 0));
    const lampStrengths = new Float32Array(MAX_LAMPS);
    const lampColors = Array.from({ length: MAX_LAMPS }, () => new THREE.Color(0x9a9688));

    this.uniforms = {
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
      uFlashPos: { value: new THREE.Vector3() },
      uFlashDir: { value: new THREE.Vector3(1, 0, 0) },
      uFlashIntensity: { value: 0 },
      uFlashCosOuter: { value: Math.cos(0.68) },
      uFlashCosInner: { value: Math.cos(0.28) },
      uLampPos: { value: lampPositions },
      uLampStr: { value: lampStrengths },
      uLampCol: { value: lampColors },
    };

    this.mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: /* glsl */ `
        attribute float aRadius;
        attribute float aSeed;
        uniform float uPixelRatio;
        uniform float uTime;
        uniform vec3 uCamPos;
        uniform vec3 uFlashPos;
        uniform vec3 uFlashDir;
        uniform float uFlashIntensity;
        uniform float uFlashCosOuter;
        uniform float uFlashCosInner;
        uniform vec3 uLampPos[${MAX_LAMPS}];
        uniform float uLampStr[${MAX_LAMPS}];
        uniform vec3 uLampCol[${MAX_LAMPS}];

        varying float vAlpha;
        varying vec3 vColor;

        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float camDist = -mvPos.z;

          // Скрываем частицы слишком близко к глазу и далеко в тумане
          float nearFade = smoothstep(0.65, 1.55, camDist);
          float farFade = 1.0 - smoothstep(4.2, 8.8, camDist);

          // 1. Рассеяние в конусе фонарика
          vec3 toP = position - uFlashPos;
          float fDist = length(toP);
          vec3 fDir = toP / max(fDist, 0.001);
          float spotCos = dot(fDir, uFlashDir);
          float spotCone = smoothstep(uFlashCosOuter, uFlashCosInner, spotCos);
          float spotAtten = 1.0 / (1.0 + 0.14 * fDist * fDist);
          float flashLight = spotCone * spotAtten * clamp(uFlashIntensity / 14.5, 0.0, 1.2);

          vec3 accumColor = vec3(0.84, 0.81, 0.75) * flashLight;
          float accumLum = flashLight;

          // 2. Рассеяние под реальными потолочными лампами
          for (int i = 0; i < ${MAX_LAMPS}; i++) {
            if (uLampStr[i] > 0.01) {
              float ld = distance(position, uLampPos[i]);
              float att = smoothstep(3.2, 0.4, ld) * uLampStr[i];
              accumColor += uLampCol[i] * att;
              accumLum += att;
            }
          }

          // Едва заметное мерцание от вращения неровной пылинки в воздухе
          float glint = 0.65 + 0.35 * sin(uTime * 1.9 + aSeed * 6.283);

          // Деликатная прозрачность: пыль видна только в свете, не рябит в темноте
          vAlpha = clamp(accumLum * 0.34, 0.0, 0.34) * nearFade * farFade * glint;
          vColor = accumColor / max(accumLum, 0.001);

          float px = (aRadius * 11.5 * uPixelRatio) / max(camDist, 0.8);
          gl_PointSize = clamp(px, 1.0, 3.6);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying vec3 vColor;

        void main() {
          if (vAlpha < 0.01) discard;
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv) * 2.0;
          if (d > 1.0) discard;
          // Мягкий гауссов спад края (никаких резких круглых точек)
          float falloff = exp(-d * d * 3.8);
          gl_FragColor = vec4(vColor, vAlpha * falloff);
        }
      `,
    });

    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.prevPlayerPos = new THREE.Vector3();
    this.hasPrev = false;
  }

  setPixelRatio(pr) {
    this.uniforms.uPixelRatio.value = Math.min(pr, 2);
  }

  update(dt, time, camera, playerPos, flashlightOn, flashIntensity, flashPos, flashDir, lamps) {
    const pos = this.positions;
    const vel = this.velocities;
    const radii = this.radii;
    const seeds = this.seeds;

    // Скорость игрока для расчёта аэродинамического сдвига воздуха
    let pvx = 0;
    let pvz = 0;
    if (this.hasPrev && dt > 0.0001) {
      pvx = Math.max(-6, Math.min(6, (playerPos.x - this.prevPlayerPos.x) / dt));
      pvz = Math.max(-6, Math.min(6, (playerPos.z - this.prevPlayerPos.z) / dt));
    }
    this.prevPlayerPos.copy(playerPos);
    this.hasPrev = true;
    const pSpeed = Math.hypot(pvx, pvz);

    // Вязкое сопротивление воздуха (малая инерция пыли)
    const drag = Math.exp(-3.4 * dt);

    for (let i = 0; i < this.count; i++) {
      const ix = i * 3;
      let px = pos[ix];
      let py = pos[ix + 1];
      let pz = pos[ix + 2];
      let vx = vel[ix];
      let vy = vel[ix + 1];
      let vz = vel[ix + 2];
      const r = radii[i];
      const s = seeds[i];

      // Перенос объёма пыли вокруг игрока (без телепорта всей кучи сразу)
      const dxC = px - playerPos.x;
      const dzC = pz - playerPos.z;
      if (dxC > this.half) px -= this.boxSize;
      else if (dxC < -this.half) px += this.boxSize;
      if (dzC > this.half) pz -= this.boxSize;
      else if (dzC < -this.half) pz += this.boxSize;

      // 1. Вихревая конвекция помещения (некратные плавные синусы)
      const wx = Math.sin(py * 1.1 + time * 0.22 + pz * 0.35) * 0.07;
      const wy = Math.cos(px * 0.48 + time * 0.18 + pz * 0.42) * 0.045;
      const wz = Math.sin(px * 0.4 + time * 0.25 + py * 0.9) * 0.07;

      // 2. Закон Стокса: установившаяся скорость оседания ~ r²
      const settle = -0.022 * r * r;

      // 3. Лёгкое броуновское дрожание
      const br = 0.045 / Math.sqrt(r);
      const bx = (Math.sin(time * 4.3 + s * 13.7) * Math.cos(time * 2.9 + s * 7.1)) * br;
      const by = (Math.cos(time * 3.7 + s * 19.3) * Math.sin(time * 2.1 + s * 5.3)) * br * 0.7;
      const bz = (Math.sin(time * 3.1 + s * 11.1) * Math.cos(time * 4.7 + s * 3.7)) * br;

      // 4. Вязкое ускорение к потоку воздуха
      vx = vx * drag + (wx + bx) * (1 - drag);
      vy = vy * drag + (wy + settle + by) * (1 - drag);
      vz = vz * drag + (wz + bz) * (1 - drag);

      // 5. Возмущение воздуха от проходящего мимо игрока
      if (pSpeed > 0.25) {
        const dx = px - playerPos.x;
        const dz = pz - playerPos.z;
        const dy = py - 1.15;
        const distSq = dx * dx + dz * dz + dy * dy * 0.45;
        if (distSq < 2.8 && distSq > 0.04) {
          const dist = Math.sqrt(distSq);
          const push = (1 - dist / 1.67) * Math.min(1.4, pSpeed * 0.28) * dt;
          vx += (dx / dist) * push * 1.6 + pvx * push * 0.12;
          vy += 0.25 * push;
          vz += (dz / dist) * push * 1.6 + pvz * push * 0.12;
        }
      }

      px += vx * dt;
      py += vy * dt;
      pz += vz * dt;

      // Пол и потолок: пыль не проваливается в пустоту
      if (py < 0.12) {
        py = this.maxY - Math.random() * 0.2;
        vy = 0;
      } else if (py > this.maxY) {
        py = this.maxY;
        vy = -Math.abs(vy) * 0.3;
      }

      pos[ix] = px;
      pos[ix + 1] = py;
      pos[ix + 2] = pz;
      vel[ix] = vx;
      vel[ix + 1] = vy;
      vel[ix + 2] = vz;
    }

    this.geo.attributes.position.needsUpdate = true;

    // Обновление света для шейдера
    this.uniforms.uTime.value = time;
    this.uniforms.uCamPos.value.copy(camera.position);
    this.uniforms.uFlashPos.value.copy(flashPos);
    this.uniforms.uFlashDir.value.copy(flashDir);
    this.uniforms.uFlashIntensity.value = flashlightOn ? flashIntensity : 0;

    for (let i = 0; i < MAX_LAMPS; i++) {
      if (i < lamps.length) {
        const l = lamps[i];
        this.uniforms.uLampPos.value[i].copy(l.pos);
        this.uniforms.uLampStr.value[i] = l.isOn ? 0.42 : 0.0;
        this.uniforms.uLampCol.value[i].copy(l.baseColor);
      } else {
        this.uniforms.uLampStr.value[i] = 0.0;
      }
    }
  }
}

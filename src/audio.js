import { countWallsBetween } from './level.js';

// Процедурный Web Audio движок с HRTF 3D-позиционированием, окклюзией стен и реверберацией бетонного подземелья.

function createNoiseBuffer(ctx, durationSec = 4, pink = false) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    if (pink) {
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    } else {
      data[i] = white;
    }
  }
  return buffer;
}

function createReverbImpulse(ctx, duration = 3.2, decay = 2.6) {
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * duration);
  const impulse = ctx.createBuffer(2, length, sr);
  // Дискретные ранние отражения бетонного коридора (с лёгким рассинхроном L/R для ширины сцены)
  const earlyTaps = [
    [0.011, 0.55], [0.019, 0.42], [0.027, 0.36],
    [0.038, 0.30], [0.049, 0.24], [0.067, 0.19],
  ];
  for (let ch = 0; ch < 2; ch++) {
    const channel = impulse.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const white = (Math.random() * 2 - 1) * Math.pow(1 - t, decay);
      // Низкочастотное сглаживание хвоста (воздух и сырой бетон съедают верх)
      const smooth = 0.28 + 0.60 * t;
      last = last * smooth + white * (1 - smooth);
      channel[i] = last * 0.66;
    }
    const chOffset = ch === 0 ? 0 : 0.0024;
    for (const [sec, amp] of earlyTaps) {
      const idx = Math.floor((sec + chOffset) * sr);
      if (idx + 3 < length) {
        const sign = (idx + ch) % 2 === 0 ? 1 : -1;
        channel[idx] += sign * amp * 0.75;
        channel[idx + 1] += sign * amp * 0.38;
        channel[idx + 2] -= sign * amp * 0.18;
      }
    }
  }
  return impulse;
}

export class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dryBus = null;
    this.reverbSend = null;
    this.noiseBuf = null;
    this.pinkBuf = null;
    this.volume = 0.85;
    this.muted = false;
    this.initialized = false;

    this.lampNodes = [];
    this.entityPanner = null;
    this.entityOccFilter = null;
    this.entityOccGain = null;
    this.entityOccRevSend = null;
    this.entityBreathGain = null;
    this.entityBreathFilter = null;
    this.entityStepTimer = 0;
    this.occTimer = 0;
    this.precomputed = null;
    this.prewarmPromise = null;
    this.lastListenerPos = { x: 0, y: 1.6, z: 0 };

    this.droneGain = null;
    this.tensionFilter = null;
    this.heartTimer = 0;
    this.breathTimer = 0;
    this.ambientEventTimer = 2.5;
    this.powerHumOsc = null;
    this.powerHumGain = null;
    this.stepIndex = 0;
    this.lastStepPitch = 1.0;
    this.lastEntityStepPitch = 1.0;
    this.brownBuf = null;
    this.forwardTmp = { x: 0, y: 0, z: -1 };
    this.upTmp = { x: 0, y: 1, z: 0 };
  }

  // Предрасчёт шумовых буферов и импульса реверба в отдельном потоке (audioWorker.js)
  prewarm() {
    if (this.prewarmPromise) return this.prewarmPromise;
    this.prewarmPromise = new Promise((resolve) => {
      try {
        const worker = new Worker(new URL('./audioWorker.js', import.meta.url), { type: 'module' });
        worker.onmessage = (e) => {
          this.precomputed = e.data;
          worker.terminate();
          resolve();
        };
        worker.onerror = () => {
          worker.terminate();
          resolve();
        };
        worker.postMessage({ sampleRate: 48000 });
      } catch {
        resolve();
      }
    });
    return this.prewarmPromise;
  }

  _wrapBuffer(data, sr) {
    const buf = this.ctx.createBuffer(1, data.length, sr);
    buf.copyToChannel(data, 0);
    return buf;
  }

  init() {
    if (this.initialized) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    const pre = this.precomputed;
    if (pre && pre.sampleRate === this.ctx.sampleRate) {
      this.noiseBuf = this._wrapBuffer(pre.white, pre.sampleRate);
      this.pinkBuf = this._wrapBuffer(pre.pink, pre.sampleRate);
      this.brownBuf = this._wrapBuffer(pre.brown, pre.sampleRate);
    } else if (pre) {
      // Частота AudioContext отличается от 48 кГц (например, 44.1 кГц) — переиспользуем данные без пересчёта
      this.noiseBuf = this._wrapBuffer(pre.white, pre.sampleRate);
      this.pinkBuf = this._wrapBuffer(pre.pink, pre.sampleRate);
      this.brownBuf = this._wrapBuffer(pre.brown, pre.sampleRate);
    } else {
      this.noiseBuf = createNoiseBuffer(this.ctx, 4, false);
      this.pinkBuf = createNoiseBuffer(this.ctx, 5, true);
      this.brownBuf = (() => {
        const len = Math.floor(this.ctx.sampleRate * 4);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.045 * w) / 1.045;
          data[i] = last * 3.4;
        }
        return buf;
      })();
    }

    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.16;

    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(compressor);
    compressor.connect(this.ctx.destination);

    this.dryBus = this.ctx.createGain();
    this.dryBus.gain.value = 1;
    this.dryBus.connect(this.master);

    const convolver = this.ctx.createConvolver();
    if (pre && pre.irL && pre.irR) {
      const irBuf = this.ctx.createBuffer(2, pre.irL.length, pre.sampleRate);
      irBuf.copyToChannel(pre.irL, 0);
      irBuf.copyToChannel(pre.irR, 1);
      convolver.buffer = irBuf;
    } else {
      convolver.buffer = createReverbImpulse(this.ctx, 3.1, 2.5);
    }
    this.precomputed = null;
    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.42;
    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 1;
    this.reverbSend.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(this.master);

    this._startAmbientBeds();
    this._setupEntityLoop();
    this.initialized = true;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  setPaused(paused) {
    if (!this.ctx || !this.master) return;
    const target = paused ? this.volume * 0.22 : this.volume;
    this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _startAmbientBeds() {
    const t = this.ctx.currentTime;

    // 1. Суб-басовый гул объекта и трансформатора
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.13;
    this.tensionFilter = this.ctx.createBiquadFilter();
    this.tensionFilter.type = 'lowpass';
    this.tensionFilter.frequency.value = 110;
    this.tensionFilter.Q.value = 2.2;

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 38;
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 57.1; // лёгкое биение
    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.value = 29;

    const o1g = this.ctx.createGain(); o1g.gain.value = 0.35;
    const o2g = this.ctx.createGain(); o2g.gain.value = 0.22;
    const o3g = this.ctx.createGain(); o3g.gain.value = 0.55;

    osc1.connect(o1g); o1g.connect(this.tensionFilter);
    osc2.connect(o2g); o2g.connect(this.tensionFilter);
    osc3.connect(o3g); o3g.connect(this.tensionFilter);
    this.tensionFilter.connect(this.droneGain);
    this.droneGain.connect(this.dryBus);

    // 2. Далёкая вентиляция (розовый шум через движущийся полосовой фильтр)
    const airSrc = this.ctx.createBufferSource();
    airSrc.buffer = this.pinkBuf;
    airSrc.loop = true;
    const airFilter = this.ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 195;
    airFilter.Q.value = 2.4;
    const airLfo = this.ctx.createOscillator();
    airLfo.frequency.value = 0.085;
    const airLfoGain = this.ctx.createGain();
    airLfoGain.gain.value = 78;
    airLfo.connect(airLfoGain);
    airLfoGain.connect(airFilter.frequency);

    const airGain = this.ctx.createGain();
    airGain.gain.value = 0.095;
    airSrc.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(this.dryBus);
    airGain.connect(this.reverbSend);

    // 3. Гул щитка/питания (усиливается по мере вставки предохранителей)
    this.powerHumOsc = this.ctx.createOscillator();
    this.powerHumOsc.type = 'sawtooth';
    this.powerHumOsc.frequency.value = 50;
    const humFilter = this.ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 180;
    this.powerHumGain = this.ctx.createGain();
    this.powerHumGain.gain.value = 0;
    this.powerHumOsc.connect(humFilter);
    humFilter.connect(this.powerHumGain);
    this.powerHumGain.connect(this.dryBus);

    osc1.start(t);
    osc2.start(t);
    osc3.start(t);
    airSrc.start(t);
    airLfo.start(t);
    this.powerHumOsc.start(t);
  }

  _makePanner(x, y, z, refDistance = 1.6, maxDistance = 24, rolloff = 1.6) {
    const p = this.ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = refDistance;
    p.maxDistance = maxDistance;
    p.rolloffFactor = rolloff;
    p.positionX.value = x;
    p.positionY.value = y;
    p.positionZ.value = z;
    return p;
  }

  // Подключает 3D-panner с учётом бетонных стен между источником и игроком (equalpower — быстрее и громче на мобилках)
  _connectOccludedPanner(pos, refDist = 3.2, maxDist = 26, rolloff = 0.9, baseRev = 0.42) {
    const panner = this._makePanner(pos.x, pos.y, pos.z, refDist, maxDist, rolloff);
    panner.panningModel = 'equalpower';
    const lp = this.lastListenerPos;
    const walls = countWallsBetween(lp.x, lp.z, pos.x, pos.z);
    const dist = Math.hypot(pos.x - lp.x, pos.z - lp.z);
    const occCut = [16000, 920, 460, 260][walls];
    const airCut = 18000 / (1 + Math.max(0, dist - 5) * 0.09);

    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = Math.min(occCut, airCut);
    filt.Q.value = 0.72;

    const dryG = this.ctx.createGain();
    dryG.gain.value = [1.0, 0.76, 0.54, 0.34][walls];

    const revG = this.ctx.createGain();
    revG.gain.value = baseRev + walls * 0.12;

    panner.connect(filt);
    filt.connect(dryG);
    dryG.connect(this.dryBus);
    filt.connect(revG);
    revG.connect(this.reverbSend);
    return panner;
  }

  registerFlickerLamps(lamps) {
    if (!this.initialized) return;
    // Очистка старых источников при перезапуске
    for (const node of this.lampNodes) {
      try { node.osc.stop(); node.panner.disconnect(); } catch {}
    }
    this.lampNodes = [];

    for (const lamp of lamps) {
      if (!lamp.flicker) continue;
      const panner = this._makePanner(lamp.pos.x, lamp.pos.y, lamp.pos.z, 1.0, 14, 1.9);
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = 98 + Math.random() * 6;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 260;
      filter.Q.value = 3.2;
      const occFilter = this.ctx.createBiquadFilter();
      occFilter.type = 'lowpass';
      occFilter.frequency.value = 1800;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.0;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(panner);
      panner.connect(occFilter);
      occFilter.connect(this.dryBus);
      occFilter.connect(this.reverbSend);
      osc.start();

      this.lampNodes.push({ lamp, osc, gain, panner, occFilter });
    }
  }

  _setupEntityLoop() {
    this.entityPanner = this._makePanner(0, 1.5, -20, 3.0, 32, 1.05);
    this.entityPanner.panningModel = 'equalpower';

    this.entityOccFilter = this.ctx.createBiquadFilter();
    this.entityOccFilter.type = 'lowpass';
    this.entityOccFilter.frequency.value = 12000;
    this.entityOccFilter.Q.value = 0.72;

    this.entityOccGain = this.ctx.createGain();
    this.entityOccGain.gain.value = 1.0;

    this.entityOccRevSend = this.ctx.createGain();
    this.entityOccRevSend.gain.value = 0.65;

    this.entityPanner.connect(this.entityOccFilter);
    this.entityOccFilter.connect(this.entityOccGain);
    this.entityOccGain.connect(this.dryBus);
    this.entityOccFilter.connect(this.entityOccRevSend);
    this.entityOccRevSend.connect(this.reverbSend);

    // Постоянное скребущее дыхание существа
    const breathSrc = this.ctx.createBufferSource();
    breathSrc.buffer = this.pinkBuf;
    breathSrc.loop = true;

    this.entityBreathFilter = this.ctx.createBiquadFilter();
    this.entityBreathFilter.type = 'bandpass';
    this.entityBreathFilter.frequency.value = 320;
    this.entityBreathFilter.Q.value = 5.5;

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.55;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(this.entityBreathFilter.frequency);

    this.entityBreathGain = this.ctx.createGain();
    this.entityBreathGain.gain.value = 0.08;

    breathSrc.connect(this.entityBreathFilter);
    this.entityBreathFilter.connect(this.entityBreathGain);
    this.entityBreathGain.connect(this.entityPanner);

    breathSrc.start();
    lfo.start();
  }

  updateListener(camera) {
    if (!this.initialized || !this.ctx) return;
    const l = this.ctx.listener;
    const p = camera.position;
    this.lastListenerPos.x = p.x;
    this.lastListenerPos.y = p.y;
    this.lastListenerPos.z = p.z;
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    // Forward = -Z axis of camera
    const fx = -e[8], fy = -e[9], fz = -e[10];
    const ux = e[4], uy = e[5], uz = e[6];

    if (l.positionX) {
      const t = this.ctx.currentTime;
      l.positionX.setTargetAtTime(p.x, t, 0.01);
      l.positionY.setTargetAtTime(p.y, t, 0.01);
      l.positionZ.setTargetAtTime(p.z, t, 0.01);
      l.forwardX.setTargetAtTime(fx, t, 0.01);
      l.forwardY.setTargetAtTime(fy, t, 0.01);
      l.forwardZ.setTargetAtTime(fz, t, 0.01);
      l.upX.setTargetAtTime(ux, t, 0.01);
      l.upY.setTargetAtTime(uy, t, 0.01);
      l.upZ.setTargetAtTime(uz, t, 0.01);
    } else if (l.setPosition) {
      l.setPosition(p.x, p.y, p.z);
      l.setOrientation(fx, fy, fz, ux, uy, uz);
    }
  }

  update(dt, state) {
    if (!this.initialized || !this.ctx || state.paused || state.ended) return;
    const t = this.ctx.currentTime;

    // Окклюзию стенами пересчитываем на 10 Гц (сглаживается setTargetAtTime), не каждый кадр!
    this.occTimer -= dt;
    const doOcc = this.occTimer <= 0;
    if (doOcc) this.occTimer = 0.1;

    // Позиция и звук существа
    if (this.entityPanner && state.entityPos) {
      this.entityPanner.positionX.setTargetAtTime(state.entityPos.x, t, 0.03);
      this.entityPanner.positionY.setTargetAtTime(1.55, t, 0.03);
      this.entityPanner.positionZ.setTargetAtTime(state.entityPos.z, t, 0.03);

      const chasing = state.entityMode === 'chase';
      this.entityBreathGain.gain.setTargetAtTime(chasing ? 0.52 : 0.24, t, 0.12);
      this.entityBreathFilter.frequency.setTargetAtTime(chasing ? 680 : 380, t, 0.15);

      if (doOcc && this.entityOccFilter && state.playerPos) {
        const walls = countWallsBetween(state.playerPos.x, state.playerPos.z, state.entityPos.x, state.entityPos.z);
        const occCut = [16000, 1050, 560, 340][walls];
        const airCut = 18000 / (1 + Math.max(0, state.entityDist - 4) * 0.09);
        this.entityOccFilter.frequency.setTargetAtTime(Math.min(occCut, airCut), t, 0.075);
        this.entityOccGain.gain.setTargetAtTime([1.0, 0.78, 0.56, 0.36][walls], t, 0.08);
        this.entityOccRevSend.gain.setTargetAtTime(0.55 + walls * 0.12, t, 0.09);
      }

      // Шаги строго по сигналу анимации существа (синхронно с толчком камеры!)
      if (state.entityStepped) {
        this.playEntityStep(chasing ? 0.92 : 0.62);
      }
    }

    // Тревожный гул, зависящий от близости существа
    const danger = Math.max(0, Math.min(1, 1 - (state.entityDist - 2.2) / 16));
    if (this.droneGain && this.tensionFilter) {
      this.droneGain.gain.setTargetAtTime(0.11 + danger * 0.24, t, 0.15);
      this.tensionFilter.frequency.setTargetAtTime(95 + danger * 240, t, 0.18);
    }

    // Треск мерцающих ламп с окклюзией стен
    for (const node of this.lampNodes) {
      const target = node.lamp.isOn ? 0.018 : 0.0;
      node.gain.gain.setTargetAtTime(target, t, 0.015);
      if (doOcc && node.occFilter && state.playerPos) {
        const walls = countWallsBetween(state.playerPos.x, state.playerPos.z, node.lamp.pos.x, node.lamp.pos.z);
        node.occFilter.frequency.setTargetAtTime([2800, 620, 280, 160][walls], t, 0.12);
      }
    }

    // Сердцебиение при страхе/близости
    let heartBeat = 0;
    if (danger > 0.16 || state.stamina < 0.35) {
      const intensity = Math.max(danger, (0.35 - state.stamina) * 1.6);
      const bpm = 64 + intensity * 96;
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = 60 / bpm;
        this.playHeartbeat(Math.min(1, intensity));
        heartBeat = Math.min(1, intensity);
      }
    }

    // Дыхание игрока после бега или при страхе
    if (state.stamina < 0.72 || danger > 0.45) {
      const exertion = Math.max((0.72 - state.stamina) / 0.72, (danger - 0.35) * 1.1);
      this.breathTimer -= dt;
      if (this.breathTimer <= 0) {
        this.breathTimer = 1.65 - exertion * 0.78;
        this.playPlayerBreath(Math.max(0.1, Math.min(0.85, exertion)));
      }
    }

    // Редкие фоновые события в 3D вокруг игрока (капли, трубы, металл)
    this.ambientEventTimer -= dt;
    if (this.ambientEventTimer <= 0) {
      this.ambientEventTimer = 2.6 + Math.random() * 5.2;
      this._triggerAmbientEvent(state.playerPos);
    }
    return heartBeat;
  }

  playFootstep(inPuddle, sprinting, crouching) {
    if (!this.initialized || !this.brownBuf) return;
    const t = this.ctx.currentTime;
    const isLeft = (this.stepIndex++ % 2) === 0;

    // Анти-повтор: гарантируем отличие высоты/тембра от прошлого шага
    let pitch = 0.84 + Math.random() * 0.34;
    if (Math.abs(pitch - this.lastStepPitch) < 0.08) {
      pitch = pitch > 1.0 ? pitch - 0.14 : pitch + 0.14;
    }
    this.lastStepPitch = pitch;

    const footBias = isLeft ? 0.96 : 1.05;
    const baseVol = crouching ? 0.15 : (sprinting ? 0.42 : 0.27);
    const vol = baseVol * (0.86 + Math.random() * 0.28);

    // Стерео-смещение левой/правой ноги под собственными ушами
    const stepOut = this.ctx.createStereoPanner();
    stepOut.pan.value = (isLeft ? -0.13 : 0.13) + (Math.random() - 0.5) * 0.05;
    stepOut.connect(this.dryBus);

    const revSend = this.ctx.createGain();
    revSend.gain.value = inPuddle ? 0.42 : (sprinting ? 0.36 : 0.26);
    stepOut.connect(revSend);
    revSend.connect(this.reverbSend);

    // 1. Удар пятки: отфильтрованный коричневый шум через 2 резонанса бетона (без синус-гула!)
    const heelLen = sprinting ? 0.095 : (crouching ? 0.065 : 0.082);
    const heelSrc = this.ctx.createBufferSource();
    heelSrc.buffer = this.brownBuf;
    const heelOffset = Math.random() * 3.1;

    const heelLow = this.ctx.createBiquadFilter();
    heelLow.type = 'bandpass';
    heelLow.frequency.value = (sprinting ? 118 : 96) * pitch * footBias;
    heelLow.Q.value = 1.6 + Math.random() * 0.9;

    const heelMid = this.ctx.createBiquadFilter();
    heelMid.type = 'bandpass';
    heelMid.frequency.value = (inPuddle ? 290 : 255) * pitch * (0.9 + Math.random() * 0.25);
    heelMid.Q.value = 1.4 + Math.random() * 0.8;

    const heelGain = this.ctx.createGain();
    heelGain.gain.setValueAtTime(0.001, t);
    heelGain.gain.linearRampToValueAtTime(vol * 1.15, t + 0.004 + Math.random() * 0.004);
    heelGain.gain.exponentialRampToValueAtTime(0.001, t + heelLen);

    heelSrc.connect(heelLow);
    heelSrc.connect(heelMid);
    heelLow.connect(heelGain);
    heelMid.connect(heelGain);
    heelGain.connect(stepOut);
    heelSrc.start(t, heelOffset, heelLen + 0.02);

    // 2. Перекат стопы к носку (мягкий сдвиг давления на пол)
    const rollDelay = (sprinting ? 0.036 : (crouching ? 0.092 : 0.062)) * (0.85 + Math.random() * 0.35);
    const rollDur = (sprinting ? 0.075 : 0.115) * (0.85 + Math.random() * 0.3);
    const rollSrc = this.ctx.createBufferSource();
    rollSrc.buffer = this.pinkBuf;

    const rollFilt = this.ctx.createBiquadFilter();
    rollFilt.type = 'bandpass';
    const rollStartF = (inPuddle ? 520 : 380) * pitch;
    rollFilt.frequency.setValueAtTime(rollStartF, t + rollDelay);
    rollFilt.frequency.exponentialRampToValueAtTime(rollStartF * (1.85 + Math.random() * 0.55), t + rollDelay + rollDur);
    rollFilt.Q.value = inPuddle ? 0.9 : 1.5 + Math.random() * 0.7;

    const rollGain = this.ctx.createGain();
    rollGain.gain.setValueAtTime(0.001, t + rollDelay);
    rollGain.gain.linearRampToValueAtTime(vol * (inPuddle ? 0.52 : 0.34), t + rollDelay + 0.014);
    rollGain.gain.exponentialRampToValueAtTime(0.001, t + rollDelay + rollDur);

    rollSrc.connect(rollFilt);
    rollFilt.connect(rollGain);
    rollGain.connect(stepOut);
    rollSrc.start(t + rollDelay, Math.random() * 3.8, rollDur + 0.03);

    // 3. Мелкая крошка под подошвой (приглушённый розовый шум, без «песочного» шипения)
    const gritCount = inPuddle ? 1 : (sprinting ? 3 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 2));
    for (let i = 0; i < gritCount; i++) {
      const gTime = t + 0.008 + Math.random() * (rollDelay + 0.075);
      const gDur = 0.007 + Math.random() * 0.013;
      const gSrc = this.ctx.createBufferSource();
      gSrc.buffer = this.pinkBuf;

      const gFilt = this.ctx.createBiquadFilter();
      gFilt.type = 'bandpass';
      gFilt.frequency.value = 950 + Math.random() * 1950;
      gFilt.Q.value = 3.6 + Math.random() * 2.4;

      const gGain = this.ctx.createGain();
      const gAmp = vol * (0.045 + Math.random() * 0.11);
      gGain.gain.setValueAtTime(0.001, gTime);
      gGain.gain.linearRampToValueAtTime(gAmp, gTime + 0.002);
      gGain.gain.exponentialRampToValueAtTime(0.001, gTime + gDur);

      gSrc.connect(gFilt);
      gFilt.connect(gGain);
      gGain.connect(stepOut);
      gSrc.start(gTime, Math.random() * 3.5, gDur + 0.01);
    }

    // 4. Реалистичный шаг по мелкой луже (без мультяшных синус-бульков!)
    if (inPuddle) {
      // Первый плотный влажный плеск при сжатии воды под подошвой
      const splash1 = this.ctx.createBufferSource();
      splash1.buffer = this.pinkBuf;
      const f1 = this.ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.setValueAtTime(680 + Math.random() * 180, t + 0.008);
      f1.frequency.exponentialRampToValueAtTime(1950 + Math.random() * 480, t + 0.045);
      f1.frequency.exponentialRampToValueAtTime(880 + Math.random() * 240, t + 0.19);
      f1.Q.value = 1.15;
      const g1 = this.ctx.createGain();
      g1.gain.setValueAtTime(0.001, t + 0.008);
      g1.gain.linearRampToValueAtTime(vol * 0.72, t + 0.028);
      g1.gain.exponentialRampToValueAtTime(0.001, t + 0.21 + Math.random() * 0.04);
      splash1.connect(f1);
      f1.connect(g1);
      g1.connect(stepOut);
      splash1.start(t + 0.008, Math.random() * 3.0, 0.26);

      // Вторичное расхождение воды в стороны и отрыв мокрой подошвы
      const d2 = 0.042 + Math.random() * 0.025;
      const splash2 = this.ctx.createBufferSource();
      splash2.buffer = this.pinkBuf;
      const f2 = this.ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.setValueAtTime(1650 + Math.random() * 520, t + d2);
      f2.frequency.exponentialRampToValueAtTime(760 + Math.random() * 220, t + d2 + 0.16);
      f2.Q.value = 1.5;
      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.001, t + d2);
      g2.gain.linearRampToValueAtTime(vol * 0.36, t + d2 + 0.022);
      g2.gain.exponentialRampToValueAtTime(0.001, t + d2 + 0.18 + Math.random() * 0.05);
      splash2.connect(f2);
      f2.connect(g2);
      g2.connect(stepOut);
      splash2.start(t + d2, Math.random() * 3.2, 0.24);

      // Негромкий влажный шлепок воды на выходе (не синус!)
      const slap = this.ctx.createBufferSource();
      slap.buffer = this.noiseBuf;
      const f3 = this.ctx.createBiquadFilter();
      f3.type = 'highpass';
      f3.frequency.value = 2400 + Math.random() * 900;
      const g3 = this.ctx.createGain();
      g3.gain.setValueAtTime(0.001, t + 0.015);
      g3.gain.linearRampToValueAtTime(vol * 0.16, t + 0.022);
      g3.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
      slap.connect(f3);
      f3.connect(g3);
      g3.connect(stepOut);
      slap.start(t + 0.015, Math.random() * 3.0, 0.11);
    }

    // 5. Едва слышный шорох ткани/куртки на случайной фазе
    if (!crouching || Math.random() < 0.6) {
      const clothStart = t + 0.02 + Math.random() * 0.055;
      const clothDur = 0.08 + Math.random() * 0.07;
      const rustle = this.ctx.createBufferSource();
      rustle.buffer = this.pinkBuf;
      const rf = this.ctx.createBiquadFilter();
      rf.type = 'bandpass';
      rf.frequency.value = 1400 + Math.random() * 1100;
      rf.Q.value = 1.6;
      const rg = this.ctx.createGain();
      rg.gain.setValueAtTime(0.001, clothStart);
      rg.gain.linearRampToValueAtTime(vol * (0.07 + Math.random() * 0.07), clothStart + 0.024);
      rg.gain.exponentialRampToValueAtTime(0.001, clothStart + clothDur);
      rustle.connect(rf);
      rf.connect(rg);
      rg.connect(stepOut);
      rustle.start(clothStart, Math.random() * 3.8, clothDur + 0.02);
    }
  }

  playEntityStep(intensity = 0.6) {
    if (!this.initialized || !this.entityPanner || !this.brownBuf) return;
    const t = this.ctx.currentTime;

    let pitch = 0.8 + Math.random() * 0.4;
    if (Math.abs(pitch - this.lastEntityStepPitch) < 0.1) {
      pitch = pitch > 1.0 ? pitch - 0.15 : pitch + 0.15;
    }
    this.lastEntityStepPitch = pitch;

    // 1. Тяжёлый удар ступни (читаемая среднечастотная полоса 240–480 Гц — слышно и с динамика телефона!)
    const impact = this.ctx.createBufferSource();
    impact.buffer = this.brownBuf;
    const lowF = this.ctx.createBiquadFilter();
    lowF.type = 'bandpass';
    lowF.frequency.value = 110 * pitch;
    lowF.Q.value = 1.1;
    const midF = this.ctx.createBiquadFilter();
    midF.type = 'bandpass';
    midF.frequency.value = 310 * pitch;
    midF.Q.value = 1.3;
    const ig = this.ctx.createGain();
    ig.gain.setValueAtTime(0.001, t);
    ig.gain.linearRampToValueAtTime(1.15 * intensity, t + 0.008);
    ig.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    impact.connect(lowF);
    impact.connect(midF);
    lowF.connect(ig);
    midF.connect(ig);
    ig.connect(this.entityPanner);
    impact.start(t, Math.random() * 2.8, 0.26);

    // 2. Влажное/металлическое волочение по бетону (pinkBuf вместо песочного white)
    const scrapeDelay = 0.045 + Math.random() * 0.06;
    const scrapeDur = 0.16 + Math.random() * 0.18;
    const scrape = this.ctx.createBufferSource();
    scrape.buffer = this.pinkBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(640 + Math.random() * 340, t + scrapeDelay);
    f.frequency.exponentialRampToValueAtTime(310 + Math.random() * 140, t + scrapeDelay + scrapeDur);
    f.Q.value = 2.6 + Math.random() * 1.4;
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.001, t + scrapeDelay);
    sg.gain.linearRampToValueAtTime(0.42 * intensity, t + scrapeDelay + 0.045);
    sg.gain.exponentialRampToValueAtTime(0.001, t + scrapeDelay + scrapeDur);
    scrape.connect(f);
    f.connect(sg);
    sg.connect(this.entityPanner);
    scrape.start(t + scrapeDelay, Math.random() * 2.8, scrapeDur + 0.03);

    // 3. Крошка/щебень под весом аномалии
    for (let i = 0; i < 2; i++) {
      const ct = t + 0.015 + Math.random() * 0.12;
      const cSrc = this.ctx.createBufferSource();
      cSrc.buffer = this.pinkBuf;
      const cf = this.ctx.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.value = 920 + Math.random() * 1200;
      cf.Q.value = 2.8;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.001, ct);
      cg.gain.linearRampToValueAtTime(0.18 * intensity, ct + 0.004);
      cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.025 + Math.random() * 0.02);
      cSrc.connect(cf);
      cf.connect(cg);
      cg.connect(this.entityPanner);
      cSrc.start(ct, Math.random() * 3, 0.05);
    }
  }

  playFlashlightClick(on) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const freqs = on ? [2400, 1450] : [1850, 980];
    freqs.forEach((freq, i) => {
      const start = t + i * 0.022;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = 4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.26, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.022);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.dryBus);
      src.start(start, Math.random(), 0.03);
    });
  }

  playPickup(type = 'fuse') {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = type === 'fuse' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(type === 'fuse' ? 680 : 420, t);
    osc.frequency.exponentialRampToValueAtTime(type === 'fuse' ? 320 : 190, t + 0.13);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.dryBus);
    g.connect(this.reverbSend);
    osc.start(t);
    osc.stop(t + 0.18);

    // Металлический контакт
    const click = this.ctx.createBufferSource();
    click.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = type === 'fuse' ? 2100 : 1300;
    f.Q.value = 6;
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.24, t + 0.03);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    click.connect(f);
    f.connect(cg);
    cg.connect(this.dryBus);
    click.start(t + 0.03, Math.random(), 0.06);
  }

  playInstallFuse(count) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;

    // Защёлка рубильника
    const clunk = this.ctx.createOscillator();
    clunk.type = 'sawtooth';
    clunk.frequency.setValueAtTime(160, t);
    clunk.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.45, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    clunk.connect(cg);
    cg.connect(this.dryBus);
    cg.connect(this.reverbSend);
    clunk.start(t);
    clunk.stop(t + 0.26);

    // Электрический разряд
    const arc = this.ctx.createBufferSource();
    arc.buffer = this.noiseBuf;
    const af = this.ctx.createBiquadFilter();
    af.type = 'bandpass';
    af.frequency.value = 2800;
    af.Q.value = 3;
    const ag = this.ctx.createGain();
    ag.gain.setValueAtTime(0.26, t + 0.05);
    ag.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    arc.connect(af);
    af.connect(ag);
    ag.connect(this.reverbSend);
    arc.start(t + 0.05, Math.random(), 0.36);

    // Нарастающий гул щитка
    if (this.powerHumGain && this.powerHumOsc) {
      this.powerHumOsc.frequency.setTargetAtTime(50 + count * 12, t, 0.25);
      this.powerHumGain.gain.setTargetAtTime(count * 0.045, t, 0.3);
    }
  }

  playElevatorOpen() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const scrape = this.ctx.createBufferSource();
    scrape.buffer = this.pinkBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(340, t);
    filter.frequency.linearRampToValueAtTime(620, t + 1.1);
    filter.frequency.linearRampToValueAtTime(220, t + 2.2);
    filter.Q.value = 4;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.42, t + 0.2);
    g.gain.linearRampToValueAtTime(0.32, t + 1.7);
    g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);

    scrape.connect(filter);
    filter.connect(g);
    g.connect(this.dryBus);
    g.connect(this.reverbSend);
    scrape.start(t, 0, 2.5);

    const bell = this.ctx.createOscillator();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(493.8, t + 0.05);
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.18, t + 0.05);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
    bell.connect(bg);
    bg.connect(this.reverbSend);
    bell.start(t + 0.05);
    bell.stop(t + 1.7);
  }

  playHeartbeat(intensity) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const beats = [
      { offset: 0, freq: 56, amp: 0.36 * intensity },
      { offset: 0.19, freq: 48, amp: 0.24 * intensity },
    ];
    for (const b of beats) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(b.freq, t + b.offset);
      osc.frequency.exponentialRampToValueAtTime(24, t + b.offset + 0.12);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t + b.offset);
      g.gain.linearRampToValueAtTime(b.amp, t + b.offset + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + b.offset + 0.16);
      osc.connect(g);
      g.connect(this.dryBus);
      osc.start(t + b.offset);
      osc.stop(t + b.offset + 0.18);
    }
  }

  playPlayerBreath(intensity) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.pinkBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.linearRampToValueAtTime(640, t + 0.28);
    filter.frequency.linearRampToValueAtTime(320, t + 0.72);
    filter.Q.value = 1.9;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.11 * intensity, t + 0.22);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.74);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.dryBus);
    src.start(t, Math.random() * 2, 0.78);
  }

  playSpotStinger() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const notes = [103.8, 110.0, 293.6, 311.1]; // жёсткие малые секунды
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, t + 1.4);

      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(freq * 3.2, t);
      f.frequency.exponentialRampToValueAtTime(freq * 1.4, t + 1.4);
      f.Q.value = 2.6;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.8);

      osc.connect(f);
      f.connect(g);
      g.connect(this.dryBus);
      g.connect(this.reverbSend);
      osc.start(t);
      osc.stop(t + 1.85);
    });
  }

  playCaughtScare() {
    if (!this.initialized || !this.brownBuf) return;
    const t = this.ctx.currentTime;

    // Чистая, но громкая и жёсткая по динамике шина (уход сознания только ПОСЛЕ удара о пол!)
    const deathFilter = this.ctx.createBiquadFilter();
    deathFilter.type = 'lowpass';
    deathFilter.frequency.setValueAtTime(18000, t);
    deathFilter.frequency.setValueAtTime(15000, t + 1.25);
    deathFilter.frequency.exponentialRampToValueAtTime(280, t + 2.45);
    deathFilter.Q.value = 0.7;

    const deathBus = this.ctx.createGain();
    deathBus.gain.setValueAtTime(1.25, t);
    deathBus.gain.setValueAtTime(1.05, t + 1.35);
    deathBus.gain.exponentialRampToValueAtTime(0.001, t + 2.65);
    deathFilter.connect(deathBus);
    deathBus.connect(this.dryBus);

    // 1. Резкий громкий удар-захват прямо в упор (высокий контраст с тишиной коридора)
    const grab = this.ctx.createBufferSource();
    grab.buffer = this.brownBuf;
    const grabF = this.ctx.createBiquadFilter();
    grabF.type = 'lowpass';
    grabF.frequency.value = 320;
    const grabG = this.ctx.createGain();
    grabG.gain.setValueAtTime(0.001, t);
    grabG.gain.linearRampToValueAtTime(1.35, t + 0.008);
    grabG.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    grab.connect(grabF);
    grabF.connect(grabG);
    grabG.connect(deathFilter);
    grabG.connect(this.reverbSend);
    grab.start(t, 0.2, 0.45);

    const snap = this.ctx.createBufferSource();
    snap.buffer = this.noiseBuf;
    const snapF = this.ctx.createBiquadFilter();
    snapF.type = 'bandpass';
    snapF.frequency.value = 2100;
    snapF.Q.value = 1.4;
    const snapG = this.ctx.createGain();
    snapG.gain.setValueAtTime(0.82, t);
    snapG.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    snap.connect(snapF);
    snapF.connect(snapG);
    snapG.connect(deathFilter);
    snap.start(t, 0.1, 0.16);

    // 2. Серия сухих резких хрустов
    for (let i = 0; i < 5; i++) {
      const ct = t + 0.04 + i * 0.052 + Math.random() * 0.02;
      const cSrc = this.ctx.createBufferSource();
      cSrc.buffer = this.noiseBuf;
      const cf = this.ctx.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.value = 1950 + Math.random() * 2400;
      cf.Q.value = 4.0;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.001, ct);
      cg.gain.linearRampToValueAtTime(0.45 - i * 0.05, ct + 0.003);
      cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.04 + Math.random() * 0.025);
      cSrc.connect(cf);
      cf.connect(cg);
      cg.connect(deathFilter);
      cSrc.start(ct, Math.random() * 2.5, 0.08);
    }

    // 3. Громкий пробирающий гортанный рык в упор
    const softDrive = this.ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) {
      const x = (i * 2) / 512 - 1;
      curve[i] = Math.tanh(x * 2.4);
    }
    softDrive.curve = curve;

    const breathSrc = this.ctx.createBufferSource();
    breathSrc.buffer = this.pinkBuf;
    const breathMix = this.ctx.createGain();
    breathMix.gain.value = 1.15;
    breathMix.connect(softDrive);
    softDrive.connect(deathFilter);
    softDrive.connect(this.reverbSend);

    const formants = [
      { f0: 540, f1: 185, q: 3.1, amp: 0.78 },
      { f0: 1240, f1: 390, q: 3.8, amp: 0.68 },
      { f0: 2550, f1: 920, q: 4.5, amp: 0.45 },
    ];
    for (const fm of formants) {
      const bf = this.ctx.createBiquadFilter();
      bf.type = 'bandpass';
      bf.frequency.setValueAtTime(fm.f0, t + 0.015);
      bf.frequency.exponentialRampToValueAtTime(fm.f1, t + 1.45);
      bf.Q.value = fm.q;
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.001, t + 0.015);
      bg.gain.linearRampToValueAtTime(fm.amp, t + 0.06);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
      breathSrc.connect(bf);
      bf.connect(bg);
      bg.connect(breathMix);
    }
    breathSrc.start(t + 0.015, Math.random() * 1.5, 1.65);

    // 4. Острый кинематографический струнно-диссонантный стингер (тритон + малая секунда)
    const stings = [
      { f0: 73.4, f1: 65.4, type: 'sawtooth', amp: 0.22, lp: 460 },
      { f0: 103.8, f1: 98.0, type: 'triangle', amp: 0.34, lp: 900 },
      { f0: 466.2, f1: 440.0, type: 'sawtooth', amp: 0.14, lp: 1800 },
      { f0: 493.9, f1: 466.2, type: 'sawtooth', amp: 0.14, lp: 1950 },
    ];
    for (const st of stings) {
      const osc = this.ctx.createOscillator();
      osc.type = st.type;
      osc.frequency.setValueAtTime(st.f0, t);
      osc.frequency.exponentialRampToValueAtTime(st.f1, t + 1.8);
      const lf = this.ctx.createBiquadFilter();
      lf.type = 'lowpass';
      lf.frequency.value = st.lp;
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.001, t);
      og.gain.linearRampToValueAtTime(st.amp, t + 0.025);
      og.gain.exponentialRampToValueAtTime(0.001, t + 2.05);
      osc.connect(lf);
      lf.connect(og);
      og.connect(deathFilter);
      og.connect(this.reverbSend);
      osc.start(t);
      osc.stop(t + 2.1);
    }

    // 5. Плотный удар тела о бетонный пол на 0.72 с
    const fallT = t + 0.72;
    const fallSrc = this.ctx.createBufferSource();
    fallSrc.buffer = this.brownBuf;
    const ff = this.ctx.createBiquadFilter();
    ff.type = 'lowpass';
    ff.frequency.value = 210;
    const fg = this.ctx.createGain();
    fg.gain.setValueAtTime(0.001, fallT);
    fg.gain.linearRampToValueAtTime(1.15, fallT + 0.012);
    fg.gain.exponentialRampToValueAtTime(0.001, fallT + 0.45);
    fallSrc.connect(ff);
    ff.connect(fg);
    fg.connect(this.dryBus);
    fg.connect(this.reverbSend);
    fallSrc.start(fallT, 0.7, 0.5);

    // 6. Последний удар сердца и чистый звон
    setTimeout(() => this.playHeartbeat(0.9), 1180);
    const ring = this.ctx.createOscillator();
    ring.type = 'sine';
    ring.frequency.value = 2850;
    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.001, t + 1.05);
    rg.gain.linearRampToValueAtTime(0.04, t + 1.5);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 4.1);
    ring.connect(rg);
    rg.connect(this.dryBus);
    ring.start(t + 1.05);
    ring.stop(t + 4.15);
  }

  playPaper() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const start = t + i * 0.055;
      const src = this.ctx.createBufferSource();
      src.buffer = this.pinkBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1800 + i * 700 + Math.random() * 450;
      f.Q.value = 1.8;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.18 - i * 0.03, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
      src.connect(f);
      f.connect(g);
      g.connect(this.dryBus);
      src.start(start, Math.random() * 3, 0.13);
    }
  }

  playValveTurn() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;

    // Тяжёлый металлический скрип штурвала (две короткие фазы)
    for (let i = 0; i < 2; i++) {
      const st = t + i * 0.34;
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165 + i * 28, st);
      osc.frequency.linearRampToValueAtTime(220 + i * 32, st + 0.18);
      osc.frequency.linearRampToValueAtTime(135, st + 0.28);
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 540;
      filt.Q.value = 9;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.24, st + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
      osc.connect(filt);
      filt.connect(g);
      g.connect(this.dryBus);
      g.connect(this.reverbSend);
      osc.start(st);
      osc.stop(st + 0.32);
    }

    // Длинный громкий сброс пара под давлением (слышно на весь блок)
    const steam = this.ctx.createBufferSource();
    steam.buffer = this.noiseBuf;
    const sf = this.ctx.createBiquadFilter();
    sf.type = 'bandpass';
    sf.frequency.setValueAtTime(2600, t + 0.45);
    sf.frequency.exponentialRampToValueAtTime(980, t + 2.6);
    sf.Q.value = 1.1;
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.001, t + 0.45);
    sg.gain.linearRampToValueAtTime(0.42, t + 0.62);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 2.75);
    steam.connect(sf);
    sf.connect(sg);
    sg.connect(this.dryBus);
    sg.connect(this.reverbSend);
    steam.start(t + 0.45, 0, 2.8);
  }

  playElevatorRide() {
    if (!this.initialized || !this.brownBuf) return;
    const t = this.ctx.currentTime;

    // Гул подъёма кабины и скрежет тросов
    const rumble = this.ctx.createBufferSource();
    rumble.buffer = this.brownBuf;
    const rf = this.ctx.createBiquadFilter();
    rf.type = 'lowpass';
    rf.frequency.setValueAtTime(120, t);
    rf.frequency.linearRampToValueAtTime(210, t + 1.8);
    rf.frequency.linearRampToValueAtTime(95, t + 3.2);
    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(0.65, t + 0.35);
    rg.gain.setValueAtTime(0.55, t + 2.6);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 3.35);
    rumble.connect(rf);
    rf.connect(rg);
    rg.connect(this.dryBus);
    rumble.start(t, 0.2, 3.4);

    // Внезапный тяжёлый удар по крыше кабины сверху (сюжетный намёк, что монстр не отстал!)
    const bangT = t + 1.55;
    const bang = this.ctx.createBufferSource();
    bang.buffer = this.brownBuf;
    const bf = this.ctx.createBiquadFilter();
    bf.type = 'bandpass';
    bf.frequency.value = 115;
    bf.Q.value = 1.4;
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.001, bangT);
    bg.gain.linearRampToValueAtTime(1.1, bangT + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.001, bangT + 0.55);
    bang.connect(bf);
    bf.connect(bg);
    bg.connect(this.dryBus);
    bg.connect(this.reverbSend);
    bang.start(bangT, 1.1, 0.6);

    const metal = this.ctx.createOscillator();
    metal.type = 'triangle';
    metal.frequency.setValueAtTime(210, bangT);
    metal.frequency.exponentialRampToValueAtTime(84, bangT + 0.48);
    const mg = this.ctx.createGain();
    mg.gain.setValueAtTime(0.28, bangT);
    mg.gain.exponentialRampToValueAtTime(0.001, bangT + 0.55);
    metal.connect(mg);
    mg.connect(this.reverbSend);
    metal.start(bangT);
    metal.stop(bangT + 0.58);
  }

  playWindExit() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const wind = this.ctx.createBufferSource();
    wind.buffer = this.pinkBuf;
    const wf = this.ctx.createBiquadFilter();
    wf.type = 'bandpass';
    wf.frequency.setValueAtTime(360, t);
    wf.frequency.linearRampToValueAtTime(720, t + 1.4);
    wf.frequency.linearRampToValueAtTime(280, t + 3.4);
    wf.Q.value = 1.6;
    const wg = this.ctx.createGain();
    wg.gain.setValueAtTime(0.001, t);
    wg.gain.linearRampToValueAtTime(0.32, t + 0.9);
    wg.gain.exponentialRampToValueAtTime(0.001, t + 3.6);
    wind.connect(wf);
    wf.connect(wg);
    wg.connect(this.dryBus);
    wind.start(t, 0, 3.7);
  }

  // Промышленный зуммер акустического датчика (мягкое реле + два тона без резкого 8-битного квадрата)
  playSensorBeep(pos) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const panner = this._connectOccludedPanner(pos, 2.8, 26, 1.0, 0.48);

    for (let i = 0; i < 2; i++) {
      const st = t + i * 0.145;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(i === 0 ? 1040 : 880, st);
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 2200;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.24, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.098);
      osc.connect(filt);
      filt.connect(g);
      g.connect(panner);
      osc.start(st);
      osc.stop(st + 0.11);
    }
  }

  // Реалистичный звук приседания/вставания: шорох ткани брюк + тихий скрип подошвы + вес тела
  playCrouch(down) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;

    // 1. Тяжёлый шорох плотной ткани
    const cloth = this.ctx.createBufferSource();
    cloth.buffer = this.pinkBuf;
    const cf = this.ctx.createBiquadFilter();
    cf.type = 'bandpass';
    cf.frequency.setValueAtTime(down ? 980 : 1240, t);
    cf.frequency.linearRampToValueAtTime(down ? 620 : 1580, t + 0.24);
    cf.Q.value = 1.4;
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.001, t);
    cg.gain.linearRampToValueAtTime(down ? 0.14 : 0.16, t + 0.055);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    cloth.connect(cf);
    cf.connect(cg);
    cg.connect(this.dryBus);
    cloth.start(t, Math.random() * 2.5, 0.3);

    // 2. Короткий скрип/перенос веса на подошву (розовый шум вместо песочного белого)
    const sole = this.ctx.createBufferSource();
    sole.buffer = this.pinkBuf;
    const sf = this.ctx.createBiquadFilter();
    sf.type = 'bandpass';
    sf.frequency.value = down ? 380 + Math.random() * 110 : 510 + Math.random() * 130;
    sf.Q.value = 2.1;
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.001, t + 0.08);
    sg.gain.linearRampToValueAtTime(0.075, t + 0.11);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    sole.connect(sf);
    sf.connect(sg);
    sg.connect(this.dryBus);
    sole.start(t + 0.08, Math.random() * 3, 0.14);

    // 3. Едва слышный короткий выдох/напряжение при вставании
    const br = this.ctx.createBufferSource();
    br.buffer = this.pinkBuf;
    const bf = this.ctx.createBiquadFilter();
    bf.type = 'bandpass';
    bf.frequency.value = down ? 390 : 510;
    bf.Q.value = 2.1;
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.001, t + 0.03);
    bg.gain.linearRampToValueAtTime(down ? 0.045 : 0.058, t + 0.11);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.29);
    br.connect(bf);
    bf.connect(bg);
    bg.connect(this.dryBus);
    br.start(t + 0.03, Math.random() * 2.5, 0.28);
  }

  // Мягкий глухой взмах рукой при броске камня (без высокочастотного шипения)
  playThrow() {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.brownBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(220, t);
    f.frequency.exponentialRampToValueAtTime(640, t + 0.08);
    f.frequency.exponentialRampToValueAtTime(190, t + 0.18);
    f.Q.value = 1.05;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    src.connect(f);
    f.connect(g);
    g.connect(this.dryBus);
    src.start(t, Math.random() * 2, 0.22);
  }

  // 3D-звук физического удара, зависящий от материала и реальной скорости столкновения
  playPhysicsImpact(material, impactVel, pos) {
    if (!this.initialized || !this.brownBuf) return;
    const norm = Math.max(0, Math.min(1, (impactVel - 0.25) / 5.0));
    if (norm < 0.02) return;

    const t = this.ctx.currentTime;
    const panner = this._connectOccludedPanner(pos, 3.8, 28, 0.85, 0.44);

    const vol = (0.42 + norm * 0.92) * (0.9 + Math.random() * 0.2);

    if (material === 'metal') {
      // Пустая металлическая бочка: два негармонических резонанса + щелчок
      const freqs = [175 + Math.random() * 45, 298 + Math.random() * 65, 512 + Math.random() * 90];
      freqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f * (1 + norm * 0.08), t);
        osc.frequency.exponentialRampToValueAtTime(f * 0.92, t + 0.28 + norm * 0.25);
        const og = this.ctx.createGain();
        og.gain.setValueAtTime(vol * (0.38 / (i + 1)), t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.26 + norm * 0.28);
        osc.connect(og);
        og.connect(panner);
        osc.start(t);
        osc.stop(t + 0.6);
      });
    } else if (material === 'wood') {
      // Полый деревянный ящик: плотный корпус + сухой треск
      const thud = this.ctx.createBufferSource();
      thud.buffer = this.brownBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 145 + norm * 95 + Math.random() * 40;
      f.Q.value = 2.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol * 1.1, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14 + norm * 0.12);
      thud.connect(f);
      f.connect(g);
      g.connect(panner);
      thud.start(t, Math.random() * 2.5, 0.3);

      const knock = this.ctx.createBufferSource();
      knock.buffer = this.noiseBuf;
      const kf = this.ctx.createBiquadFilter();
      kf.type = 'bandpass';
      kf.frequency.value = 780 + Math.random() * 420;
      kf.Q.value = 3.2;
      const kg = this.ctx.createGain();
      kg.gain.setValueAtTime(vol * 0.42, t);
      kg.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      knock.connect(kf);
      kf.connect(kg);
      kg.connect(panner);
      knock.start(t, Math.random() * 3, 0.08);
    } else {
      // Камень/бетон: модальный резонанс породы + глухой удар о плиту (без песочного белого шума!)
      const triggerStoneHit = (startT, gainScale, pitchMul) => {
        // 1. Плотный короткий удар о бетонную плиту
        const thud = this.ctx.createBufferSource();
        thud.buffer = this.brownBuf;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = (380 + norm * 240) * pitchMul;
        const tg = this.ctx.createGain();
        tg.gain.setValueAtTime(0.001, startT);
        tg.gain.linearRampToValueAtTime(vol * 1.45 * gainScale, startT + 0.003);
        tg.gain.exponentialRampToValueAtTime(0.001, startT + 0.055 + norm * 0.03);
        thud.connect(lp);
        lp.connect(tg);
        tg.connect(panner);
        thud.start(startT, Math.random() * 2.4, 0.1);

        // 2. Короткие затухающие резонансные тона настоящего твёрдого камня (вместо шипения!)
        const modes = [
          { f: (310 + Math.random() * 90) * pitchMul, dur: 0.032, a: 0.42 },
          { f: (720 + Math.random() * 220) * pitchMul, dur: 0.024, a: 0.36 },
          { f: (1280 + Math.random() * 380) * pitchMul, dur: 0.017, a: 0.22 },
        ];
        for (const m of modes) {
          const osc = this.ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(m.f, startT);
          osc.frequency.exponentialRampToValueAtTime(m.f * 0.93, startT + m.dur);
          const mg = this.ctx.createGain();
          mg.gain.setValueAtTime(0.001, startT);
          mg.gain.linearRampToValueAtTime(vol * m.a * gainScale, startT + 0.0015);
          mg.gain.exponentialRampToValueAtTime(0.001, startT + m.dur);
          osc.connect(mg);
          mg.connect(panner);
          osc.start(startT);
          osc.stop(startT + m.dur + 0.008);
        }
      };

      triggerStoneHit(t, 1.0, 0.94 + Math.random() * 0.14);
      // Реалистичный вторичный микро-отскок при сильном ударе
      if (impactVel > 1.8) {
        triggerStoneHit(t + 0.065 + Math.random() * 0.045, 0.42, 1.08 + Math.random() * 0.12);
      }
    }
  }

  // Звук скольжения/волочения/качения предмета по бетонному полу (низко-средний гул, без «песка»)
  playPhysicsScrape(material, speed, pos) {
    if (!this.initialized) return;
    const norm = Math.max(0, Math.min(1, (speed - 0.18) / 3.2));
    if (norm < 0.05) return;

    const t = this.ctx.currentTime;
    const panner = this._connectOccludedPanner(pos, 3.4, 24, 0.9, 0.25);

    const src = this.ctx.createBufferSource();
    src.buffer = material === 'metal' ? this.pinkBuf : this.brownBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = material === 'metal'
      ? (320 + norm * 280 + Math.random() * 90)
      : (190 + norm * 180 + Math.random() * 60);
    f.Q.value = material === 'metal' ? 3.2 : 1.6;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(norm * (material === 'metal' ? 0.36 : 0.44), t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

    src.connect(f);
    f.connect(g);
    g.connect(panner);
    src.start(t, Math.random() * 2.8, 0.17);
  }

  _triggerAmbientEvent(playerPos) {
    if (!this.initialized || !playerPos) return;
    const t = this.ctx.currentTime;
    const angle = Math.random() * Math.PI * 2;
    const dist = 5 + Math.random() * 11;
    const x = playerPos.x + Math.cos(angle) * dist;
    const z = playerPos.z + Math.sin(angle) * dist;
    const panner = this._makePanner(x, 0.4 + Math.random() * 2.4, z, 1.5, 24, 1.4);
    panner.connect(this.dryBus);
    panner.connect(this.reverbSend);

    const roll = Math.random();
    if (roll < 0.48) {
      // Капля воды с реалистичным восходящим питчем
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      const base = 780 + Math.random() * 900;
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.065);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g);
      g.connect(panner);
      osc.start(t);
      osc.stop(t + 0.15);
    } else if (roll < 0.78) {
      // Далёкий удар металлической трубы
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      const base = 185 + Math.random() * 110;
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 0.76, t + 0.65);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      osc.connect(g);
      g.connect(panner);
      osc.start(t);
      osc.stop(t + 0.9);
    } else {
      // Протяжный скрип двери/балки вдалеке
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      const f = 140 + Math.random() * 120;
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.linearRampToValueAtTime(f * 1.38, t + 0.45);
      osc.frequency.linearRampToValueAtTime(f * 0.92, t + 1.05);
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = f * 3.1;
      filt.Q.value = 10;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
      osc.connect(filt);
      filt.connect(g);
      g.connect(panner);
      osc.start(t);
      osc.stop(t + 1.15);
    }
  }
}

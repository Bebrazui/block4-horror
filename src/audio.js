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
  const preDelay = Math.floor(0.014 * sr);
  const earlyTaps = [
    [0.014, 0.44], [0.021, 0.36], [0.029, 0.32], [0.036, 0.28],
    [0.044, 0.25], [0.053, 0.22], [0.064, 0.19], [0.078, 0.16],
    [0.091, 0.14], [0.107, 0.11], [0.124, 0.09],
  ];
  for (let ch = 0; ch < 2; ch++) {
    const channel = impulse.getChannelData(ch);
    let lpLow = 0;
    let lpMid = 0;
    let hpState = 0;
    for (let i = preDelay; i < length; i++) {
      const t = (i - preDelay) / (length - preDelay);
      const fadeIn = Math.min(1, (i - preDelay) / (sr * 0.018));
      const w = Math.random() * 2 - 1;
      const envLow = Math.pow(1 - t, decay * 0.82);
      const envHigh = Math.pow(1 - t, decay * 1.95);
      lpLow = lpLow * 0.84 + w * 0.16;
      lpMid = lpMid * 0.42 + w * 0.58;
      const hi = w - lpMid;
      const sample = (lpLow * envLow * 0.62 + (lpMid - lpLow) * envLow * 0.42 + hi * envHigh * 0.24) * fadeIn;
      hpState = hpState * 0.985 + sample * 0.015;
      channel[i] = (sample - hpState) * 0.72;
    }
    const chOffset = ch === 0 ? 0 : 0.0031;
    for (let ti = 0; ti < earlyTaps.length; ti++) {
      const [sec, amp] = earlyTaps[ti];
      const baseIdx = Math.floor((sec + chOffset + (ch ? 0.001 : -0.001) * (ti % 3)) * sr);
      const burstLen = Math.floor(0.0035 * sr);
      for (let j = 0; j < burstLen && baseIdx + j < length; j++) {
        const win = Math.sin((j / burstLen) * Math.PI);
        channel[baseIdx + j] += (Math.random() * 2 - 1) * amp * win * 0.22;
      }
    }
    const tailCut = Math.floor(sr * 0.15);
    for (let i = 0; i < tailCut && i < length; i++) {
      channel[length - 1 - i] *= i / tailCut;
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
    this.externalStress = 0;
    this.rollGain = null;
    this.rollPanner = null;
    this.rollRumbleF = null;
    this.rollShellF = null;
    this.rollGritF = null;
    this.rollLfo = null;
    this.rollOccF = null;
    this.rollLastOccMs = 0;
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
    compressor.threshold.value = -16;
    compressor.knee.value = 16;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.006;
    compressor.release.value = 0.19;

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
    // Чистка хвоста реверберации: режем мутный суб-низ (< 150 Гц) и песочный верх (> 4.6 кГц)
    const revHP = this.ctx.createBiquadFilter();
    revHP.type = 'highpass';
    revHP.frequency.value = 150;
    const revLP = this.ctx.createBiquadFilter();
    revLP.type = 'lowpass';
    revLP.frequency.value = 4600;
    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.46;
    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 1;
    this.reverbSend.connect(revHP);
    revHP.connect(convolver);
    convolver.connect(revLP);
    revLP.connect(wetGain);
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

    // 4. Непрерывный звук переката стальной бочки по бетону (без дискретного «бам-бам-бам»)
    this.rollPanner = this._makePanner(0, 0.4, 0, 3.2, 26, 1.0);
    this.rollPanner.panningModel = 'equalpower';
    this.rollOccF = this.ctx.createBiquadFilter();
    this.rollOccF.type = 'lowpass';
    this.rollOccF.frequency.value = 3200;
    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0;

    const rBrown = this.ctx.createBufferSource();
    rBrown.buffer = this.brownBuf;
    rBrown.loop = true;
    this.rollRumbleF = this.ctx.createBiquadFilter();
    this.rollRumbleF.type = 'lowpass';
    this.rollRumbleF.frequency.value = 135;
    const rBrownG = this.ctx.createGain();
    rBrownG.gain.value = 0.78;
    rBrown.connect(this.rollRumbleF);
    this.rollRumbleF.connect(rBrownG);
    rBrownG.connect(this.rollGain);

    const rPink = this.ctx.createBufferSource();
    rPink.buffer = this.pinkBuf;
    rPink.loop = true;
    this.rollShellF = this.ctx.createBiquadFilter();
    this.rollShellF.type = 'bandpass';
    this.rollShellF.frequency.value = 168;
    this.rollShellF.Q.value = 4.6;
    const rShellG = this.ctx.createGain();
    rShellG.gain.value = 0.48;
    this.rollGritF = this.ctx.createBiquadFilter();
    this.rollGritF.type = 'bandpass';
    this.rollGritF.frequency.value = 760;
    this.rollGritF.Q.value = 1.5;
    const rGritG = this.ctx.createGain();
    rGritG.gain.value = 0.14;
    rPink.connect(this.rollShellF);
    rPink.connect(this.rollGritF);
    this.rollShellF.connect(rShellG);
    this.rollGritF.connect(rGritG);
    rShellG.connect(this.rollGain);
    rGritG.connect(this.rollGain);

    // Мягкая модуляция резонанса корпуса от вращения шва бочки
    this.rollLfo = this.ctx.createOscillator();
    this.rollLfo.frequency.value = 1.2;
    const rollLfoG = this.ctx.createGain();
    rollLfoG.gain.value = 26;
    this.rollLfo.connect(rollLfoG);
    rollLfoG.connect(this.rollShellF.frequency);

    this.rollGain.connect(this.rollPanner);
    this.rollPanner.connect(this.rollOccF);
    const rollDry = this.ctx.createGain();
    rollDry.gain.value = 0.92;
    const rollRev = this.ctx.createGain();
    rollRev.gain.value = 0.34;
    this.rollOccF.connect(rollDry);
    this.rollOccF.connect(rollRev);
    rollDry.connect(this.dryBus);
    rollRev.connect(this.reverbSend);

    rBrown.start(t);
    rPink.start(t);
    this.rollLfo.start(t);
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
    if (!this.initialized || !this.ctx) return;
    if (state.paused || state.ended) {
      if (this.rollGain) this.rollGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      return;
    }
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

    // Единое сердцебиение при страхе/выносливости/перегрузке щитка (без дублирующего второго таймера!)
    let heartBeat = 0;
    const stress = Math.max(danger, (0.35 - state.stamina) * 1.6, this.externalStress);
    this.externalStress = Math.max(0, this.externalStress - dt * 1.2);
    if (stress > 0.16) {
      const intensity = Math.min(1, stress);
      const bpm = 64 + intensity * 92;
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = 60 / bpm;
        this.playHeartbeat(intensity);
        heartBeat = intensity;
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

    // 4. Детализированный шаг по мелкой луже (4 физических слоя: удар, микро-пузырьки, брызги плёнки, отрыв подошвы)
    if (inPuddle) {
      // 4а. Плотный глухой шлепок подошвы о тонкий слой воды на бетоне
      const slapLow = this.ctx.createBufferSource();
      slapLow.buffer = this.brownBuf;
      const fl = this.ctx.createBiquadFilter();
      fl.type = 'lowpass';
      fl.frequency.value = (sprinting ? 480 : 340) * pitch;
      const gl = this.ctx.createGain();
      gl.gain.setValueAtTime(0.001, t + 0.004);
      gl.gain.linearRampToValueAtTime(vol * 0.92, t + 0.011);
      gl.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      slapLow.connect(fl);
      fl.connect(gl);
      gl.connect(stepOut);
      slapLow.start(t + 0.004, Math.random() * 2.5, 0.11);

      // 4б. Двойное расхождение водяной плёнки в стороны (асимметричные фильтры)
      const spraySpecs = [
        { d: 0.008, f0: 900, f1: 1850, dur: 0.15, q: 1.0, a: 0.46 },
        { d: 0.038 + Math.random() * 0.02, f0: 2100, f1: 980, dur: 0.19, q: 1.45, a: 0.30 },
      ];
      for (const sp of spraySpecs) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.pinkBuf;
        const sf = this.ctx.createBiquadFilter();
        sf.type = 'bandpass';
        sf.frequency.setValueAtTime(sp.f0 * (0.88 + Math.random() * 0.24), t + sp.d);
        sf.frequency.exponentialRampToValueAtTime(sp.f1 * (0.88 + Math.random() * 0.24), t + sp.d + sp.dur);
        sf.Q.value = sp.q;
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.001, t + sp.d);
        sg.gain.linearRampToValueAtTime(vol * sp.a, t + sp.d + 0.018);
        sg.gain.exponentialRampToValueAtTime(0.001, t + sp.d + sp.dur);
        src.connect(sf);
        sf.connect(sg);
        sg.connect(stepOut);
        src.start(t + sp.d, Math.random() * 3.0, sp.dur + 0.04);
      }

      // 4в. Кластер мелких капель и пузырьков (6–8 коротких неровных микро-щелчков)
      const dropCount = sprinting ? 8 : 6;
      for (let i = 0; i < dropCount; i++) {
        const dt = t + 0.022 + Math.random() * 0.165;
        const dd = 0.009 + Math.random() * 0.014;
        const df = 520 + Math.random() * 1650;
        const drop = this.ctx.createOscillator();
        drop.type = 'sine';
        drop.frequency.setValueAtTime(df, dt);
        drop.frequency.exponentialRampToValueAtTime(df * (1.28 + Math.random() * 0.36), dt + dd);
        const dg = this.ctx.createGain();
        const da = vol * (0.045 + Math.random() * 0.085);
        dg.gain.setValueAtTime(0.001, dt);
        dg.gain.linearRampToValueAtTime(da, dt + 0.002);
        dg.gain.exponentialRampToValueAtTime(0.001, dt + dd);
        drop.connect(dg);
        dg.connect(stepOut);
        drop.start(dt);
        drop.stop(dt + dd + 0.005);
      }

      // 4г. Тихий влажный отрыв мокрой резины подошвы на выходе шага
      const peelT = t + (sprinting ? 0.075 : 0.115) + Math.random() * 0.03;
      const peel = this.ctx.createBufferSource();
      peel.buffer = this.pinkBuf;
      const pf = this.ctx.createBiquadFilter();
      pf.type = 'bandpass';
      pf.frequency.setValueAtTime(480 + Math.random() * 120, peelT);
      pf.frequency.exponentialRampToValueAtTime(1180 + Math.random() * 240, peelT + 0.085);
      pf.Q.value = 1.9;
      const pg = this.ctx.createGain();
      pg.gain.setValueAtTime(0.001, peelT);
      pg.gain.linearRampToValueAtTime(vol * 0.24, peelT + 0.016);
      pg.gain.exponentialRampToValueAtTime(0.001, peelT + 0.095);
      peel.connect(pf);
      pf.connect(pg);
      pg.connect(stepOut);
      peel.start(peelT, Math.random() * 3.0, 0.12);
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

  // Редкое отложенное эхо собственных шагов игрока в фазе тишины (позиционный звук с окклюзией)
  playEchoFootstep(worldPos) {
    if (!this.initialized || !this.brownBuf) return;
    const t = this.ctx.currentTime;
    const out = this._connectOccludedPanner(worldPos, 1.4, 20);
    for (let s = 0; s < 2; s++) {
      const st = t + s * (0.48 + Math.random() * 0.14);
      const src = this.ctx.createBufferSource();
      src.buffer = this.brownBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 180 + Math.random() * 140;
      bp.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(s === 0 ? 0.52 : 0.34, st + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      src.connect(bp);
      bp.connect(g);
      g.connect(out);
      src.start(st, Math.random() * 1.5, 0.25);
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

  // Металлический лязг и скрип петель при открывании/закрывании стального шкафа
  playLockerDoor(opening = true, worldPos = null) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const out = worldPos ? this._connectOccludedPanner(worldPos, 1.5, 16) : this.dryBus;

    // 1. Щелчок защёлки / лязг тонкого металла
    const clank = this.ctx.createBufferSource();
    clank.buffer = this.noiseBuf;
    const cbp = this.ctx.createBiquadFilter();
    cbp.type = 'bandpass';
    cbp.frequency.setValueAtTime(opening ? 1320 : 880, t);
    cbp.frequency.exponentialRampToValueAtTime(opening ? 480 : 320, t + 0.09);
    cbp.Q.value = 3.2;
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(opening ? 0.34 : 0.42, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    clank.connect(cbp);
    cbp.connect(cg);
    cg.connect(out);
    clank.start(t, Math.random() * 0.6, 0.14);

    // 2. Короткий скрип несмазанной петли (при открытии)
    if (opening) {
      const sOsc = this.ctx.createOscillator();
      sOsc.type = 'sawtooth';
      sOsc.frequency.setValueAtTime(510 + Math.random() * 90, t + 0.05);
      sOsc.frequency.exponentialRampToValueAtTime(640 + Math.random() * 110, t + 0.24);
      sOsc.frequency.exponentialRampToValueAtTime(440, t + 0.38);
      const sbp = this.ctx.createBiquadFilter();
      sbp.type = 'bandpass';
      sbp.frequency.setValueAtTime(980, t + 0.05);
      sbp.Q.value = 9.0;
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.0005, t + 0.05);
      sg.gain.linearRampToValueAtTime(0.085, t + 0.14);
      sg.gain.exponentialRampToValueAtTime(0.0005, t + 0.40);
      sOsc.connect(sbp);
      sbp.connect(sg);
      sg.connect(out);
      sOsc.start(t + 0.05);
      sOsc.stop(t + 0.42);
    } else {
      // Глухой удар створки о корпус
      const thud = this.ctx.createOscillator();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(125, t + 0.02);
      thud.frequency.exponentialRampToValueAtTime(46, t + 0.16);
      const tg = this.ctx.createGain();
      tg.gain.setValueAtTime(0.32, t + 0.02);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      thud.connect(tg);
      tg.connect(out);
      thud.start(t + 0.02);
      thud.stop(t + 0.2);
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

  // Тактильный фоли-звук подбора предмета (без игрового синус-писка!)
  playPickup(type = 'fuse') {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;

    // 1. Мягкий шорох ладони/кармана
    const grab = this.ctx.createBufferSource();
    grab.buffer = this.pinkBuf;
    const gf = this.ctx.createBiquadFilter();
    gf.type = 'bandpass';
    gf.frequency.setValueAtTime(type === 'stone' ? 760 : 980, t);
    gf.frequency.exponentialRampToValueAtTime(type === 'stone' ? 420 : 560, t + 0.11);
    gf.Q.value = 1.4;
    const gg = this.ctx.createGain();
    gg.gain.setValueAtTime(0.001, t);
    gg.gain.linearRampToValueAtTime(0.24, t + 0.016);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    grab.connect(gf);
    gf.connect(gg);
    gg.connect(this.dryBus);
    grab.start(t, Math.random() * 2.5, 0.15);

    // 2. Глухой вес предмета в руке
    const thump = this.ctx.createBufferSource();
    thump.buffer = this.brownBuf;
    const tf = this.ctx.createBiquadFilter();
    tf.type = 'lowpass';
    tf.frequency.value = type === 'battery' ? 190 : (type === 'stone' ? 280 : 230);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.001, t + 0.018);
    tg.gain.linearRampToValueAtTime(type === 'battery' ? 0.42 : 0.34, t + 0.024);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.10);
    thump.connect(tf);
    tf.connect(tg);
    tg.connect(this.dryBus);
    thump.start(t + 0.018, Math.random() * 2.0, 0.12);

    // 3. Характерная фактура материала (керамика/латунь, сталь, камень)
    const ticks = type === 'fuse'
      ? [{ d: 0.028, f: 2150, dur: 0.024, a: 0.14 }, { d: 0.062, f: 3180, dur: 0.018, a: 0.10 }]
      : type === 'stone'
        ? [{ d: 0.022, f: 420, dur: 0.026, a: 0.18 }, { d: 0.024, f: 960, dur: 0.016, a: 0.12 }]
        : [{ d: 0.032, f: 1480, dur: 0.02, a: 0.13 }];

    for (const tk of ticks) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(tk.f + (Math.random() - 0.5) * 140, t + tk.d);
      osc.frequency.exponentialRampToValueAtTime(tk.f * 0.9, t + tk.d + tk.dur);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.001, t + tk.d);
      og.gain.linearRampToValueAtTime(tk.a, t + tk.d + 0.002);
      og.gain.exponentialRampToValueAtTime(0.001, t + tk.d + tk.dur);
      osc.connect(og);
      og.connect(this.dryBus);
      og.connect(this.reverbSend);
      osc.start(t + tk.d);
      osc.stop(t + tk.d + tk.dur + 0.008);
    }
  }

  playInstallFuse(count) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;

    // 1. Тяжёлый демпфированный щелчок пружинного рубильника (вместо голой пилы!)
    const thud = this.ctx.createBufferSource();
    thud.buffer = this.brownBuf;
    const tlp = this.ctx.createBiquadFilter();
    tlp.type = 'lowpass';
    tlp.frequency.setValueAtTime(520, t);
    tlp.frequency.exponentialRampToValueAtTime(140, t + 0.14);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.001, t);
    tg.gain.linearRampToValueAtTime(0.72, t + 0.004);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    thud.connect(tlp);
    tlp.connect(tg);
    tg.connect(this.dryBus);
    tg.connect(this.reverbSend);
    thud.start(t, Math.random() * 2.0, 0.18);

    // 2. Металлический упор защёлки
    const latch = this.ctx.createBufferSource();
    latch.buffer = this.noiseBuf;
    const lbp = this.ctx.createBiquadFilter();
    lbp.type = 'bandpass';
    lbp.frequency.value = 1950 + Math.random() * 350;
    lbp.Q.value = 3.6;
    const lg = this.ctx.createGain();
    lg.gain.setValueAtTime(0.001, t + 0.008);
    lg.gain.linearRampToValueAtTime(0.28, t + 0.011);
    lg.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    latch.connect(lbp);
    lbp.connect(lg);
    lg.connect(this.dryBus);
    lg.connect(this.reverbSend);
    latch.start(t + 0.008, Math.random() * 2.5, 0.07);

    // 3. Короткая серия микро-искр контакта
    for (let k = 0; k < 3; k++) {
      const st = t + 0.045 + k * (0.022 + Math.random() * 0.026);
      const arc = this.ctx.createBufferSource();
      arc.buffer = this.pinkBuf;
      const af = this.ctx.createBiquadFilter();
      af.type = 'bandpass';
      af.frequency.value = 3200 + Math.random() * 1800;
      af.Q.value = 2.4;
      const ag = this.ctx.createGain();
      ag.gain.setValueAtTime(0.001, st);
      ag.gain.linearRampToValueAtTime(0.22 * (1 - k * 0.24), st + 0.002);
      ag.gain.exponentialRampToValueAtTime(0.001, st + 0.036 + Math.random() * 0.03);
      arc.connect(af);
      af.connect(ag);
      ag.connect(this.dryBus);
      ag.connect(this.reverbSend);
      arc.start(st, Math.random() * 3.0, 0.08);
    }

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

    // Демпфированный советский латунный звонок прибытия (3 негармонических обертона вместо голого синуса)
    const bellParts = [
      [493.8, 0.12, 1.55],
      [992.4, 0.048, 0.68],
      [1542.0, 0.022, 0.28],
    ];
    for (const [freq, amp, dur] of bellParts) {
      const bell = this.ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq, t + 0.05);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.001, t + 0.05);
      bg.gain.linearRampToValueAtTime(amp, t + 0.054);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.05 + dur);
      bell.connect(bg);
      bg.connect(this.reverbSend);
      bell.start(t + 0.05);
      bell.stop(t + 0.08 + dur);
    }
  }

  playHeartbeat(intensity) {
    if (!this.initialized || !this.brownBuf) return;
    const t = this.ctx.currentTime;
    // Приглушённый внутренний пульс на фильтрованном буром шуме (без чистого синусного «тун-тун»)
    const beats = [
      { offset: 0, cutoff: 88, amp: 0.42 * intensity, dur: 0.13 },
      { offset: 0.21, cutoff: 72, amp: 0.26 * intensity, dur: 0.11 },
    ];
    for (const b of beats) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.brownBuf;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = b.cutoff;
      lp.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t + b.offset);
      g.gain.linearRampToValueAtTime(b.amp, t + b.offset + 0.024);
      g.gain.exponentialRampToValueAtTime(0.001, t + b.offset + b.dur);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.dryBus);
      src.start(t + b.offset, Math.random() * 2.5, b.dur + 0.03);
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

  // Промышленный акустический датчик: щелчок реле + короткий приглушённый зуммер (без мелодичного «тун-тун»)
  playSensorBeep(pos) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const panner = this._connectOccludedPanner(pos, 2.8, 26, 1.0, 0.44);

    const click = this.ctx.createBufferSource();
    click.buffer = this.noiseBuf;
    const cbp = this.ctx.createBiquadFilter();
    cbp.type = 'bandpass';
    cbp.frequency.value = 2150;
    cbp.Q.value = 3.2;
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.001, t);
    cg.gain.linearRampToValueAtTime(0.24, t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
    click.connect(cbp);
    cbp.connect(cg);
    cg.connect(panner);
    click.start(t, Math.random() * 2.0, 0.028);

    const st = t + 0.016;
    const buzz = this.ctx.createBufferSource();
    buzz.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1680;
    bp.Q.value = 14;
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.001, st);
    bg.gain.linearRampToValueAtTime(0.18, st + 0.005);
    bg.gain.setValueAtTime(0.14, st + 0.032);
    bg.gain.exponentialRampToValueAtTime(0.001, st + 0.072);
    buzz.connect(bp);
    bp.connect(bg);
    bg.connect(panner);
    buzz.start(st, Math.random() * 2.0, 0.085);
  }

  // Многослойный живой звук приседания/вставания: рваный шорох ткани, перенос веса, щебень под подошвой (каждый раз разный)
  playCrouch(down) {
    if (!this.initialized) return;
    const t = this.ctx.currentTime;
    const rnd = (a, b) => a + Math.random() * (b - a);

    // 1. Рваные микро-рывки плотной ткани (3–4 неравномерных фрагмента вместо одной гладкой полосы)
    const bursts = 3 + (Math.random() > 0.45 ? 1 : 0);
    let cursor = 0;
    for (let i = 0; i < bursts; i++) {
      const start = t + cursor + rnd(0, 0.028);
      const dur = rnd(0.055, 0.115);
      const src = this.ctx.createBufferSource();
      src.buffer = i % 2 === 0 ? this.pinkBuf : this.brownBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      const f0 = down ? rnd(480, 1080) : rnd(620, 1380);
      bp.frequency.setValueAtTime(f0, start);
      bp.frequency.exponentialRampToValueAtTime(Math.max(180, f0 * rnd(0.55, 1.45)), start + dur);
      bp.Q.value = rnd(0.9, 2.2);
      const g = this.ctx.createGain();
      const peak = rnd(0.055, 0.125) * (down ? 0.92 : 1.08);
      g.gain.setValueAtTime(0.0008, start);
      g.gain.linearRampToValueAtTime(peak, start + dur * rnd(0.18, 0.42));
      g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.dryBus);
      src.start(start, Math.random() * 2.8, dur + 0.02);
      cursor += rnd(0.042, 0.088);
    }

    // 2. Короткий сухой скрип ремня/ткани на сгибе (не каждый раз)
    if (Math.random() > 0.42) {
      const ct = t + rnd(0.05, 0.16);
      const cd = rnd(0.025, 0.052);
      const crk = this.ctx.createBufferSource();
      crk.buffer = this.pinkBuf;
      const cf = this.ctx.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.setValueAtTime(rnd(1650, 2650), ct);
      cf.frequency.exponentialRampToValueAtTime(rnd(1100, 1850), ct + cd);
      cf.Q.value = rnd(3.2, 5.8);
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.0005, ct);
      cg.gain.linearRampToValueAtTime(rnd(0.022, 0.045), ct + cd * 0.3);
      cg.gain.exponentialRampToValueAtTime(0.0005, ct + cd);
      crk.connect(cf);
      cf.connect(cg);
      cg.connect(this.dryBus);
      crk.start(ct, Math.random() * 2.5, cd + 0.02);
    }

    // 3. Перенос веса на подошву + мелкая крошка под пяткой (1–2 сдвинутых касания)
    const taps = Math.random() > 0.55 ? 2 : 1;
    for (let k = 0; k < taps; k++) {
      const st = t + (down ? rnd(0.06, 0.14) : rnd(0.03, 0.11)) + k * rnd(0.06, 0.10);
      const sd = rnd(0.045, 0.088);
      const sc = this.ctx.createBufferSource();
      sc.buffer = this.brownBuf;
      const sf = this.ctx.createBiquadFilter();
      sf.type = 'lowpass';
      sf.frequency.value = down ? rnd(240, 420) : rnd(290, 520);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.0008, st);
      sg.gain.linearRampToValueAtTime(rnd(0.08, 0.15) * (k === 0 ? 1 : 0.55), st + 0.014);
      sg.gain.exponentialRampToValueAtTime(0.0008, st + sd);
      sc.connect(sf);
      sf.connect(sg);
      sg.connect(this.dryBus);
      sc.start(st, Math.random() * 2.5, sd + 0.02);
    }

    // 4. Глухой толчок массы тела в колени (только на приседании или быстром вставании)
    if (down || Math.random() > 0.35) {
      const wt = t + (down ? rnd(0.11, 0.19) : rnd(0.04, 0.09));
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(down ? rnd(84, 108) : rnd(68, 92), wt);
      osc.frequency.exponentialRampToValueAtTime(rnd(34, 46), wt + 0.09);
      const wg = this.ctx.createGain();
      wg.gain.setValueAtTime(0.0005, wt);
      wg.gain.linearRampToValueAtTime(down ? rnd(0.055, 0.09) : rnd(0.035, 0.06), wt + 0.012);
      wg.gain.exponentialRampToValueAtTime(0.0005, wt + 0.11);
      osc.connect(wg);
      wg.connect(this.dryBus);
      osc.start(wt);
      osc.stop(wt + 0.12);
    }

    // 5. Тихий выдох только иногда (~48%), чтобы не повторялось каждый раз
    if (Math.random() > 0.52) {
      const bt = t + rnd(0.05, 0.14);
      const bd = rnd(0.16, 0.28);
      const br = this.ctx.createBufferSource();
      br.buffer = this.pinkBuf;
      const bf = this.ctx.createBiquadFilter();
      bf.type = 'bandpass';
      bf.frequency.setValueAtTime(down ? rnd(340, 460) : rnd(420, 560), bt);
      bf.frequency.exponentialRampToValueAtTime(rnd(260, 380), bt + bd);
      bf.Q.value = rnd(1.8, 3.0);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.0005, bt);
      bg.gain.linearRampToValueAtTime(rnd(0.022, 0.042), bt + bd * 0.35);
      bg.gain.exponentialRampToValueAtTime(0.0005, bt + bd);
      br.connect(bf);
      bf.connect(bg);
      bg.connect(this.dryBus);
      br.start(bt, Math.random() * 2.5, bd + 0.02);
    }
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
      // Пустая стальная бочка: глухой удар корпуса + фиксированные демпфированные моды стали (без мультяшного спуска питча)
      const jitter = 0.94 + Math.random() * 0.12;
      const bodyThump = this.ctx.createBufferSource();
      bodyThump.buffer = this.brownBuf;
      const bbp = this.ctx.createBiquadFilter();
      bbp.type = 'bandpass';
      bbp.frequency.value = (118 + Math.random() * 24) * jitter;
      bbp.Q.value = 2.6;
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.001, t);
      bg.gain.linearRampToValueAtTime(vol * 0.95, t + 0.004);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.17 + norm * 0.09);
      bodyThump.connect(bbp);
      bbp.connect(bg);
      bg.connect(panner);
      bodyThump.start(t, Math.random() * 2.5, 0.28);

      const hit = this.ctx.createBufferSource();
      hit.buffer = this.noiseBuf;
      const hbp = this.ctx.createBiquadFilter();
      hbp.type = 'bandpass';
      hbp.frequency.value = (1320 + Math.random() * 520) * jitter;
      hbp.Q.value = 2.2;
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.001, t);
      hg.gain.linearRampToValueAtTime(vol * 0.34, t + 0.002);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.026);
      hit.connect(hbp);
      hbp.connect(hg);
      hg.connect(panner);
      hit.start(t, Math.random() * 2.5, 0.04);

      const modes = [
        [128 * jitter, 0.16, 0.26 + norm * 0.12],
        [214 * jitter, 0.085, 0.19 + norm * 0.08],
        [347 * jitter, 0.042, 0.14],
        [563 * jitter, 0.022, 0.085],
      ];
      for (const [f, a, dur] of modes) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        const og = this.ctx.createGain();
        og.gain.setValueAtTime(0.001, t);
        og.gain.linearRampToValueAtTime(vol * a, t + 0.003);
        og.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(og);
        og.connect(panner);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      }

      if (norm > 0.35 && this.pinkBuf) {
        const rim = this.ctx.createBufferSource();
        rim.buffer = this.pinkBuf;
        const rf = this.ctx.createBiquadFilter();
        rf.type = 'bandpass';
        rf.frequency.value = 2400 + Math.random() * 500;
        rf.Q.value = 3.0;
        const rg = this.ctx.createGain();
        rg.gain.setValueAtTime(0.001, t + 0.006);
        rg.gain.linearRampToValueAtTime(vol * 0.14, t + 0.011);
        rg.gain.exponentialRampToValueAtTime(0.001, t + 0.042);
        rim.connect(rf);
        rf.connect(rg);
        rg.connect(panner);
        rim.start(t + 0.006, Math.random() * 2.5, 0.05);
      }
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

  playSpark(worldPos) {
    if (!this.initialized || !worldPos || !this.pinkBuf) return;
    const t = this.ctx.currentTime;
    const out = this._connectOccludedPanner(worldPos, 1.0, 14);
    // Серия из 3–5 резких микро-разрядов электрической дуги вместо одного шипения
    const bursts = 3 + Math.floor(Math.random() * 3);
    let cursor = 0;
    for (let i = 0; i < bursts; i++) {
      const st = t + cursor;
      const src = this.ctx.createBufferSource();
      src.buffer = i % 2 === 0 ? this.noiseBuf : this.pinkBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3100 + Math.random() * 3600;
      bp.Q.value = 1.6 + Math.random() * 2.2;
      const g = this.ctx.createGain();
      const peak = (0.09 + Math.random() * 0.09) * (1 - i * 0.14);
      const dur = 0.016 + Math.random() * 0.032;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(peak, st + 0.0018);
      g.gain.exponentialRampToValueAtTime(0.001, st + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(out);
      src.start(st, Math.random() * 3.0, dur + 0.01);
      cursor += 0.018 + Math.random() * 0.045;
    }
  }

  // Плавное управление непрерывным звуком переката бочки (без пульсирующих «ударов»)
  updateBarrelRoll(roll) {
    if (!this.initialized || !this.rollGain || !this.rollPanner) return;
    const t = this.ctx.currentTime;
    if (!roll || roll.speed < 0.08) {
      this.rollGain.gain.setTargetAtTime(0, t, 0.065);
      return;
    }
    const norm = Math.max(0, Math.min(1, (roll.speed - 0.08) / 1.55));
    this.rollPanner.positionX.setTargetAtTime(roll.x, t, 0.03);
    this.rollPanner.positionY.setTargetAtTime(roll.y, t, 0.03);
    this.rollPanner.positionZ.setTargetAtTime(roll.z, t, 0.03);
    this.rollRumbleF.frequency.setTargetAtTime(92 + norm * 115, t, 0.05);
    this.rollShellF.frequency.setTargetAtTime(148 + norm * 52, t, 0.05);
    this.rollGritF.frequency.setTargetAtTime(620 + norm * 520, t, 0.05);
    this.rollLfo.frequency.setTargetAtTime(0.8 + norm * 2.9, t, 0.08);
    this.rollGain.gain.setTargetAtTime(norm * 0.42, t, 0.045);

    const nowMs = performance.now();
    if (nowMs - this.rollLastOccMs > 100) {
      this.rollLastOccMs = nowMs;
      const lp = this.lastListenerPos;
      const walls = countWallsBetween(lp.x, lp.z, roll.x, roll.z);
      const dist = Math.hypot(roll.x - lp.x, roll.z - lp.z);
      const occCut = [12000, 880, 440, 240][walls];
      const airCut = 14000 / (1 + Math.max(0, dist - 5) * 0.09);
      this.rollOccF.frequency.setTargetAtTime(Math.min(occCut, airCut), t, 0.08);
    }
  }

  updatePlayerStress(stress) {
    this.externalStress = Math.max(this.externalStress, Math.max(0, Math.min(1, stress || 0)));
  }

  _playRealisticDrip(out, startT, vol = 0.095) {
    // 1. Крошечный всплеск воды при касании плёнки
    if (this.pinkBuf) {
      const sp = this.ctx.createBufferSource();
      sp.buffer = this.pinkBuf;
      const sf = this.ctx.createBiquadFilter();
      sf.type = 'bandpass';
      sf.frequency.value = 2300 + Math.random() * 1700;
      sf.Q.value = 2.6;
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.0008, startT);
      sg.gain.linearRampToValueAtTime(vol * 0.65, startT + 0.002);
      sg.gain.exponentialRampToValueAtTime(0.0008, startT + 0.028);
      sp.connect(sf);
      sf.connect(sg);
      sg.connect(out);
      sp.start(startT, Math.random() * 3.0, 0.036);
    }
    // 2. Резонансный пузырёк Миннарта (быстрый нелинейный подъём частоты)
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    const f0 = 620 + Math.random() * 540;
    osc.frequency.setValueAtTime(f0, startT + 0.003);
    osc.frequency.exponentialRampToValueAtTime(f0 * (1.85 + Math.random() * 0.45), startT + 0.042);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0008, startT + 0.003);
    g.gain.linearRampToValueAtTime(vol, startT + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0008, startT + 0.075);
    osc.connect(g);
    g.connect(out);
    osc.start(startT + 0.003);
    osc.stop(startT + 0.09);
  }

  playWaterDrip(worldPos) {
    if (!this.initialized || !worldPos) return;
    const out = this._connectOccludedPanner(worldPos, 1.2, 16);
    this._playRealisticDrip(out, this.ctx.currentTime, 0.095);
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
      this._playRealisticDrip(panner, t, 0.10);
    } else if (roll < 0.78) {
      // Глухой далёкий стук по стальной трубе (тяжёлый удар + короткое демпфированное тело, без протяжного тона)
      const thud = this.ctx.createBufferSource();
      thud.buffer = this.brownBuf;
      const tbp = this.ctx.createBiquadFilter();
      tbp.type = 'bandpass';
      tbp.frequency.value = 115 + Math.random() * 55;
      tbp.Q.value = 2.0;
      const tg = this.ctx.createGain();
      tg.gain.setValueAtTime(0.001, t);
      tg.gain.linearRampToValueAtTime(0.32, t + 0.005);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      thud.connect(tbp);
      tbp.connect(tg);
      tg.connect(panner);
      thud.start(t, Math.random() * 2.5, 0.19);

      const hit = this.ctx.createBufferSource();
      hit.buffer = this.noiseBuf;
      const hb = this.ctx.createBiquadFilter();
      hb.type = 'bandpass';
      hb.frequency.value = 980 + Math.random() * 480;
      hb.Q.value = 2.4;
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.001, t);
      hg.gain.linearRampToValueAtTime(0.14, t + 0.003);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.036);
      hit.connect(hb);
      hb.connect(hg);
      hg.connect(panner);
      hit.start(t, Math.random() * 2.5, 0.05);

      const base = 158 + Math.random() * 82;
      const modes = [[base, 0.075, 0.34], [base * 2.18, 0.036, 0.21], [base * 3.46, 0.018, 0.13]];
      for (const [f, a, d] of modes) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(a, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.001, t + d);
        osc.connect(g);
        g.connect(panner);
        osc.start(t);
        osc.stop(t + d + 0.03);
      }
    } else {
      // Скрип ржавой балки/петли на трении (двойной полосовой фильтр по шуму вместо голой пилы!)
      const creak = this.ctx.createBufferSource();
      creak.buffer = this.pinkBuf;
      const f0 = 360 + Math.random() * 280;
      const dur = 0.65 + Math.random() * 0.45;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(f0, t);
      bp.frequency.linearRampToValueAtTime(f0 * 1.48, t + dur * 0.45);
      bp.frequency.linearRampToValueAtTime(f0 * 0.88, t + dur);
      bp.Q.value = 14;
      const bp2 = this.ctx.createBiquadFilter();
      bp2.type = 'bandpass';
      bp2.frequency.setValueAtTime(f0 * 1.87, t);
      bp2.frequency.linearRampToValueAtTime(f0 * 2.3, t + dur * 0.5);
      bp2.Q.value = 12;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.24, t + 0.08);
      // Прерывистое трение «stick-slip»
      for (let s = 0.14; s < dur - 0.1; s += 0.075 + Math.random() * 0.05) {
        g.gain.linearRampToValueAtTime(0.05 + Math.random() * 0.08, t + s);
        g.gain.linearRampToValueAtTime(0.18 + Math.random() * 0.12, t + s + 0.032);
      }
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      creak.connect(bp);
      creak.connect(bp2);
      bp.connect(g);
      bp2.connect(g);
      g.connect(panner);
      creak.start(t, Math.random() * 2.2, dur + 0.06);
    }
  }
}

// Генерация шумовых буферов и импульса реверберации в отдельном потоке (0 мс фриза при старте звука).
function makeNoise(sr, durationSec, pink) {
  const length = Math.floor(sr * durationSec);
  const data = new Float32Array(length);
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
  return data;
}

function makeBrown(sr, durationSec) {
  const length = Math.floor(sr * durationSec);
  const data = new Float32Array(length);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.045 * w) / 1.045;
    data[i] = last * 3.4;
  }
  return data;
}

// Двухполосный импульс реверберации сырого бетонного бункера:
// пре-задержка (14 мс), диффузные ранние отражения (кластеры вместо одиночных «гвоздей»),
// и частотно-зависимое затухание (низ гудит дольше верха).
function makeReverbIR(sr, duration, decay) {
  const length = Math.floor(sr * duration);
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  const preDelay = Math.floor(0.014 * sr);
  const earlyTaps = [
    [0.014, 0.44], [0.021, 0.36], [0.029, 0.32], [0.036, 0.28],
    [0.044, 0.25], [0.053, 0.22], [0.064, 0.19], [0.078, 0.16],
    [0.091, 0.14], [0.107, 0.11], [0.124, 0.09],
  ];
  const channels = [left, right];
  for (let ch = 0; ch < 2; ch++) {
    const channel = channels[ch];
    let lpLow = 0;
    let lpMid = 0;
    let hpState = 0;
    for (let i = preDelay; i < length; i++) {
      const t = (i - preDelay) / (length - preDelay);
      const fadeIn = Math.min(1, (i - preDelay) / (sr * 0.018));
      const w = Math.random() * 2 - 1;
      // Низкие частоты живут дольше, высокие быстро гасятся сырым бетоном и воздухом
      const envLow = Math.pow(1 - t, decay * 0.82);
      const envHigh = Math.pow(1 - t, decay * 1.95);
      lpLow = lpLow * 0.84 + w * 0.16;
      lpMid = lpMid * 0.42 + w * 0.58;
      const hi = w - lpMid;
      let sample = (lpLow * envLow * 0.62 + (lpMid - lpLow) * envLow * 0.42 + hi * envHigh * 0.24) * fadeIn;
      // Мягкий срез самого низа (< 120 Гц), чтобы не гудело как труба
      hpState = hpState * 0.985 + sample * 0.015;
      channel[i] = (sample - hpState) * 0.72;
    }
    // Диффузные кластеры ранних отражений (без гребёнчатого металлического призвука)
    const chOffset = ch === 0 ? 0 : 0.0031;
    for (let ti = 0; ti < earlyTaps.length; ti++) {
      const [sec, amp] = earlyTaps[ti];
      const baseIdx = Math.floor((sec + chOffset + (ch ? 0.001 : -0.001) * (ti % 3)) * sr);
      const burstLen = Math.floor(0.0035 * sr);
      for (let j = 0; j < burstLen && baseIdx + j < length; j++) {
        const w = Math.sin((j / burstLen) * Math.PI);
        channel[baseIdx + j] += (Math.random() * 2 - 1) * amp * w * 0.22;
      }
    }
    // Лёгкий естественный спад самого конца
    const tailCut = Math.floor(sr * 0.15);
    for (let i = 0; i < tailCut && i < length; i++) {
      channel[length - 1 - i] *= i / tailCut;
    }
  }
  return { left, right };
}

self.onmessage = (e) => {
  const sr = e.data.sampleRate || 48000;
  const white = makeNoise(sr, 4, false);
  const pink = makeNoise(sr, 5, true);
  const brown = makeBrown(sr, 4);
  const ir = makeReverbIR(sr, 3.1, 2.5);
  self.postMessage(
    { sampleRate: sr, white, pink, brown, irL: ir.left, irR: ir.right },
    [white.buffer, pink.buffer, brown.buffer, ir.left.buffer, ir.right.buffer]
  );
};

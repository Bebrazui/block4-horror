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

function makeReverbIR(sr, duration, decay) {
  const length = Math.floor(sr * duration);
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  const earlyTaps = [
    [0.011, 0.55], [0.019, 0.42], [0.027, 0.36],
    [0.038, 0.30], [0.049, 0.24], [0.067, 0.19],
  ];
  const channels = [left, right];
  for (let ch = 0; ch < 2; ch++) {
    const channel = channels[ch];
    let last = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const white = (Math.random() * 2 - 1) * Math.pow(1 - t, decay);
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

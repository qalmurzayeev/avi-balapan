const SAMPLE_INTERVAL = 32;
const CALIBRATION_TIME = 320;
const MIN_BREATH_TIME = 160;
const LISTEN_TIMEOUT = 20000;

function stopTracks(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

function soundLevel(analyser, waveform) {
  analyser.getFloatTimeDomainData(waveform);
  let energy = 0;
  for (const sample of waveform) energy += sample * sample;
  return Math.sqrt(energy / waveform.length);
}

function hasBroadSpectrum(analyser, spectrum, frequencyStep) {
  analyser.getFloatFrequencyData(spectrum);
  const first = Math.ceil(90 / frequencyStep);
  const last = Math.min(spectrum.length, Math.ceil(3600 / frequencyStep));
  let total = 0;
  let peak = 0;

  for (let bin = first; bin < last; bin += 1) {
    const energy = 10 ** (spectrum[bin] / 10);
    total += energy;
    peak = Math.max(peak, energy);
  }

  return peak > 0 && total > peak * 3.5;
}

export function createBreathingInput() {
  let session;

  function stop() {
    const current = session;
    session = undefined;
    if (!current) return;

    clearTimeout(current.sampleTimer);
    current.stream?.getTracks().forEach((track) => {
      track.removeEventListener('ended', current.loseInput);
    });
    stopTracks(current.stream);
    current.source?.disconnect();
    if (current.context.state !== 'closed') current.context.close().catch(() => {});
  }

  async function start() {
    stop();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const devices = navigator.mediaDevices;
    if (!AudioContext || !devices?.getUserMedia) return false;

    let current;
    try {
      const context = new AudioContext();
      current = { context };
      session = current;
      current.loseInput = () => {
        if (session !== current) return;
        stop();
        current.onUnavailable?.();
      };

      // Resume in the button gesture, before the permission prompt can consume it.
      context.resume().catch(() => {});
      const stream = await devices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false },
        video: false,
      });
      if (session !== current) {
        stopTracks(stream);
        return false;
      }

      current.stream = stream;
      const tracks = stream.getAudioTracks();
      tracks.forEach((track) => track.addEventListener('ended', current.loseInput));

      if (context.state !== 'running') {
        let timeout;
        try {
          await Promise.race([
            context.resume(),
            new Promise((resolve) => { timeout = setTimeout(resolve, 1200); }),
          ]);
        } finally {
          clearTimeout(timeout);
        }
      }

      if (session !== current) return false;
      if (context.state !== 'running' || !tracks.some((track) => track.readyState === 'live')) {
        stop();
        return false;
      }

      current.analyser = context.createAnalyser();
      current.analyser.fftSize = 2048;
      current.analyser.smoothingTimeConstant = 0;
      current.source = context.createMediaStreamSource(stream);
      // The analyser has no path to the speakers, storage, or the network.
      current.source.connect(current.analyser);
      return true;
    } catch {
      if (session === current) stop();
      return false;
    }
  }

  function listen(onBreath, onUnavailable) {
    const current = session;
    if (!current?.analyser) return false;

    clearTimeout(current.sampleTimer);
    current.onUnavailable = onUnavailable;
    const { analyser, context } = current;
    const waveform = new Float32Array(analyser.fftSize);
    const spectrum = new Float32Array(analyser.frequencyBinCount);
    const frequencyStep = context.sampleRate / analyser.fftSize;
    const calibration = [];
    const listeningSince = performance.now();
    let noiseFloor;
    let breathSince;

    function sample() {
      if (session !== current) return;
      const now = performance.now();
      const elapsed = now - listeningSince;
      if (elapsed >= LISTEN_TIMEOUT) {
        current.loseInput();
        return;
      }

      const level = soundLevel(analyser, waveform);
      if (elapsed < CALIBRATION_TIME) {
        calibration.push(level);
      } else {
        if (noiseFloor === undefined) {
          calibration.sort((a, b) => a - b);
          noiseFloor = calibration[Math.floor(calibration.length / 3)];
        }
        const threshold = Math.max(0.004, noiseFloor * 2 + 0.0015);
        if (level >= threshold && hasBroadSpectrum(analyser, spectrum, frequencyStep)) {
          breathSince ??= now;
          if (now - breathSince >= MIN_BREATH_TIME) {
            stop();
            onBreath();
            return;
          }
        } else {
          breathSince = undefined;
          if (level < threshold) noiseFloor += (level - noiseFloor) * 0.035;
        }
      }
      current.sampleTimer = setTimeout(sample, SAMPLE_INTERVAL);
    }

    sample();
    return true;
  }

  return { start, listen, stop };
}

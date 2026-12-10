import { clips } from './audio/clips.js';

const speechKey = (text) => text.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
const recordings = new Map(Object.entries(clips).map(([name, text]) => [speechKey(text), name]));

// One short, soft phrase with a pause at the end of each loop.
const melody = [
  [0, 60], [0.7, 64], [1.4, 67], [2.1, 69],
  [3.15, 67], [3.85, 64], [4.55, 62], [5.25, 60],
];

export function createAudio({ sound = true, music = false } = {}) {
  const player = new Audio();
  const synth = window.speechSynthesis;
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  let finishSpeech;
  let speechCleanup;
  let engine;
  let musicBus;
  let effectBus;
  let tongueSound;
  let musicTimer;
  let musicQuiet = false;

  function getEngine() {
    if (!AudioEngine) return null;
    engine ??= new AudioEngine();
    if (engine.state === 'suspended') void engine.resume().catch(() => {});
    return engine;
  }

  function musicVolume(volume) {
    if (!musicBus) return;
    musicBus.gain.cancelScheduledValues(engine.currentTime);
    musicBus.gain.setTargetAtTime(volume, engine.currentTime, 0.08);
  }

  function updateMusicVolume() {
    musicVolume(musicQuiet ? 0 : (finishSpeech ? 0.09 : 0.22));
  }

  function setMusicQuiet(quiet) {
    musicQuiet = quiet;
    updateMusicVolume();
  }

  function note(pitch, start, duration, level, destination) {
    const oscillator = engine.createOscillator();
    const envelope = engine.createGain();
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + 0.04);
    envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(envelope).connect(destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }

  function scheduleMelody() {
    const start = engine.currentTime + 0.04;
    for (const [offset, pitch] of melody) {
      note(pitch, start + offset, 0.68, 0.12, musicBus);
    }
  }

  function setMusic(enabled) {
    music = Boolean(enabled);
    if (!music) {
      window.clearInterval(musicTimer);
      musicTimer = undefined;
      if (musicBus) {
        const previousBus = musicBus;
        musicVolume(0);
        musicBus = undefined;
        window.setTimeout(() => previousBus.disconnect(), 400);
      }
      return;
    }
    if (musicTimer !== undefined || !getEngine()) return;
    musicBus = engine.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(engine.destination);
    updateMusicVolume();
    scheduleMelody();
    musicTimer = window.setInterval(scheduleMelody, 7200);
  }

  function stopSpeech() {
    finishSpeech?.(false);
  }

  function speak(text, { onPlaying } = {}) {
    stopSpeech();
    if (!sound || !text?.trim()) return Promise.resolve(false);

    const key = recordings.get(speechKey(text));
    const voice = key ? null : synth?.getVoices().find((item) =>
      item.localService && /^kk(?:-|_|$)/i.test(item.lang),
    );
    if (!key && !voice) return Promise.resolve(false);

    return new Promise((resolve) => {
      const finish = (completed) => {
        if (finishSpeech !== finish) return;
        finishSpeech = undefined;
        speechCleanup?.();
        speechCleanup = undefined;
        updateMusicVolume();
        resolve(completed);
      };
      finishSpeech = finish;
      updateMusicVolume();

      if (key) {
        const ended = () => finish(true);
        const failed = () => finish(false);
        player.addEventListener('ended', ended);
        player.addEventListener('error', failed);
        if (onPlaying) player.addEventListener('playing', onPlaying, { once: true });
        speechCleanup = () => {
          player.removeEventListener('ended', ended);
          player.removeEventListener('error', failed);
          if (onPlaying) player.removeEventListener('playing', onPlaying);
          player.pause();
        };
        player.src = new URL(`./audio/${key}.mp3`, import.meta.url).href;
        void player.play().catch(failed);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.88;
      if (onPlaying) utterance.onstart = onPlaying;
      utterance.onend = () => finish(true);
      utterance.onerror = () => finish(false);
      speechCleanup = () => {
        utterance.onstart = null;
        utterance.onend = null;
        utterance.onerror = null;
        synth.cancel();
      };
      synth.speak(utterance);
    });
  }

  function setSound(enabled) {
    sound = Boolean(enabled);
    if (!sound) {
      stopSpeech();
      effectBus?.disconnect();
      effectBus = undefined;
    }
  }

  function effects() {
    if (!sound || !getEngine()) return null;
    if (!effectBus) {
      effectBus = engine.createGain();
      effectBus.connect(engine.destination);
    }
    return effectBus;
  }

  function reward() {
    const output = effects();
    if (!output) return;
    const start = engine.currentTime;
    note(72, start, 0.22, 0.055, output);
    note(76, start + 0.12, 0.22, 0.045, output);
    note(79, start + 0.24, 0.34, 0.04, output);
  }

  function tongueClick() {
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    const output = effects();
    if (!output) return;
    if (!tongueSound) {
      // A short pop with a resonant tail models the tongue releasing.
      const rate = engine.sampleRate;
      tongueSound = engine.createBuffer(1, Math.round(rate * 0.08), rate);
      const samples = tongueSound.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) {
        const time = index / rate;
        const pop = (Math.random() * 2 - 1) * Math.exp(-time * 320);
        const tail = Math.sin(time * 2 * Math.PI * 500) * Math.exp(-time * 90);
        samples[index] = (0.1 * pop + 0.07 * tail) * Math.min(1, time * 1500);
      }
    }
    const click = engine.createBufferSource();
    click.buffer = tongueSound;
    click.connect(output);
    click.start();
  }

  if (music) {
    // Restoring a preference still requires an interaction to start audio.
    const restoreMusic = () => {
      window.removeEventListener('pointerdown', restoreMusic);
      window.removeEventListener('keydown', restoreMusic);
      if (music) setMusic(true);
    };
    window.addEventListener('pointerdown', restoreMusic, { once: true });
    window.addEventListener('keydown', restoreMusic, { once: true });
  }

  return { speak, setSound, setMusic, setMusicQuiet, stopSpeech, reward, tongueClick };
}

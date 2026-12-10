import { icon } from './icons.js';

const maxRecordingTime = 120000;
const microphone = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/></svg>';

function release(stream) {
  stream?.getTracks().forEach(track => track.stop());
}

function makeRecorder(stream) {
  const Recorder = window.MediaRecorder;
  const formats = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'];
  const mimeType = formats.find(type => Recorder.isTypeSupported?.(type));
  if (mimeType) {
    try {
      return new Recorder(stream, { mimeType });
    } catch {
      // Let the browser choose its native format when an advertised type fails.
    }
  }
  return new Recorder(stream);
}

export function mountSpeechRecorder(panel, { stopSpeech, setMusicQuiet = () => {}, onComplete, onBusy }) {
  panel.innerHTML = `
    <section class="speech-record" aria-labelledby="speech-record-heading">
      <div class="speech-record-heading">
        <span class="speech-record-icon">${microphone}</span>
        <h3 id="speech-record-heading">Өз жауабыңды айт</h3>
      </div>
      <div class="speech-record-controls">
        <button class="button primary" type="button" data-speech-record="capture" aria-describedby="speech-record-note"></button>
        <button class="button secondary" type="button" data-speech-record="playback" hidden></button>
        <button class="button quiet" type="button" data-speech-record="complete">${icon('check')} Айтып болдым</button>
      </div>
      <p class="speech-record-status" role="status" aria-atomic="true"></p>
      <p class="speech-record-note" id="speech-record-note">Жауабың осы бетте ғана сақталады. Микрофонсыз да айтып көре аласың.</p>
      <audio data-speech-record-audio preload="metadata" hidden></audio>
    </section>`;
  const capture = panel.querySelector('[data-speech-record="capture"]');
  const playback = panel.querySelector('[data-speech-record="playback"]');
  const complete = panel.querySelector('[data-speech-record="complete"]');
  const status = panel.querySelector('.speech-record-status');
  const player = panel.querySelector('audio');
  let phase = 'idle';
  let active;
  let takeUrl;
  let playbackToken;
  let completed = false;
  let closed = false;

  function update() {
    const busy = phase !== 'idle';
    const labels = {
      idle: takeUrl ? 'Қайта жазу' : 'Жауабымды жазу',
      requesting: 'Болдырмау',
      recording: 'Жазуды тоқтату',
      stopping: 'Жазба дайындалуда…',
    };
    capture.innerHTML = `${phase === 'recording' ? icon('stop') : microphone} ${labels[phase]}`;
    capture.disabled = phase === 'stopping';
    capture.classList.toggle('recording', phase === 'recording');
    playback.hidden = !takeUrl;
    playback.disabled = busy;
    playback.innerHTML = playbackToken ? `${icon('stop')} Тыңдауды тоқтату` : `${icon('play')} Жазбаны тыңдау`;
    complete.disabled = busy || completed;
  }

  function changePhase(nextPhase, message) {
    phase = nextPhase;
    status.textContent = message;
    update();
    onBusy(phase !== 'idle');
  }

  function stopPlayback() {
    if (!playbackToken) return;
    playbackToken = undefined;
    player.pause();
    if (player.readyState) player.currentTime = 0;
    setMusicQuiet(false);
    update();
  }

  function clearTake() {
    stopPlayback();
    if (!takeUrl) return;
    player.removeAttribute('src');
    player.load();
    URL.revokeObjectURL(takeUrl);
    takeUrl = undefined;
  }

  function dropSession() {
    if (!active) return;
    const session = active;
    active = undefined;
    clearTimeout(session.limitTimer);
    clearTimeout(session.finishTimer);
    release(session.stream);
    setMusicQuiet(false);
  }

  function stopRecording(session) {
    if (active !== session || phase !== 'recording') return;
    clearTimeout(session.limitTimer);
    changePhase('stopping', 'Жазба дайындалуда…');
    // MediaRecorder delivers its last audio chunk before the stop event.
    if (session.recorder.state !== 'inactive') session.recorder.stop();
    release(session.stream);
    session.finishTimer = setTimeout(() => {
      if (active !== session) return;
      dropSession();
      changePhase('idle', 'Жазба дайын болмады. Қайта байқап көр.');
    }, 3000);
  }

  async function startRecording() {
    const devices = navigator.mediaDevices;
    if (!window.MediaRecorder || !devices?.getUserMedia) {
      status.textContent = 'Бұл браузерде дауыс жазу қолжетімсіз. Жауабыңды дауыстап айтып көр.';
      return;
    }
    stopSpeech();
    stopPlayback();
    const session = {};
    active = session;
    changePhase('requesting', 'Микрофонға рұқсат бер.');
    try {
      const stream = await devices.getUserMedia({ audio: { echoCancellation: true }, video: false });
      if (closed || active !== session) {
        release(stream);
        return;
      }
      session.stream = stream;
      const recorder = makeRecorder(stream);
      const chunks = [];
      session.recorder = recorder;
      recorder.ondataavailable = event => {
        if (active === session && event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        if (active !== session) return;
        dropSession();
        if (!chunks.length) {
          changePhase('idle', 'Дауыс жазылмады. Қайта байқап көр.');
          return;
        }
        clearTake();
        const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0].type });
        takeUrl = URL.createObjectURL(blob);
        player.src = takeUrl;
        changePhase('idle', 'Жазба дайын. Жауабыңды тыңдап көр.');
      };
      recorder.onerror = () => {
        if (active !== session) return;
        dropSession();
        changePhase('idle', 'Дауыс жазылмады. Қайта байқап көр.');
      };
      for (const track of stream.getAudioTracks()) {
        track.addEventListener('ended', () => stopRecording(session), { once: true });
      }
      setMusicQuiet(true);
      recorder.start(1000);
      session.limitTimer = setTimeout(() => stopRecording(session), maxRecordingTime);
      changePhase('recording', 'Дауыс жазылып жатыр. Жауабыңды айта бер.');
    } catch (error) {
      if (active !== session) return;
      dropSession();
      const message = error?.name === 'NotAllowedError'
        ? 'Микрофонға рұқсат берілмеді. Жауабыңды дауыстап айтып көр.'
        : 'Микрофон қосылмады. Жауабыңды дауыстап айтып көр.';
      changePhase('idle', message);
    }
  }

  function toggleCapture() {
    if (phase === 'idle') void startRecording();
    else if (phase === 'recording') stopRecording(active);
    else if (phase === 'requesting') {
      dropSession();
      changePhase('idle', 'Дауыс жазу тоқтатылды.');
    }
  }

  async function togglePlayback() {
    if (playbackToken) {
      stopPlayback();
      return;
    }
    if (!takeUrl || phase !== 'idle') return;
    stopSpeech();
    const token = {};
    playbackToken = token;
    setMusicQuiet(true);
    update();
    try {
      await player.play();
    } catch {
      if (playbackToken !== token) return;
      stopPlayback();
      status.textContent = 'Жазба ойнатылмады. Қайта байқап көр.';
    }
  }

  function finish() {
    if (phase !== 'idle' || completed) return;
    stopPlayback();
    completed = true;
    complete.innerHTML = `${icon('check')} Орындалды`;
    update();
    onComplete();
  }

  function onVisibility() {
    if (!document.hidden) return;
    stopPlayback();
    if (phase === 'recording') stopRecording(active);
    else if (phase === 'requesting') {
      dropSession();
      changePhase('idle', 'Дауыс жазу тоқтатылды.');
    }
  }

  function onPageHide() {
    stopPlayback();
    dropSession();
    clearTake();
    changePhase('idle', '');
  }

  update();
  capture.addEventListener('click', toggleCapture);
  playback.addEventListener('click', togglePlayback);
  complete.addEventListener('click', finish);
  player.addEventListener('ended', stopPlayback);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onPageHide);

  return {
    stopPlayback,
    cleanup() {
      closed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      capture.removeEventListener('click', toggleCapture);
      playback.removeEventListener('click', togglePlayback);
      complete.removeEventListener('click', finish);
      player.removeEventListener('ended', stopPlayback);
      stopPlayback();
      dropSession();
      clearTake();
    },
  };
}

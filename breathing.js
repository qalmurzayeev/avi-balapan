import { createBreathingInput } from './breathing-input.js';
import { renderBreathingScene } from './breathing-scenes.js';
import { icon } from './icons.js';

const seasons = [
  { id: 'winter', name: 'Қыс', symbol: '❄️', tasks: [
    { id: 'snow', name: 'Қарды үрле', instruction: 'Қар ұлпаларын қалықтатайық. Жай дем ал да, қарды баяу үрле.' },
    { id: 'snowman', name: 'Аққалаға көмектес', instruction: 'Аққаланың айналасын қар басып қалыпты. Қарды жайлап үрле.' },
  ] },
  { id: 'spring', name: 'Көктем', symbol: '🌸', tasks: [
    { id: 'leaves', name: 'Жасыл жапырақтар', instruction: 'Ағаштың жапырақтарын тербетейік. Жай дем ал да, баяу үрле.' },
    { id: 'butterfly', name: 'Көбелекті ұшыр', instruction: 'Көбелекті келесі гүлге ұшырайық. Оған қарай жайлап үрле.' },
  ] },
  { id: 'summer', name: 'Жаз', symbol: '☀️', tasks: [
    { id: 'flower', name: 'Гүлді иіске', instruction: 'Гүл ашылсын. Мұрныңмен жай дем ал.', inhale: true },
    { id: 'bubbles', name: 'Көпіршіктерді ұшыр', instruction: 'Сабын көпіршіктерін ұшырайық. Аузыңмен жайлап үрле.' },
  ] },
  { id: 'autumn', name: 'Күз', symbol: '🍂', tasks: [
    { id: 'autumn', name: 'Сары жапырақтар', instruction: 'Сары жапырақтарды қалықтатайық. Ағашқа қарай баяу үрле.' },
    { id: 'hedgehog', name: 'Кірпіге көмектес', instruction: 'Кірпі алмаларын іздеп жүр. Жапырақтарды жайлап үрле.' },
  ] },
];

const actionTime = 4000;
const micTime = 14000;
const micHint = 'Микрофон рұқсат бергенде ғана қосылады. Дыбыс құрылғыда өңделеді.';
const awardId = (task) => `breathing:${task.id}`;

export function mountBreathing(panel, variant, { speak, stopSpeech, setMusicQuiet, award, hasAward }) {
  let season = seasons.find(item => item.tasks.some(entry => entry.id === variant)) ?? seasons[0];
  let task = season.tasks.find(item => item.id === variant) ?? season.tasks[0];
  let micEnabled = false;
  let phase = 'idle';
  let round;
  let view;
  const tried = new Set();
  const input = createBreathingInput();

  function completedMark(entry) {
    return hasAward(awardId(entry)) ? `${icon('check')}<span class="sr-only">Орындалды</span>` : '';
  }

  function render() {
    panel.innerHTML = `
      <div class="breathing" data-season="${season.id}">
        <div class="breathing-seasons" role="group" aria-label="Жыл мезгілін таңда">
          ${seasons.map(item => `<button type="button" class="breathing-season breathing-season--${item.id}"
            data-season-select="${item.id}" aria-pressed="${item === season}">
            <span class="breathing-season-icon" aria-hidden="true">${item.symbol}</span>${item.name}</button>`).join('')}
        </div>
        <div class="breathing-tasks" role="group" aria-label="${season.name} мезгілінің тапсырмалары">
          ${season.tasks.map(entry => `<button type="button" data-task-select="${entry.id}"
            aria-pressed="${entry === task}"><span>${entry.name}</span><span data-task-mark>${completedMark(entry)}</span></button>`).join('')}
        </div>
        <section class="breathing-card" aria-labelledby="breathing-title">
          <div class="breathing-visual">${renderBreathingScene(task.id)}</div>
          <div class="breathing-guide">
            <h2 id="breathing-title">${task.name}</h2>
            <p class="breathing-instruction">${task.instruction}</p>
            <div class="breathing-controls">
              <button class="button primary" type="button" data-breath="start">${icon('play')} Бастау</button>
              <button class="button secondary" type="button" data-breath="repeat">${icon('repeat')} Қайталау</button>
              <button class="icon-button" type="button" data-breath="listen"
                aria-label="Нұсқаулықты тыңдау" title="Нұсқаулықты тыңдау">${icon('sound')}</button>
            </div>
            <p class="breathing-cue" role="status" aria-atomic="true"></p>
            <button class="button secondary breathing-action" type="button" data-breath="act" hidden>
              ${icon('check')} ${task.inhale ? 'Дем алдым' : 'Үрледім'}
            </button>
            <div class="breathing-input">
              <label class="breathing-mic"><input type="checkbox" ${micEnabled ? 'checked' : ''} aria-describedby="breathing-mic-note">
                <span>Микрофонмен ойнау</span></label>
              <p id="breathing-mic-note" role="status"></p>
            </div>
          </div>
        </section>
      </div>`;
    view = {
      card: panel.querySelector('.breathing-card'),
      scene: panel.querySelector('.breathing-scene'),
      start: panel.querySelector('[data-breath="start"]'),
      repeat: panel.querySelector('[data-breath="repeat"]'),
      listen: panel.querySelector('[data-breath="listen"]'),
      act: panel.querySelector('[data-breath="act"]'),
      cue: panel.querySelector('.breathing-cue'),
      mic: panel.querySelector('.breathing-mic input'),
      micNote: panel.querySelector('#breathing-mic-note'),
    };
    view.micNote.textContent = micHint;
    show('idle');
  }

  function show(nextPhase, message = '') {
    phase = nextPhase;
    view.card.dataset.phase = phase;
    if (phase !== 'guiding') view.scene.classList.remove('is-guiding');
    view.scene.classList.toggle('is-acting', phase === 'acting');
    view.scene.classList.toggle('is-finished', phase === 'finished');
    view.start.setAttribute('aria-disabled', String(['guiding', 'ready', 'acting'].includes(phase)));
    view.repeat.disabled = !tried.has(task.id) && !hasAward(awardId(task));
    view.act.hidden = phase !== 'ready';
    view.cue.textContent = message;
  }

  function stopInput() {
    if (round) {
      clearTimeout(round.micTimer);
      round.micRequest = undefined;
      round.micReady = false;
    }
    input.stop();
    setMusicQuiet(false);
  }

  function cancel() {
    clearTimeout(round?.timer);
    stopInput();
    round = undefined;
    stopSpeech();
  }

  function finish(active) {
    if (round !== active) return;
    round = undefined;
    const earned = award(awardId(task), task.name);
    const praise = season.tasks[0] === task ? 'Жарайсың!' : 'Керемет!';
    panel.querySelector(`[data-task-select="${task.id}"] [data-task-mark]`).innerHTML = completedMark(task);
    show('finished', earned ? `${praise} Бір жұлдызша алдың!` : `${praise} Тапсырманы орындадың!`);
  }

  function act(active) {
    if (round !== active || phase !== 'ready') return;
    if (document.activeElement === view.act) view.repeat.focus({ preventScroll: true });
    stopInput();
    view.micNote.textContent = micHint;
    show('acting');
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : actionTime;
    active.timer = setTimeout(() => finish(active), duration);
  }

  function listenForBreath(active) {
    const action = () => act(active);
    function unavailable() {
      if (round !== active || !active.micRequest) return;
      stopInput();
      view.micNote.textContent = 'Микрофон қолжетімсіз. Экрандағы батырмамен ойнай аласың.';
    }

    setMusicQuiet(true);
    if (!input.listen(action, unavailable)) {
      unavailable();
      return;
    }
    view.micNote.textContent = 'Микрофон тыңдап тұр. Экрандағы батырманы да баса аласың.';
    active.micTimer = setTimeout(() => {
      stopInput();
      view.micNote.textContent = 'Қимылды орындап, экрандағы батырманы бас. Қайта бастау үшін «Қайталау» батырмасын бас.';
    }, micTime);
  }

  async function startInput(active) {
    const request = {};
    active.micRequest = request;
    view.micNote.textContent = 'Микрофонға рұқсат бер…';
    const granted = await input.start();
    if (round !== active || active.micRequest !== request) return;
    if (!granted) {
      micEnabled = view.mic.checked = false;
      view.micNote.textContent = 'Микрофон қосылмады. Экрандағы батырмамен ойнай аласың.';
      return;
    }
    active.micReady = true;
    if (phase === 'ready') listenForBreath(active);
    else view.micNote.textContent = 'Микрофон нұсқаулық аяқталғанда тыңдайды.';
  }

  function afterGuide(active, played) {
    if (round !== active) return;
    clearTimeout(active.timer);
    if (active.preview) {
      round = undefined;
      show(active.returnPhase, played ? active.returnCue : 'Дауыс ойнатылмады. Жоғарыдағы дыбыс батырмасын тексер.');
      return;
    }
    const cue = task.inhale ? 'Мұрныңмен жай дем ал. Дайын болсаң, батырманы бас.' : 'Аузыңмен жайлап үрле.';
    show('ready', cue);
    if (active.micReady) listenForBreath(active);
  }

  async function playGuide(preview) {
    const returnPhase = phase === 'finished' ? phase : round?.returnPhase ?? 'idle';
    const returnCue = phase === 'finished' ? view.cue.textContent : round?.returnCue ?? '';
    cancel();
    if (!preview) tried.add(task.id);
    const active = { preview, returnPhase, returnCue };
    round = active;
    view.scene.classList.remove('is-guiding');
    show('guiding', 'Нұсқаулықты тыңда.');
    view.micNote.textContent = micHint;
    if (!preview && micEnabled) void startInput(active);
    active.timer = setTimeout(() => stopSpeech(), 12000);
    const played = await speak(task.instruction, {
      onPlaying: () => {
        if (round !== active) return;
        view.scene.classList.add('is-guiding');
        if (preview) {
          active.demoStarted = performance.now();
          view.scene.classList.add('is-acting');
        }
      },
    });
    if (round !== active) return;
    clearTimeout(active.timer);
    if (played) {
      const remaining = active.demoStarted ? actionTime - (performance.now() - active.demoStarted) : 0;
      if (remaining > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        active.timer = setTimeout(() => afterGuide(active, true), remaining);
      } else {
        afterGuide(active, true);
      }
    } else {
      view.scene.classList.remove('is-acting');
      view.cue.textContent = 'Экрандағы нұсқаулықты оқы.';
      view.scene.classList.add('is-guiding');
      active.timer = setTimeout(() => afterGuide(active, false), 900);
    }
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !panel.contains(button)) return;
    const { seasonSelect, taskSelect, breath } = button.dataset;
    if (seasonSelect && seasonSelect !== season.id) {
      cancel();
      season = seasons.find(item => item.id === seasonSelect);
      task = season.tasks[0];
      render();
      panel.querySelector(`[data-season-select="${seasonSelect}"]`).focus({ preventScroll: true });
    } else if (taskSelect && taskSelect !== task.id) {
      cancel();
      task = season.tasks.find(item => item.id === taskSelect);
      render();
      panel.querySelector(`[data-task-select="${taskSelect}"]`).focus({ preventScroll: true });
    } else if ((breath === 'start' && !round) || breath === 'repeat') {
      void playGuide(false);
    } else if (breath === 'listen') {
      void playGuide(true);
    } else if (breath === 'act') {
      act(round);
    }
  }

  function onChange(event) {
    if (event.target !== view.mic) return;
    micEnabled = view.mic.checked;
    if (!micEnabled) stopInput();
    view.micNote.textContent = micHint;
    if (micEnabled && round && !round.preview && (phase === 'guiding' || phase === 'ready')) {
      void startInput(round);
    }
  }

  function onHidden(event) {
    if (event.type === 'visibilitychange' && !document.hidden) return;
    if (!round) return;
    cancel();
    view.micNote.textContent = micHint;
    show('idle');
  }

  render();
  panel.addEventListener('click', onClick);
  panel.addEventListener('change', onChange);
  document.addEventListener('visibilitychange', onHidden);
  window.addEventListener('pagehide', onHidden);
  return () => {
    cancel();
    panel.removeEventListener('click', onClick);
    panel.removeEventListener('change', onChange);
    document.removeEventListener('visibilitychange', onHidden);
    window.removeEventListener('pagehide', onHidden);
  };
}

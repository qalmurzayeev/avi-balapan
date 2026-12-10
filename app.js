import { mountActivity } from './activities.js';
import { createAudio } from './audio.js';
import { mountBreathing } from './breathing.js';
import { mountCharacter } from './character.js';
import { cognitionGames, mountCognition } from './cognition.js';
import { exercises, greeting, modes, praise, repeatPrompt, sections } from './content.js';
import { mountFingers } from './fingers.js';
import { mountGameLevels } from './game-levels.js';
import { icon, illustration } from './icons.js';
import { mountLogic } from './logic.js';
import { mountSpeech } from './speech.js';
import { mountWords } from './words.js';

const main = document.querySelector('#main');
const headerActions = document.querySelector('#header-actions');
const toast = document.querySelector('#toast');
const storageKey = 'avi-balapan-v1';
const star = icon('star');

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return {
      sound: saved?.sound !== false,
      music: saved?.music === true,
      awards: Array.isArray(saved?.awards)
        ? saved.awards.filter(item => typeof item?.id === 'string' && typeof item.label === 'string'
          && sections.some(section => section.id === item.section))
        : [],
    };
  } catch {
    return { sound: true, music: false, awards: [] };
  }
}

const progress = readProgress();
const earned = new Set(progress.awards.map(item => item.id));
const audio = createAudio(progress);
const repetitions = new Map();
let mode = 'teach';
let closeUp = false;
let cleanup = () => {};
let toastTimer;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The current session remains playable when browser storage is disabled.
  }
}

function announce(message, symbol = star) {
  clearTimeout(toastTimer);
  toast.replaceChildren();
  toast.insertAdjacentHTML('beforeend', symbol);
  toast.append(document.createTextNode(message));
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function award(id, label, section, { showToast = true } = {}) {
  if (earned.has(id)) return false;
  earned.add(id);
  progress.awards.push({ id, label, section });
  persist();
  updateHeader();
  audio.reward();
  if (showToast) announce('Жарайсың! Бір жұлдызша алдың!');
  return true;
}

headerActions.innerHTML = `
  <button class="icon-button" type="button" id="sound-toggle" aria-label="Дауыс пен әсер дыбыстары"></button>
  <button class="icon-button" type="button" id="music-toggle" aria-label="Музыка">${icon('music')}</button>
  <a class="star-pill" href="#awards">${star}<span id="star-count">0</span></a>`;

const soundToggle = document.querySelector('#sound-toggle');
const musicToggle = document.querySelector('#music-toggle');

function updateHeader() {
  soundToggle.innerHTML = icon(progress.sound ? 'sound' : 'mute');
  soundToggle.setAttribute('aria-pressed', String(progress.sound));
  soundToggle.title = progress.sound ? 'Дыбысты өшіру' : 'Дыбысты қосу';
  musicToggle.setAttribute('aria-pressed', String(progress.music));
  musicToggle.title = progress.music ? 'Музыканы өшіру' : 'Музыканы қосу';
  document.querySelector('#star-count').textContent = earned.size;
  headerActions.querySelector('.star-pill').setAttribute('aria-label', `Жетістіктер. ${earned.size} жұлдызша`);
}

soundToggle.addEventListener('click', () => {
  progress.sound = !progress.sound;
  audio.setSound(progress.sound);
  persist();
  updateHeader();
});

musicToggle.addEventListener('click', () => {
  progress.music = !progress.music;
  audio.setMusic(progress.music);
  persist();
  updateHeader();
});

function listen(text) {
  if (!progress.sound) {
    announce('Дыбыс өшірулі. Оны жоғарыдағы батырмамен қосуға болады.', icon('mute'));
    return;
  }
  return audio.speak(text);
}

function renderHome() {
  main.innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-art">
        <img src="./assets/avi-meadow.webp" alt="Жасыл шалғында қанат бұлғаған Ави" fetchpriority="high">
      </div>
      <div class="hero-content">
        <span class="greeting-chip">${icon('sun')} Сәлем, досым!</span>
        <h1 id="home-title">Авимен бірге<br><span>үйренейік!</span></h1>
        <p>Мен Ави боламын! Бүгін бірге ойнап, жаттығып, жаңа нәрселер үйренеміз!</p>
        <div class="hero-actions">
          <a class="button primary" href="#articulation">${icon('play')} Жаттығуды бастау</a>
          <button type="button" class="button hero-listen" id="greeting-audio">${icon('sound')} Тыңдау</button>
        </div>
      </div>
    </section>
    <section class="section-picker" id="sections" aria-labelledby="sections-title">
      <div class="picker-heading">
        <h2 id="sections-title" tabindex="-1">Бөлімді таңда</h2>
        <span class="section-count">${sections.length} бөлім</span>
      </div>
      <div class="cards">${sections.map(section => `
        <a class="section-card ${section.color}" href="#${section.id}">
          <div class="card-top">
            <div class="card-illustration">${illustration(section.icon)}</div>
            ${section.detail ? `<span class="card-detail">${section.detail}</span>` : ''}
          </div>
          <h3>${section.title}</h3>
          <p>${section.description}</p>
          <span class="card-arrow">${icon('arrow')}</span>
        </a>`).join('')}
      </div>
    </section>`;
  document.querySelector('#greeting-audio').addEventListener('click', () => listen(greeting));
}

function pageHeading(section, title = section.title) {
  const art = section.id === 'fingers'
    ? '<img class="finger-heading-art" src="./assets/fingers/open-close-start.webp" width="48" height="48" alt="">'
    : illustration(section.icon);
  return `<a href="#sections" class="back-link">${icon('back')} Барлық бөлімдер</a>
    <div class="page-heading ${section.color}">
      <div class="card-illustration">${art}</div>
      <h1 id="page-title" tabindex="-1">${title}</h1>
    </div>`;
}

function renderSection(section, variant) {
  main.innerHTML = `<div class="inside-page">${pageHeading(section)}<div id="activity"></div></div>`;
  const panel = document.querySelector('#activity');
  if (section.id === 'breathing') {
    cleanup = mountBreathing(panel, variant, {
      speak: audio.speak,
      stopSpeech: audio.stopSpeech,
      setMusicQuiet: audio.setMusicQuiet,
      award: (id, label) => award(id, label, section.id, { showToast: false }),
      hasAward: (id) => earned.has(id),
    });
    return;
  }
  const actions = {
    speak: audio.speak,
    stopSpeech: audio.stopSpeech,
    setMusicQuiet: audio.setMusicQuiet,
    award: (id, label) => award(id, label, section.id, { showToast: section.id !== 'words' }),
    hasAward: (id) => earned.has(id),
  };
  if (section.id === 'speech') {
    cleanup = mountSpeech(panel, variant, actions);
    return;
  }
  if (section.id === 'fingers') {
    cleanup = mountFingers(panel, variant, actions);
    return;
  }
  if (section.id === 'logic') {
    cleanup = mountLogic(panel, variant, section, actions);
    return;
  }
  if (section.id === 'cognition') {
    cleanup = mountGameLevels(panel, variant, {
      section, games: cognitionGames, levels: ['Жеңіл', 'Орташа', 'Күрделі'], actions,
      mount: (gamePanel, game, options) => mountCognition(gamePanel, game?.id, options),
    });
    return;
  }
  cleanup = section.id === 'words'
    ? mountWords(panel, variant, actions)
    : mountActivity(panel, section.id, actions);
}

function renderArticulation(index, focusMode = false) {
  const exercise = exercises[index];
  const selectedMode = modes.find(item => item.id === mode);
  const done = earned.has(`articulation:${exercise.id}`);
  const next = exercises[index + 1];
  const previous = exercises[index - 1];

  main.innerHTML = `<div class="inside-page">
    ${pageHeading(sections[0])}
    <div class="mode-switch" role="group" aria-label="Жаттығу режимі">${modes.map(item => `
      <button type="button" data-mode="${item.id}" aria-pressed="${item.id === mode}">${icon(item.icon)} ${item.title}</button>`).join('')}
    </div>
    <p class="mode-help">${selectedMode.help}</p>
    <div class="practice-layout">
      <section class="practice-card" aria-labelledby="exercise-name">
        <div class="stage">
          <div class="stage-top">
            <button class="stage-zoom" id="stage-zoom" type="button" aria-pressed="${closeUp}" aria-controls="character">${icon('zoom')} Жақыннан көру</button>
            <span class="stage-count">${index + 1} / ${exercises.length}</span>
          </div>
          <div class="character-host" id="character"></div>
          <p class="stage-caption" id="stage-caption" aria-live="polite">${mode === 'solo' ? 'Өз қарқыныңмен орында!' : 'Ави қимылды көрсетеді…'}</p>
        </div>
        <div class="exercise-content">
          <div class="exercise-title">
            <h2 id="exercise-name" tabindex="-1">${exercise.title}</h2>
            <button class="icon-button" type="button" id="instruction-audio" aria-label="Нұсқаулықты тыңдау" title="Нұсқаулықты тыңдау">${icon('sound')}</button>
          </div>
          <p class="exercise-hint">${exercise.hint}</p>
          <p class="exercise-tip">${exercise.tip}</p>
          <div class="rep-line">
            <span>${icon('repeat')} ${exercise.reps} рет қайтала</span>
            ${mode === 'together' ? '<div class="rep-dots" id="rep-dots" aria-live="polite"></div>' : ''}
          </div>
          <div class="practice-actions">
            ${mode !== 'solo' ? `<button class="button secondary" type="button" id="demo">${icon('play')} Қимылды көру</button>` : ''}
            ${mode === 'together' ? `<button class="button secondary" type="button" id="count-rep">${icon('repeat')} Қайталадым</button>` : ''}
            <button class="button primary" type="button" id="complete" ${done ? 'disabled' : ''}>${done ? icon('check') + ' Орындалды' : star + ' Мен орындадым'}</button>
          </div>
          <p class="completion-message" id="completion-message" role="status"></p>
        </div>
        <nav class="exercise-nav" aria-label="Көршілес жаттығулар">
          ${previous ? `<a href="#articulation/${previous.id}" class="button quiet">${icon('back')} Алдыңғы</a>` : ''}
          <a href="${next ? '#articulation/' + next.id : '#awards'}" class="button secondary next-exercise">${next ? 'Келесі жаттығу' : 'Жетістіктерді көру'} ${icon('arrow')}</a>
        </nav>
      </section>
      <aside class="exercise-sidebar" aria-labelledby="exercise-list-title">
        <h2 id="exercise-list-title">Жаттығулар</h2>
        <div class="sidebar-progress">
          <progress max="${exercises.length}" value="${completedExercises()}" id="exercise-progress" aria-label="Аяқталған артикуляциялық жаттығулар"></progress>
          <span id="exercise-progress-label">${completedExercises()} / ${exercises.length}</span>
        </div>
        <ol class="exercise-list">${exercises.map((item, position) => `
          <li><a href="#articulation/${item.id}" ${position === index ? 'aria-current="step"' : ''} data-exercise-link="${item.id}">
            <span class="exercise-number">${position + 1}</span>
            <span>${item.title}</span>
            ${earned.has('articulation:' + item.id) ? star + '<span class="sr-only">Аяқталды</span>' : ''}
          </a></li>`).join('')}
        </ol>
      </aside>
    </div>
  </div>`;

  const character = mountCharacter(document.querySelector('#character'));
  const zoom = document.querySelector('#stage-zoom');
  const drawing = document.querySelector('#character svg');
  const caption = document.querySelector('#stage-caption');
  const demo = document.querySelector('#demo');
  const complete = document.querySelector('#complete');
  const countRep = document.querySelector('#count-rep');
  let activeDemo;

  function updateZoom() {
    drawing.setAttribute('viewBox', closeUp ? '97 120 226 184' : '0 0 420 377');
    zoom.setAttribute('aria-pressed', String(closeUp));
  }

  updateZoom();
  zoom.addEventListener('click', () => {
    closeUp = !closeUp;
    updateZoom();
  });

  function stopDemo() {
    activeDemo?.abort();
    activeDemo = undefined;
  }

  async function demonstrate() {
    stopDemo();
    const controller = new AbortController();
    activeDemo = controller;
    caption.textContent = 'Ави қимылды көрсетеді…';
    demo.innerHTML = icon('stop') + ' Тоқтату';
    await character.animate(exercise.id, {
      slow: mode === 'teach',
      signal: controller.signal,
      onTongueClick: audio.tongueClick,
    });
    if (controller.signal.aborted) return;
    activeDemo = undefined;
    demo.innerHTML = icon('repeat') + ' Қайта көрсету';
    caption.textContent = repeatPrompt;
    audio.speak(repeatPrompt);
  }

  function updateRepetitions() {
    const count = repetitions.get(exercise.id) ?? 0;
    const dots = document.querySelector('#rep-dots');
    dots.innerHTML = Array.from({ length: exercise.reps }, (_, position) =>
      `<span class="rep-dot ${position < count ? 'filled' : ''}" aria-hidden="true"></span>`).join('')
      + `<span class="sr-only">${count} / ${exercise.reps} қайталау</span>`;
    countRep.disabled = count >= exercise.reps;
  }

  for (const button of main.querySelectorAll('[data-mode]')) {
    button.addEventListener('click', () => {
      if (mode === button.dataset.mode) return;
      cleanup();
      audio.stopSpeech();
      mode = button.dataset.mode;
      renderArticulation(index, true);
    });
  }
  if (focusMode) main.querySelector(`[data-mode="${mode}"]`).focus({ preventScroll: true });

  document.querySelector('#instruction-audio').addEventListener('click', () => listen(exercise.hint));
  complete.addEventListener('click', () => {
    const id = `articulation:${exercise.id}`;
    if (!award(id, exercise.title, 'articulation')) return;
    if (activeDemo) {
      stopDemo();
      character.setPose(exercise.id);
      demo.innerHTML = icon('repeat') + ' Қайта көрсету';
      caption.textContent = repeatPrompt;
    }
    complete.innerHTML = icon('check') + ' Орындалды';
    complete.disabled = true;
    document.querySelector('#exercise-progress').value = completedExercises();
    document.querySelector('#exercise-progress-label').textContent = `${completedExercises()} / ${exercises.length}`;
    main.querySelector(`[data-exercise-link="${exercise.id}"]`).insertAdjacentHTML('beforeend', star + '<span class="sr-only">Аяқталды</span>');
    const message = completedExercises() === exercises.length ? praise : 'Жарайсың! Бір жұлдызша алдың!';
    document.querySelector('#completion-message').textContent = message;
    if (completedExercises() === exercises.length) audio.speak(praise);
    main.querySelector('.next-exercise').focus({ preventScroll: true });
  });

  if (countRep) {
    updateRepetitions();
    countRep.addEventListener('click', () => {
      repetitions.set(exercise.id, (repetitions.get(exercise.id) ?? 0) + 1);
      updateRepetitions();
      if (countRep.disabled && !complete.disabled) complete.focus({ preventScroll: true });
    });
  }

  if (demo) {
    demo.addEventListener('click', () => {
      if (activeDemo) {
        stopDemo();
        character.setPose('rest');
        caption.textContent = 'Қимылды қайта көре аласың.';
        demo.innerHTML = icon('play') + ' Қимылды көру';
      } else {
        demonstrate();
      }
    });
    demonstrate();
  } else {
    character.setPose(exercise.id);
  }

  cleanup = stopDemo;
}

function completedExercises() {
  return exercises.filter(item => earned.has('articulation:' + item.id)).length;
}

function renderAwards() {
  const allDone = completedExercises() === exercises.length;
  main.innerHTML = `<div class="inside-page">
    <a href="#sections" class="back-link">${icon('back')} Барлық бөлімдер</a>
    <section class="awards-banner" aria-labelledby="page-title">
      <span class="award-medal">${star}</span>
      <div>
        <h1 id="page-title" tabindex="-1">Менің жетістіктерім</h1>
        <p class="award-total">${earned.size} жұлдызша</p>
        <p>${allDone ? praise : 'Жаттығуларды орындап, жұлдызша жина!'}</p>
        ${allDone ? `<button class="button secondary" id="praise-audio" type="button">${icon('sound')} Тыңдау</button>` : ''}
      </div>
    </section>
    <div class="award-grid">
      ${sections.map(section => `
        <section class="award-card ${section.color}">
          <div class="card-illustration">${illustration(section.icon)}</div>
          <h2>${section.title}</h2>
          <p class="award-count">${star} ${progress.awards.filter(item => item.section === section.id).length} жұлдызша</p>
          <ul class="award-items"></ul>
          <a class="button secondary" href="#${section.id}">Бөлімді ашу ${icon('arrow')}</a>
        </section>`).join('')}
    </div>
    <p class="local-note">Жұлдызшалар осы браузерде сақталады.</p>
  </div>`;

  const lists = main.querySelectorAll('.award-items');
  sections.forEach((section, index) => {
    for (const item of progress.awards.filter(item => item.section === section.id)) {
      const li = document.createElement('li');
      li.textContent = item.label;
      lists[index].append(li);
    }
    lists[index].hidden = lists[index].children.length === 0;
  });
  document.querySelector('#praise-audio')?.addEventListener('click', () => listen(praise));
}

function route(shouldFocus = true) {
  const [page, variant] = location.hash.slice(1).split('/');
  const section = sections.find(item => item.id === page);
  const nav = page === 'awards' ? 'awards' : page === 'sections' || section ? 'sections' : 'home';
  const title = section?.title || (page === 'awards' ? 'Менің жетістіктерім' : '');
  document.title = title ? `${title} | Ави әлемі` : 'Ави әлемі — балаларға арналған дамытушы ойындар';
  cleanup?.();
  cleanup = () => {};
  audio.stopSpeech();
  toast.classList.remove('visible');

  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === nav) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  if (page === 'articulation') {
    renderArticulation(Math.max(0, exercises.findIndex(item => item.id === variant)));
  } else if (section) {
    renderSection(section, variant);
  } else if (page === 'awards') {
    renderAwards();
  } else {
    renderHome();
  }

  if (page === 'sections') {
    const target = document.querySelector('#sections-title');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  } else if (shouldFocus) {
    window.scrollTo(0, 0);
    const target = page === 'articulation' && variant
      ? document.querySelector('#exercise-name')
      : document.querySelector('#page-title');
    (target || main).focus({ preventScroll: true });
  }
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

window.addEventListener('hashchange', () => route());
updateHeader();
route(false);

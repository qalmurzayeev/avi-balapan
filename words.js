import { icon, illustration } from './icons.js';

const oddRounds = [
  { items: [['apple', 'Алма'], ['pear', 'Алмұрт'], ['apricot', 'Өрік'], ['cucumber', 'Қияр']],
    example: 'Қияр артық, өйткені ол көкөніс. Қалғандары — жемістер.' },
  { items: [['pen', 'Қалам'], ['pencil', 'Қарындаш'], ['eraser', 'Өшіргіш'], ['spoon', 'Қасық']],
    example: 'Қасық артық, өйткені ол ас ішуге керек. Қалғандары — оқу құралдары.' },
  { items: [['dog', 'Ит'], ['cat', 'Мысық'], ['cow', 'Сиыр'], ['sparrow', 'Торғай']],
    example: 'Торғай артық, өйткені ол құс. Қалғандары — төрт аяқты үй жануарлары.' },
  { items: [['dress', 'Көйлек'], ['trousers', 'Шалбар'], ['jacket', 'Күртеше'], ['chair', 'Орындық']],
    example: 'Орындық артық, өйткені ол жиһаз. Қалғандары — киімдер.' },
  { items: [['bus', 'Автобус'], ['train', 'Пойыз'], ['airplane', 'Ұшақ'], ['sofa', 'Диван']],
    example: 'Диван артық, өйткені ол жиһаз. Қалғандары — көлік түрлері.' },
  { items: [['ball', 'Доп'], ['doll', 'Қуыршақ'], ['cube', 'Текше'], ['teapot', 'Шәйнек']],
    example: 'Шәйнек артық, өйткені ол шай құюға керек. Қалғандары — ойыншықтар.' },
  { items: [['rose', 'Раушан'], ['tulip', 'Қызғалдақ'], ['snowdrop', 'Бәйшешек'], ['apple', 'Алма']],
    example: 'Алма артық, өйткені ол жеміс. Қалғандары — гүлдер.' },
  { items: [['doctor', 'Дәрігер'], ['teacher', 'Мұғалім'], ['cook', 'Аспаз'], ['bicycle', 'Велосипед']],
    example: 'Велосипед артық, өйткені ол көлік. Қалған суреттерде мамандық иелері көрсетілген.' },
  { items: [['cup', 'Кесе'], ['plate', 'Тәрелке'], ['spoon', 'Қасық'], ['boot', 'Етік']],
    example: 'Етік артық, өйткені ол аяқкиім. Қалғандары — ас ішуге арналған заттар.' },
  { items: [['birch', 'Қайың'], ['poplar', 'Терек'], ['oak', 'Емен'], ['carrot', 'Сәбіз']],
    example: 'Сәбіз артық, өйткені ол көкөніс. Қалғандары — ағаштар.' },
];

const sentenceRounds = [
  { scene: 'reading', alt: 'Кітап оқып отырған бала', words: ['Әли', 'кітап', 'оқыды'],
    hints: ['Кім?', 'Не?', 'Не істеді?'] },
  { scene: 'playing', alt: 'Аулада ойнап жүрген балалар', words: ['Балалар', 'аулада', 'ойнады'],
    hints: ['Кімдер?', 'Қайда?', 'Не істеді?'] },
  { scene: 'watering', alt: 'Гүлдерге су құйып тұрған қыз', words: ['Айша', 'гүлдерді', 'суарды'],
    hints: ['Кім?', 'Нені?', 'Не істеді?'] },
  { scene: 'bread', alt: 'Дүкенде нан алып тұрған әке', words: ['Әкем', 'дүкеннен', 'нан', 'сатып алды'],
    hints: ['Кім?', 'Қайдан?', 'Не?', 'Не істеді?'] },
  { scene: 'school', alt: 'Таңертең мектепке келген оқушылар', words: ['Оқушылар', 'мектепке', 'ерте', 'келді'],
    hints: ['Кімдер?', 'Қайда?', 'Қашан?', 'Не істеді?'] },
  { scene: 'cooking', alt: 'Асүйде тамақ пісіріп жатқан ана', words: ['Анам', 'асүйде', 'тамақ', 'дайындады'],
    hints: ['Кім?', 'Қайда?', 'Не?', 'Не істеді?'] },
  { scene: 'birds', alt: 'Ағаштың бұтағына қонған құстар', words: ['Құстар', 'ағашқа', 'қонды'],
    hints: ['Нелер?', 'Қайда?', 'Не істеді?'] },
];

const explain = 'Неліктен бұл зат артық?';
const praise = 'Жарайсың! Тапсырмаларды аяқтадың!';
const starText = 'Бір жұлдызша алдың!';
const games = {
  odd: {
    title: 'Артық сөзді тап',
    description: 'Төрт суретке қарап, артық затты тап. Таңдауыңды дауыстап түсіндір.',
    instruction: 'Төрт суретті қара. Басқаларға ұқсамайтын затты тап.',
    method: 'Р. И. Лалаева мен Н. В. Серебрякованың лексикалық-семантикалық бағыттағы жұмыстары.',
    objective: 'Сөздік қорды, жалпылауды, салыстыруды және мағыналық топтастыруды дамыту.',
    rounds: oddRounds,
    picture: 'shapes',
    color: 'honey',
  },
  sentence: {
    title: 'Сөйлемді құрастыр',
    description: 'Суретке қарап, сөздерді ретімен қой да, сөйлемді оқы.',
    instruction: 'Суретке қара. Сөздерді ретімен қойып, сөйлем құрастыр.',
    method: 'Т. Б. Филичева мен Г. В. Чиркинаның лексикалық-грамматикалық құрылымды қалыптастыру бағыты.',
    objective: 'Сөздердің байланысын түсіну және грамматикалық дұрыс сөйлем құрастыру.',
    rounds: sentenceRounds,
    picture: 'speech',
    color: 'lavender',
  },
};

function button(label, action, { style = 'secondary', symbol, attributes = '' } = {}) {
  return `<button type="button" class="button ${style}" data-words-action="${action}" ${attributes}>
    ${symbol ? icon(symbol) : ''}${label}
  </button>`;
}

function methodology() {
  return `<details class="words-method">
    <summary>Әдістемелік негізі</summary>
    ${Object.values(games).map(game => `<div class="words-method-entry">
      <h3>${game.title}</h3><p>${game.method}</p>
      <p><strong>Мақсаты</strong> — ${game.objective.charAt(0).toLowerCase() + game.objective.slice(1)}</p>
    </div>`).join('')}
  </details>`;
}

function renderMenu(container) {
  container.innerHTML = `<div class="words-menu">
    ${Object.entries(games).map(([id, game]) => `<a href="#words/${id}" class="section-card ${game.color}">
      <div class="card-top">
        <div class="card-illustration">${illustration(game.picture)}</div>
        <span class="card-detail">${game.rounds.length} тапсырма</span>
      </div>
      <h2>${game.title}</h2>
      <p>${game.description}</p>
      <span class="card-arrow">${icon('arrow')}</span>
    </a>`).join('')}
  </div>${methodology()}`;
}

function roundHeader(game, index) {
  const count = game.rounds.length;
  return `<header class="words-game-header">
    <div>
      <h2 data-words-title tabindex="-1">${game.title}</h2>
      <p>${game.instruction}</p>
    </div>
    <div class="words-game-tools">
      <span class="words-count" aria-label="Тапсырма ${index + 1} / ${count}">${index + 1} / ${count}</span>
      ${button('Тыңдау', 'listen', { symbol: 'sound', attributes: 'aria-label="Нұсқаулықты тыңдау"' })}
    </div>
  </header>`;
}

function finishMarkup(game, stars) {
  return `<section class="words-finish">
    <span class="words-finish-star">${icon('star')}</span>
    <h2 data-words-title tabindex="-1">Жарайсың!</h2>
    <p>${game.rounds.length} тапсырманы аяқтадың.${stars ? ` ${stars} жаңа жұлдызша жинадың!` : ''}</p>
    <div class="words-actions">
      ${button('Қайта ойнау', 'restart', { style: 'primary', symbol: 'repeat' })}
      <a class="button secondary" href="#words">Ойындарға оралу</a>
    </div>
  </section>`;
}

function earnedStar() {
  return `<p class="words-earned-star">${icon('star')}${starText}</p>`;
}

function renderOdd(round, index, state, lastRound) {
  const offset = index % round.items.length;
  const choices = [...round.items.slice(offset), ...round.items.slice(0, offset)];
  return `<div class="words-picture-grid" role="group" aria-label="Төрт сурет">
    ${choices.map(([key, label]) => `<button type="button" class="words-picture${state.correct === key ? ' is-correct' : ''}${state.wrong === key ? ' is-wrong' : ''}"
        data-words-action="choose" data-object="${key}" ${state.correct ? 'disabled' : ''}>
      <img src="./assets/words/objects/${key}.webp" alt="" width="176" height="176" draggable="false">
      <span>${label}</span>${state.correct === key ? `<span class="words-correct-mark">${icon('check')}</span>` : ''}
    </button>`).join('')}
  </div>
  ${state.correct ? `<div class="words-feedback is-correct">
    <h3 tabindex="-1" data-words-focus="explain">${explain}</h3>
    <p>«… артық, өйткені …» деп дауыстап айтып көр.</p>
    ${state.earned ? earnedStar() : ''}
    <details class="words-example">
      <summary>Мысал жауап</summary>
      <p>${round.example}</p>
    </details>
    <div class="words-actions">
      ${button('Түсіндірдім', 'next', { style: 'primary', symbol: lastRound ? 'check' : 'arrow' })}
      ${button('Сұрақты тыңдау', 'listen-question', { symbol: 'sound' })}
    </div>
  </div>` : state.wrong ? '<p class="words-retry">Тағы бір рет байқап көр. Қай үш зат бір топқа жатады?</p>' : ''}`;
}

function shuffledWords(count) {
  const keys = Array.from({ length: count }, (_, index) => index);
  for (let index = count - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [keys[index], keys[swap]] = [keys[swap], keys[index]];
  }
  if (keys.every((key, index) => key === index)) {
    [keys[0], keys[1]] = [keys[1], keys[0]];
  }
  return keys;
}

function chip(word, key, slot) {
  const place = slot === undefined ? 'add-word' : 'remove-word';
  const label = slot === undefined ? `${word}. Сөйлемге қосу` : `${slot + 1}-орын. ${word}. Сөздерге қайтару`;
  return `<button type="button" class="words-chip${slot === undefined ? '' : ' in-slot'}"
      draggable="true" data-words-action="${place}" data-word="${key}" aria-label="${label}">${word}</button>`;
}

function renderSentence(round, state, lastRound) {
  return `<div class="words-sentence-grid">
    <img class="words-scene" src="./assets/words/scenes/${round.scene}.webp" alt="${round.alt}" draggable="false">
    <div class="words-builder">${renderBuilder(round, state, lastRound)}</div>
  </div>`;
}

function renderBuilder(round, state, lastRound) {
  const complete = state.slots.every(key => key !== null);
  const sentence = round.words.join(' ') + '.';
  return state.correct ? `<div class="words-feedback is-correct">
        <h3 tabindex="-1" data-words-focus="solved">Дұрыс құрастырдың!</h3>
        <p class="words-solved-text">${sentence}</p>
        <p>Сөйлемді дауыстап оқып көр.</p>
        ${state.earned ? earnedStar() : ''}
        <div class="words-actions">
          ${button(lastRound ? 'Аяқтау' : 'Келесі тапсырма', 'next', { style: 'primary', symbol: lastRound ? 'check' : 'arrow' })}
          ${button('Сөйлемді тыңдау', 'listen-sentence', { symbol: 'sound' })}
        </div>
      </div>` : `<p class="words-move-guide">Сөзді бас немесе сөйлемге сүйреп апар. Орнын босату үшін сол сөзді қайта бас.</p>
      <div class="words-builder-group" role="group" aria-label="Сөйлемдегі орындар">
        <h3>Сөйлем</h3>
        <ol class="words-slots">
          ${state.slots.map((key, slot) => `<li class="words-slot${key === null ? ' is-empty' : ''}" data-drop-slot="${slot}">
            ${key === null ? `<span aria-hidden="true">${slot + 1}</span><span class="sr-only">${slot + 1}-орын бос</span>` : chip(round.words[key], key, slot)}
          </li>`).join('')}
        </ol>
      </div>
      <div class="words-builder-group" data-drop-bank role="group" aria-label="Берілген сөздер">
        <h3>Сөздер</h3>
        <div class="words-bank">
          ${state.order.filter(key => !state.slots.includes(key)).map(key => chip(round.words[key], key)).join('')}
          ${complete ? '<span class="words-bank-done">Барлық сөз орналасты.</span>' : ''}
        </div>
      </div>
      <details class="words-example" data-words-hints ${state.hintsOpen ? 'open' : ''}>
        <summary>Көмек</summary>
        <p>${round.hints.join(' → ')}</p>
      </details>
      ${state.wrong ? '<p class="words-retry">Осы суретке арналған сөз ретін тағы тексеріп көр.</p>' : ''}
      <div class="words-actions">
        ${button('Тексеру', 'check', { style: 'primary', symbol: 'check', attributes: complete ? '' : 'disabled' })}
        ${button('Тазалау', 'clear', { symbol: 'repeat', attributes: state.slots.some(key => key !== null) ? '' : 'disabled' })}
      </div>`;
}

function bindWordDrag(container, move, signal) {
  let source = null;
  let touch = null;
  let ghost = null;
  let over = null;
  let suppressTouchClick = false;

  function dropTarget(element) {
    const target = element?.closest('[data-drop-slot], [data-drop-bank]');
    return target && container.contains(target) ? target : null;
  }

  function markTarget(target) {
    if (over === target) return;
    over?.classList.remove('words-drop-over');
    over = target;
    over?.classList.add('words-drop-over');
  }

  function stop() {
    source?.classList.remove('words-drag-source');
    source = null;
    touch = null;
    ghost?.remove();
    ghost = null;
    markTarget(null);
  }

  function drop(target) {
    if (!source || !target) {
      stop();
      return;
    }
    const key = Number(source.dataset.word);
    const slot = target.hasAttribute('data-drop-slot') ? Number(target.dataset.dropSlot) : null;
    stop();
    move(key, slot, true);
  }

  container.addEventListener('dragstart', event => {
    const word = event.target.closest('[data-word]');
    if (!word || !event.dataTransfer || touch) return;
    source = word;
    source.classList.add('words-drag-source');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', word.textContent.trim());
  }, { signal });

  container.addEventListener('dragover', event => {
    if (!source || touch) return;
    const target = dropTarget(event.target);
    markTarget(target);
    if (target) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    }
  }, { signal });

  container.addEventListener('drop', event => {
    if (!source || touch) return;
    event.preventDefault();
    drop(dropTarget(event.target));
  }, { signal });

  container.addEventListener('dragend', stop, { signal });

  container.addEventListener('pointerdown', event => {
    suppressTouchClick = false;
    if (event.pointerType === 'mouse' || !event.isPrimary || event.button !== 0) return;
    const word = event.target.closest('[data-word]');
    if (!word) return;
    source = word;
    touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
    word.setPointerCapture(event.pointerId);
  }, { signal });

  container.addEventListener('pointermove', event => {
    if (touch?.id !== event.pointerId) return;
    if (!ghost && Math.hypot(event.clientX - touch.x, event.clientY - touch.y) < 9) return;
    if (!ghost) {
      ghost = document.createElement('span');
      ghost.className = 'words-chip words-drag-ghost';
      ghost.textContent = source.textContent;
      ghost.setAttribute('aria-hidden', 'true');
      source.classList.add('words-drag-source');
      container.append(ghost);
    }
    event.preventDefault();
    ghost.style.left = `${event.clientX}px`;
    ghost.style.top = `${event.clientY}px`;
    markTarget(dropTarget(document.elementFromPoint(event.clientX, event.clientY)));
  }, { signal });

  container.addEventListener('pointerup', event => {
    if (touch?.id !== event.pointerId) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    event.preventDefault();
    suppressTouchClick = true;
    if (!ghost) {
      const word = source;
      stop();
      if (target?.closest('[data-word]') === word) word.click();
      return;
    }
    drop(dropTarget(target));
  }, { signal });

  container.addEventListener('pointercancel', event => {
    if (touch?.id === event.pointerId) stop();
  }, { signal });

  container.addEventListener('click', event => {
    if (event.detail && suppressTouchClick) {
      event.stopImmediatePropagation();
      event.preventDefault();
      suppressTouchClick = false;
    }
  }, { signal, capture: true });
  signal.addEventListener('abort', stop, { once: true });
}

export function mountWords(container, id, { speak = () => {}, award = () => false } = {}) {
  if (!Object.hasOwn(games, id)) {
    renderMenu(container);
    return () => {};
  }

  const game = games[id];
  const isOdd = id === 'odd';
  const events = new AbortController();
  const listenerOptions = { signal: events.signal };
  container.innerHTML = `
    <a href="#words" class="words-back">${icon('back')} Ойындарға оралу</a>
    <div class="words-card"></div>
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-words-status></p>`;
  const card = container.querySelector('.words-card');
  const status = container.querySelector('[data-words-status]');
  let index = 0;
  let stars = 0;
  let state;
  let renderedIndex = -1;

  function render(focus, preventScroll = false) {
    const round = game.rounds[index];
    const lastRound = index === game.rounds.length - 1;
    if (!round) {
      card.innerHTML = finishMarkup(game, stars);
    } else if (!isOdd && renderedIndex === index) {
      card.querySelector('.words-builder').innerHTML = renderBuilder(round, state, lastRound);
    } else {
      const body = isOdd ? renderOdd(round, index, state, lastRound) : renderSentence(round, state, lastRound);
      card.innerHTML = roundHeader(game, index) + body;
    }
    renderedIndex = index;
    if (focus) card.querySelector(focus)?.focus({ preventScroll });
  }

  function startRound(focus) {
    const round = game.rounds[index];
    if (round) {
      state = isOdd ? { correct: null, wrong: null } : {
        slots: Array(round.words.length).fill(null),
        order: shuffledWords(round.words.length),
        correct: false,
        wrong: false,
        hintsOpen: false,
      };
    }
    status.textContent = '';
    render(focus ? '[data-words-title]' : '');
  }

  function grantStar(label) {
    state.earned = award(`words:${id}:${index + 1}`, `${game.title} · ${label}`);
    if (state.earned) {
      stars += 1;
      status.textContent = starText;
    }
  }

  function selectPicture(control) {
    if (state.correct) return;
    const key = control.dataset.object;
    const [answer, label] = game.rounds[index].items.at(-1);
    if (key === answer) {
      state.correct = key;
      state.wrong = null;
      grantStar(label);
      render('[data-words-focus="explain"]');
      speak(explain);
    } else {
      state.wrong = key;
      render(`[data-object="${key}"]`);
      status.textContent = card.querySelector('.words-retry').textContent;
    }
  }

  function moveWord(key, target, fromDrag = false) {
    if (state.correct || target === -1) return;
    const source = state.slots.indexOf(key);
    if (source === target || (target === null && source === -1)) return;
    const swapped = target === null ? null : state.slots[target];
    if (source !== -1) state.slots[source] = swapped;
    if (target !== null) state.slots[target] = key;
    state.wrong = false;
    state.hintsOpen = card.querySelector('[data-words-hints]').open;
    const allPlaced = state.slots.every(word => word !== null);
    const focus = fromDrag || target === null ? `[data-word="${key}"]`
      : allPlaced ? '[data-words-action="check"]' : '[data-words-action="add-word"]';
    render(focus, true);
    const word = game.rounds[index].words[key];
    status.textContent = target === null ? `${word} сөздерге қайтарылды.` : `${word}. ${target + 1}-орын.`;
  }

  function checkSentence() {
    if (state.correct || state.slots.includes(null)) return;
    const round = game.rounds[index];
    state.correct = state.slots.every((key, position) => key === position);
    if (state.correct) {
      grantStar(round.words.join(' ') + '.');
      render('[data-words-focus="solved"]');
    } else {
      state.wrong = true;
      state.hintsOpen = card.querySelector('[data-words-hints]').open;
      render('[data-words-action="check"]');
      status.textContent = card.querySelector('.words-retry').textContent;
    }
  }

  const actions = {
    listen: () => speak(game.instruction),
    'listen-question': () => speak(explain),
    'listen-sentence': () => speak(game.rounds[index].words.join(' ') + '.'),
    choose: selectPicture,
    'add-word': control => moveWord(Number(control.dataset.word), state.slots.indexOf(null)),
    'remove-word': control => moveWord(Number(control.dataset.word), null),
    check: checkSentence,
    clear: () => {
      state.slots.fill(null);
      state.wrong = false;
      state.hintsOpen = card.querySelector('[data-words-hints]').open;
      render('[data-words-action="add-word"]');
      status.textContent = 'Сөйлемдегі орындар тазаланды.';
    },
    next: () => {
      index += 1;
      startRound(true);
      if (index === game.rounds.length) speak(praise);
    },
    restart: () => {
      index = 0;
      stars = 0;
      startRound(true);
    },
  };
  container.addEventListener('click', event => {
    const control = event.target.closest('[data-words-action]');
    if (control && !control.disabled) actions[control.dataset.wordsAction](control);
  }, listenerOptions);
  if (!isOdd) bindWordDrag(container, moveWord, events.signal);
  startRound(false);
  return () => events.abort();
}

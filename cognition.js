import { mountActivity } from './activities.js';
import { cognitionGames, pictures } from './cognition-content.js';
import { mountCognitionSort } from './cognition-sort.js';
import { icon } from './icons.js';
import { mountSpeechSequence } from './speech-sequence.js';

export { cognitionGames } from './cognition-content.js';

const answerRight = 'Жарайсың! Дұрыс жауап!';
const answerWrong = 'Қайта ойланып көр!';
const memorySeconds = 25;

function picture(id) {
  const item = pictures[id];
  const visual = item.shape
    ? `<span class="cognition-drawing cognition-drawing--${id}" aria-hidden="true"><i></i><b></b></span>`
    : `<img src="${item.image}" alt="" width="112" height="112" decoding="async" draggable="false">`;
  return `<span class="cognition-picture">${visual}</span><span class="cognition-object-name">${item.name}</span>`;
}

function displayPictures(ids) {
  return `<ul class="cognition-display" aria-label="Көріністегі суреттер">${ids.map(id =>
    `<li class="cognition-tile">${picture(id)}</li>`).join('')}</ul>`;
}

function choice(value, content, tone, done, pressed) {
  return `<button type="button" class="cognition-pick" data-cognition-choice="${value}"
    data-tone="${tone}" ${done ? 'aria-disabled="true"' : ''} ${pressed === undefined ? '' : `aria-pressed="${pressed}"`}>
    ${content}${tone === 'right' ? `<span class="cognition-pick-check">${icon('check')}</span>` : ''}</button>`;
}

function storyQuestions() {
  return `<div class="cognition-reflect" tabindex="-1" data-cognition-focus="reflection">
    <h3>Оқиғаны айтып бер</h3>
    <ul><li>Не бірінші болды?</li><li>Одан кейін не болды?</li><li>Соңында не болды?</li></ul>
  </div>`;
}

function setupMemory(active) {
  active.started = true;
  active.remaining = memorySeconds * 1000;
}

export function mountCognition(panel, variant, actions) {
  const game = cognitionGames.find(entry => entry.id === variant);
  if (!game) return mountActivity(panel, 'cognition', actions);

  let position = 0;
  let ended = false;
  let timer;
  let disposeRound;
  const newState = () => game.rounds.map(() => ({ done: false, choices: new Set() }));
  let states = newState();

  function cancelRound() {
    clearInterval(timer);
    timer = undefined;
    const current = states[position];
    if (current.deadline) {
      current.remaining = Math.max(0, current.deadline - Date.now());
      current.deadline = undefined;
    }
    disposeRound?.();
    disposeRound = undefined;
  }

  function showCountdown(state) {
    const time = panel.querySelector('[data-cognition-seconds]');
    const bar = panel.querySelector('[data-cognition-clockbar]');
    const status = panel.querySelector('.cognition-feedback');
    state.deadline = Date.now() + state.remaining;
    if (!state.message) status.textContent = 'Суреттерді есте сақта.';

    function tick() {
      const seconds = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
      if (!seconds) {
        clearInterval(timer);
        timer = undefined;
        state.deadline = undefined;
        state.revealed = true;
        state.message = 'Уақыт аяқталды. Жоғалған суретті таңда.';
        draw('question');
        return;
      }
      time.textContent = String(seconds);
      bar.value = seconds;
    }

    timer = setInterval(tick, 100);
    tick();
  }

  function drawMissing(host, round, state) {
    if (game.id === 'memory' && !state.started) {
      host.innerHTML = `<p class="cognition-prompt">Суреттерді есте сақтауға 25 секунд беріледі.</p>
        <button class="button primary" data-cognition-action="start" type="button">${icon('play')} Бастау</button>`;
      return;
    }
    if (!state.revealed) {
      host.innerHTML = `
        <p class="cognition-prompt">Суреттерге мұқият қарап, есіңе сақта.</p>
        ${game.id === 'memory' ? `<div class="cognition-clock">
          <progress max="${memorySeconds}" value="${memorySeconds}" data-cognition-clockbar aria-label="Қалған уақыт"></progress>
          <span role="timer"><strong data-cognition-seconds>${memorySeconds}</strong> сек</span>
        </div>` : ''}
        ${displayPictures(round.items)}
        ${game.id === 'missing' ? `<button class="button primary" data-cognition-action="reveal" type="button">Дайынмын ${icon('arrow')}</button>` : ''}`;
      if (game.id === 'memory') showCountdown(state);
      return;
    }
    host.innerHTML = `${displayPictures(round.items.filter(item => item !== round.answer))}
      <h3 class="cognition-question" tabindex="-1" data-cognition-focus="question">${round.question}</h3>
      <div class="cognition-choices" role="group" aria-label="Жауап нұсқалары">${round.choices.map(item => choice(item, picture(item),
        state.done && item === round.answer ? 'right' : state.wrong === item ? 'wrong' : '', state.done)).join('')}</div>`;
  }

  function drawClothes(host, round, state) {
    host.innerHTML = `
      <div class="cognition-weather cognition-weather--${round.id}" aria-hidden="true">${round.weather}</div>
      <h3 class="cognition-question">${round.question}</h3>
      <p class="cognition-prompt">Сәйкес үш киімді таңдап, жауабыңды тексер.</p>
      <div class="cognition-choices" role="group" aria-label="Киімдердің суреттері">${round.items.map(item => choice(item, picture(item),
        state.done && state.choices.has(item) ? 'right' : '', state.done, state.choices.has(item))).join('')}</div>
      <button type="button" class="button primary" data-cognition-action="check-clothes" ${state.done ? 'hidden' : ''}>${icon('check')} Тексеру</button>`;
  }

  function drawError(host, round, state) {
    host.innerHTML = `
      <figure class="cognition-error-picture">
        <img src="${round.image}" alt="${round.alt}" width="680" height="420" decoding="async">
        <figcaption>«${round.text}»</figcaption>
      </figure>
      <h3 class="cognition-question">${round.question}</h3>
      <div class="cognition-text-choices" role="group" aria-label="Жауап нұсқалары">${round.choices.map((text, value) => choice(value, text,
        state.done && value === round.answer ? 'right' : state.wrong === String(value) ? 'wrong' : '', state.done)).join('')}</div>`;
  }

  function drawOrder(host, round, state) {
    if (state.done) {
      host.innerHTML = `<ol class="cognition-story-images" aria-label="Оқиғаның дұрыс реті">${round.cards.map(card =>
        `<li><img src="${card.image}" alt="" width="480" height="320" decoding="async"><span>${card.alt}</span></li>`).join('')}</ol>
        ${storyQuestions()}`;
      return;
    }
    disposeRound = mountSpeechSequence(host, {
      cards: round.cards,
      speak: () => {},
      instruction: 'Суреттерді оқиға ретімен орналастыр. Суретті сүйреп апар немесе екі суретті кезекпен бас.',
      hint: answerWrong,
      praise: answerRight,
      onComplete: () => check(true, 'reflection'),
    });
    host.querySelector('[data-sequence-action="listen"]').hidden = true;
  }

  function finishScreen() {
    const points = states.filter(entry => entry.done).length;
    panel.innerHTML = `
      <section class="cognition-result" aria-labelledby="cognition-result-title">
        <span class="cognition-medal" aria-hidden="true">${icon('star')}</span>
        <h2 id="cognition-result-title" tabindex="-1">Жарайсың! Сен барлық тапсырманы орындадың!</h2>
        <p class="cognition-result-points">${points} / ${states.length} ұпай</p>
        <div class="cognition-result-actions">
          <button class="button secondary" type="button" data-cognition-action="previous">${icon('back')} Алдыңғы тапсырма</button>
          <button class="button primary" type="button" data-cognition-action="restart">${icon('repeat')} Қайта ойнау</button>
        </div>
      </section>`;
    panel.querySelector('#cognition-result-title').focus({ preventScroll: true });
  }

  function draw(focus) {
    cancelRound();
    if (ended) {
      finishScreen();
      return;
    }
    const round = game.rounds[position];
    const state = states[position];
    panel.innerHTML = `
      <section class="cognition-game" aria-labelledby="cognition-task-title">
        <header class="cognition-task-header">
          <h2 id="cognition-task-title" tabindex="-1" data-cognition-focus="round">${round.title}</h2>
          <span class="cognition-count">Тапсырма ${position + 1} / ${game.rounds.length}</span>
        </header>
        <div data-cognition-body></div>
        <p class="cognition-feedback" role="status" aria-atomic="true" data-tone="${state.done ? 'right' : state.message === answerWrong ? 'wrong' : ''}">${state.message || ''}</p>
        <nav class="cognition-navigation" aria-label="Тапсырмалар арасында өту">
          <button class="button secondary" type="button" data-cognition-action="previous" ${position === 0 ? 'disabled' : ''}>${icon('back')} Алдыңғы</button>
          <button class="button primary" type="button" data-cognition-action="next" ${state.done ? '' : 'disabled'}>
            ${position === game.rounds.length - 1 ? 'Нәтижені көру' : 'Келесі'} ${icon('arrow')}</button>
        </nav>
      </section>`;
    const body = panel.querySelector('[data-cognition-body]');
    if (game.id === 'missing' || game.id === 'memory') drawMissing(body, round, state);
    else if (game.id === 'sort') disposeRound = mountCognitionSort(body, round, state, { picture, check });
    else if (game.id === 'clothes') drawClothes(body, round, state);
    else if (game.id === 'error') drawError(body, round, state);
    else if (game.id === 'order') drawOrder(body, round, state);

    if (focus === 'next') panel.querySelector('[data-cognition-action="next"]').focus({ preventScroll: true });
    else if (focus) panel.querySelector(`[data-cognition-focus="${focus}"]`)?.focus({ preventScroll: true });
  }

  function check(correct, focus = 'next') {
    const state = states[position];
    if (state.done) return;
    state.message = correct ? answerRight : answerWrong;
    if (correct) {
      state.done = true;
      const round = game.rounds[position];
      actions.award(`cognition:${game.id}-${round.id}`, `${game.title}. ${round.title}`);
      draw(focus);
      return;
    }
    const feedback = panel.querySelector('.cognition-feedback');
    feedback.dataset.tone = 'wrong';
    feedback.textContent = answerWrong;
  }

  function choose(button, state, round) {
    if (state.done) return;
    const selected = button.dataset.cognitionChoice;
    if (game.id === 'clothes') {
      if (state.choices.has(selected)) state.choices.delete(selected);
      else state.choices.add(selected);
      button.setAttribute('aria-pressed', String(state.choices.has(selected)));
      return;
    }
    panel.querySelector('[data-cognition-choice][data-tone="wrong"]')?.removeAttribute('data-tone');
    const correct = selected === String(round.answer);
    state.wrong = correct ? undefined : selected;
    if (!correct) button.dataset.tone = 'wrong';
    check(correct);
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || button.disabled || !panel.contains(button)) return;
    const round = game.rounds[position];
    const state = states[position];
    if (button.hasAttribute('data-cognition-choice')) {
      choose(button, state, round);
      return;
    }

    const action = button.dataset.cognitionAction;
    if (action === 'start' && !state.started) {
      setupMemory(state);
      draw('round');
    } else if (action === 'reveal' && !state.revealed) {
      state.revealed = true;
      draw('question');
    } else if (action === 'check-clothes') {
      check(state.choices.size === round.answers.length && round.answers.every(item => state.choices.has(item)));
    } else if (action === 'previous') {
      cancelRound();
      if (ended) ended = false;
      else position = Math.max(0, position - 1);
      draw('round');
    } else if (action === 'next' && state.done) {
      cancelRound();
      if (position === game.rounds.length - 1) ended = true;
      else position += 1;
      draw(ended ? undefined : 'round');
    } else if (action === 'restart') {
      cancelRound();
      ended = false;
      position = 0;
      states = newState();
      draw('round');
    }
  }

  panel.addEventListener('click', onClick);
  draw();
  return () => {
    cancelRound();
    panel.removeEventListener('click', onClick);
  };
}

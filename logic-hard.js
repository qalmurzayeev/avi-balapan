import { icon } from './icons.js';

const objects = {
  apple: ['Алма', 'apple.webp'], pear: ['Алмұрт', 'pear.webp'], banana: ['Банан', '', '🍌'],
  elephant: ['Піл', '', '🐘'], rabbit: ['Қоян', '', '🐇'], cat: ['Мысық', 'cat.webp'],
  bear: ['Аю', '', '🐻'], carrot: ['Сәбіз', 'carrot.webp'], honey: ['Бал құмырасы', '', '🍯'],
  house: ['Үй', '', '🏠'], melon: ['Қарбыз', '', '🍉'], book: ['Кітап', '', '📕'],
  balloon: ['Шар', '', '🎈'], pumpkin: ['Асқабақ'], apples: ['Екі алма', 'apple.webp'],
  red: ['Қызыл'], blue: ['Көк'], green: ['Жасыл'], circle: ['Дөңгелек'], triangle: ['Үшбұрыш'], square: ['Шаршы'],
};

const mazes = [
  {
    id: 'rabbit', name: 'Қоянға сәбізге жетуге көмектес', actor: 'rabbit', target: 'carrot',
    rows: ['#######E#', '#...#...#', '###.###.#', '#.#.....#', '#.#####.#', '#...#...#', '#.#.#.###', '#.#.....#', '#S#######'],
  },
  {
    id: 'bear', name: 'Аюға балға жетуге көмектес', actor: 'bear', target: 'honey',
    rows: ['#########', 'S.#.....#', '#.R.#.T##', '#.#.#...#', '#.#T#R#.#', '#.#.....#', '#.R.#T#.#', '#...#...E', '#########'],
  },
  {
    id: 'cat', name: 'Мысықты үйіне жеткіз', actor: 'cat', target: 'house',
    rows: ['#########', '#.#.....E', '#.###.#.#', '#.....#.#', '#######.#', '#.....#.#', '#.###.#.#', 'S...#...#', '#########'],
  },
];

const weights = [
  { id: 'animals', name: 'Қай жануар ауыр?', items: ['elephant', 'rabbit'], heavy: 0, answer: 0 },
  { id: 'fruit', name: 'Қай жеміс ауыр?', items: ['apple', 'melon'], heavy: 1, answer: 1 },
  { id: 'light', name: 'Қай зат жеңіл?', items: ['book', 'balloon'], heavy: 0, answer: 1 },
  { id: 'pumpkin', name: 'Қайсысының салмағы ауыр?', items: ['apples', 'pumpkin'], heavy: 1, answer: 1 },
];

const sudokus = [
  { id: 'fruit', name: 'Жемістер судокусы', items: ['apple', 'pear', 'banana'], order: [0, 1, 2, 1, 2, 0, 2, 0], answer: 1 },
  { id: 'colors', name: 'Түстер судокусы', items: ['red', 'blue', 'green'], order: [0, 1, 2, 2, 0, 1, 1, 2], answer: 0 },
  { id: 'shapes', name: 'Пішіндер судокусы', items: ['circle', 'triangle', 'square'], order: [0, 1, 2, 2, 0, 1, 1, 2], answer: 0 },
];

const directions = [
  { id: 'up', key: 'ArrowUp', label: 'Жоғары', row: -1, col: 0 },
  { id: 'left', key: 'ArrowLeft', label: 'Солға', row: 0, col: -1 },
  { id: 'down', key: 'ArrowDown', label: 'Төмен', row: 1, col: 0 },
  { id: 'right', key: 'ArrowRight', label: 'Оңға', row: 0, col: 1 },
];

function visual(id) {
  const [, image, symbol] = objects[id];
  if (image) {
    const art = `<img src="./assets/words/objects/${image}" alt="" draggable="false">`;
    return `<span class="logic-hard-object logic-hard-object--${id}" aria-hidden="true">${id === 'apples' ? art + art : art}</span>`;
  }
  return `<span class="logic-hard-object logic-hard-object--${id}" aria-hidden="true">${symbol ?? ''}</span>`;
}

function choices(items) {
  return `<div class="logic-hard-choices" role="group" aria-label="Жауап нұсқалары">${items.map((id, index) =>
    `<button type="button" class="logic-hard-choice" data-hard-choice="${index}">${visual(id)}<span>${objects[id][0]}</span></button>`).join('')}</div>`;
}

function setChoice(button, correct) {
  button.dataset.result = correct ? 'correct' : 'hint';
  button.querySelector('.logic-hard-choice-mark')?.remove();
  button.insertAdjacentHTML('beforeend', `<span class="logic-hard-choice-mark" aria-hidden="true">${correct ? icon('check') : '!'}</span>`);
}

function findCell(rows, marker) {
  const row = rows.findIndex(line => line.includes(marker));
  return { row, col: rows[row].indexOf(marker) };
}

function mountMaze(stage, round, { signal, win, feedback }) {
  const start = findCell(round.rows, 'S');
  const end = findCell(round.rows, 'E');
  const deadEnd = 'Бұл жол тұйық! Басқа жолды байқап көр';
  let position = start;
  let finished = false;
  let pointer;
  const walkable = ({ row, col }) => '.SE'.includes(round.rows[row]?.[col] ?? ' ');

  stage.innerHTML = `<div class="logic-maze" aria-label="${round.name}">
    <div class="logic-maze-board" tabindex="0" role="group" aria-label="Лабиринт. Бағыт пернелерін қолдан."
      aria-describedby="logic-maze-end" style="--maze-size:${round.rows.length}">
      ${round.rows.flatMap((line, row) => [...line].map((cell, col) => `<span class="logic-maze-cell"
        data-cell-kind="${cell}" data-maze-row="${row}" data-maze-col="${col}" aria-hidden="true">${
          cell === 'E' ? visual(round.target) : cell === 'R' ? '🪨' : cell === 'T' ? '🌲' : ''}</span>`)).join('')}
      <span class="logic-maze-actor">${visual(round.actor)}</span>
    </div>
    <p class="sr-only" id="logic-maze-end">Мәре ${end.row + 1}-қатарда, ${end.col + 1}-бағанда. Сары жолмен жүр.</p>
    <p class="sr-only" data-maze-position role="status" aria-atomic="true"></p>
    <div class="logic-maze-controls" role="group" aria-label="Қозғалыс бағыттары">
      ${directions.map(direction => `<button class="button secondary" type="button" data-maze-direction="${direction.id}"
        aria-label="${direction.label}" title="${direction.label}">${icon('arrow')}<span>${direction.label}</span></button>`).join('')}
    </div>
  </div>`;

  const board = stage.querySelector('.logic-maze-board');
  const actor = stage.querySelector('.logic-maze-actor');
  const positionText = stage.querySelector('[data-maze-position]');
  const cellAt = ({ row, col }) => board.querySelector(`[data-maze-row="${row}"][data-maze-col="${col}"]`);
  const offset = (origin, direction) => ({ row: origin.row + direction.row, col: origin.col + direction.col });

  function paintPosition() {
    actor.style.setProperty('--maze-row', position.row);
    actor.style.setProperty('--maze-col', position.col);
    board.querySelector('[data-maze-active]')?.removeAttribute('data-maze-active');
    cellAt(position).setAttribute('data-maze-active', '');
    positionText.textContent = `${objects[round.actor][0]} ${position.row + 1}-қатарда, ${position.col + 1}-бағанда.`;
  }

  function move(next) {
    if (finished) return;
    if (!walkable(next)) {
      feedback(deadEnd, 'hint');
      return;
    }
    position = next;
    paintPosition();
    if (position.row === end.row && position.col === end.col) {
      finished = true;
      board.dataset.mazeFinish = '';
      for (const button of stage.querySelectorAll('[data-maze-direction]')) button.disabled = true;
      win('Жарайсың! Мәреге жеттің!');
      return;
    }
    const hasExit = directions.filter(direction => walkable(offset(position, direction))).length > 1;
    feedback(hasExit ? '' : deadEnd, hasExit ? '' : 'hint');
  }

  function startPointer(event) {
    if (finished || pointer !== undefined || event.button > 0 || !event.target.closest('[data-maze-active]')) return;
    event.preventDefault();
    pointer = event.pointerId;
    board.setPointerCapture(pointer);
  }

  function movePointer(event) {
    if (pointer !== event.pointerId) return;
    const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-maze-row]');
    if (!cell || !board.contains(cell)) return;
    const next = { row: Number(cell.dataset.mazeRow), col: Number(cell.dataset.mazeCol) };
    if (Math.abs(next.row - position.row) + Math.abs(next.col - position.col) === 1) move(next);
  }

  function endPointer(event) {
    if (pointer !== event.pointerId) return;
    if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
    pointer = undefined;
  }

  stage.addEventListener('click', event => {
    const direction = directions.find(item => item.id === event.target.closest('[data-maze-direction]')?.dataset.mazeDirection);
    if (direction) move(offset(position, direction));
  }, { signal });
  stage.addEventListener('keydown', event => {
    const direction = directions.find(item => item.key === event.key);
    if (!direction) return;
    event.preventDefault();
    move(offset(position, direction));
  }, { signal });
  board.addEventListener('pointerdown', startPointer, { signal });
  board.addEventListener('pointermove', movePointer, { signal });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) board.addEventListener(type, endPointer, { signal });
  paintPosition();
}

function mountWeight(stage, round, { signal, win, feedback }) {
  const [left, right] = round.items.map(id => objects[id][0].toLocaleLowerCase('kk'));
  const side = round.heavy === 0 ? 'Сол' : 'Оң';
  stage.innerHTML = `<div class="logic-balance" data-heavy-side="${round.heavy}" role="img"
    aria-label="Сол жақта ${left}, оң жақта ${right}. ${side} табақ төмен түскен.">
    <span class="logic-balance-base" aria-hidden="true"></span>
    <span class="logic-balance-pillar" aria-hidden="true"></span>
    <span class="logic-balance-arm" aria-hidden="true"></span>
    <span class="logic-balance-axle" aria-hidden="true"></span>
    ${round.items.map((id, index) => `<span class="logic-balance-pan logic-balance-pan--${index}" aria-hidden="true">${visual(id)}</span>`).join('')}
    <span class="logic-balance-success" aria-hidden="true" hidden>${icon('check')}</span>
  </div>${choices(round.items)}`;
  bindChoices(stage, round.answer, signal, {
    wrong: () => feedback('Таразыға мұқият қара!', 'hint'),
    correct: () => {
      stage.querySelector('.logic-balance-success').hidden = false;
      win('Керемет! Заттардың салмағын дұрыс салыстырдың!');
    },
  });
}

function mountSudoku(stage, round, { signal, win, feedback }) {
  const coordinates = [0, 1, 2];
  const isColors = round.id === 'colors';
  const tile = (id) => `${visual(id)}<span class="${isColors ? 'logic-sudoku-color-name' : 'sr-only'}">${objects[id][0]}</span>`;
  stage.innerHTML = `<table class="logic-sudoku" aria-label="${round.name}"><tbody>
    ${coordinates.map(row => `<tr>${coordinates.map(col => {
      const index = row * 3 + col;
      return index === 8 ? '<td class="logic-sudoku-empty"><span aria-hidden="true">?</span><span class="sr-only">Бос ұяшық</span></td>'
        : `<td>${tile(round.items[round.order[index]])}</td>`;
    }).join('')}</tr>`).join('')}
  </tbody></table>${choices(round.items)}`;
  bindChoices(stage, round.answer, signal, {
    wrong: () => feedback('Әр қатар мен бағанды мұқият тексер!', 'hint'),
    correct: () => {
      const cell = stage.querySelector('.logic-sudoku-empty');
      cell.innerHTML = tile(round.items[round.answer]);
      cell.dataset.result = 'correct';
      win('Жарайсың! Бос ұяшықты дұрыс толтырдың!');
    },
  });
}

function bindChoices(stage, answer, signal, { correct, wrong }) {
  let solved = false;
  stage.addEventListener('click', event => {
    const button = event.target.closest('[data-hard-choice]');
    if (!button || solved) return;
    for (const choice of stage.querySelectorAll('[data-hard-choice]')) {
      choice.removeAttribute('data-result');
      choice.querySelector('.logic-hard-choice-mark')?.remove();
    }
    solved = Number(button.dataset.hardChoice) === answer;
    setChoice(button, solved);
    if (solved) {
      for (const choice of stage.querySelectorAll('[data-hard-choice]')) choice.disabled = true;
      correct();
    } else {
      wrong();
    }
  }, { signal });
}

const games = {
  maze: { title: 'Дұрыс жолды тап', rounds: mazes, mount: mountMaze,
    instruction: 'Бағыт батырмаларын бас немесе кейіпкерді саусағыңмен жүргіз.' },
  weight: { title: 'Қайсысы ауыр?', rounds: weights, mount: mountWeight,
    instruction: 'Таразыға қара. Төмен түскен табақтағы зат ауыр.' },
  sudoku: { title: 'Суретті судоку', rounds: sudokus, mount: mountSudoku,
    instruction: 'Әр қатар мен бағанда сурет қайталанбауы керек. Бос ұяшыққа керек суретті таңда.' },
};

export function mountLogicHard(panel, task, { award }) {
  const game = games[task];
  if (!game) return () => {};
  let index = 0;
  let roundEvents;

  function render(focus = false) {
    roundEvents?.abort();
    roundEvents = new AbortController();
    const { signal } = roundEvents;
    const round = game.rounds[index];
    panel.innerHTML = `<section class="logic-hard" aria-labelledby="logic-hard-title">
      <h2 id="logic-hard-title" tabindex="-1">${game.title}</h2>
      ${round ? `<span class="logic-hard-count">Тапсырма ${index + 1} / ${game.rounds.length}</span>
        <h3 class="logic-hard-round">${round.name}</h3><p class="logic-hard-instruction">${game.instruction}</p>
        <div class="logic-hard-stage"></div>
        <p class="logic-hard-status" role="status" aria-atomic="true"></p>
        <button class="button primary" type="button" data-hard-next hidden>${icon('arrow')} ${index + 1 < game.rounds.length ? 'Келесі тапсырма' : 'Аяқтау'}</button>` : `
        <p class="logic-hard-finish">Тамаша! Барлық тапсырманы орындадың!</p>
        <button class="button secondary" type="button" data-hard-next>${icon('repeat')} Қайта ойнау</button>`}
    </section>`;
    if (focus) panel.querySelector('#logic-hard-title').focus({ preventScroll: true });
    const next = panel.querySelector('[data-hard-next]');
    next.addEventListener('click', () => {
      index = round ? index + 1 : 0;
      render(true);
    }, { signal });
    if (!round) return;

    const status = panel.querySelector('.logic-hard-status');
    function feedback(text, tone) {
      status.textContent = text;
      status.dataset.tone = tone;
    }

    game.mount(panel.querySelector('.logic-hard-stage'), round, {
      signal,
      feedback,
      win(message) {
        const earned = award(`logic:${task}:${round.id}`, round.name);
        feedback(earned ? `${message} Бір жұлдызша алдың!` : message, 'correct');
        next.hidden = false;
        next.focus({ preventScroll: true });
      },
    });
  }

  render();
  return () => roundEvents?.abort();
}

import { icon } from './icons.js';

const partsInstruction = 'Суретке қарап, жетіспейтін бөлікті таңда.';
const sortInstruction = 'Суреттерді тиісті себетке сүйреп апар немесе суретті, содан кейін себетті бас.';
const matchInstruction = 'Суреттерді сәйкес орнына сүйреп апар немесе суретті, содан кейін орнын бас.';
const groups = {
  parts: { name: 'Жетіспейтін бөлікті тап', instruction: partsInstruction, correct: 'Жарайсың! Суретті толықтырдың!' },
  sort: { name: 'Заттарды топтастыр', instruction: sortInstruction, correct: 'Тамаша! Сен заттарды дұрыс топтастырдың!' },
  match: { name: 'Қайсысы қайда жатады?', instruction: matchInstruction, correct: 'Жарайсың! Барлық сәйкестікті дұрыс таптың!' },
};

const parts = [
  {
    title: 'Қоянның суреті', animal: 'rabbit', missing: 'ear',
    incomplete: 'Бір құлағы жетіспейтін ақ қоян', complete: 'Екі құлағы бар ақ қоян',
    choices: [['ear', 'Қоянның құлағы'], ['tail', 'Қоянның құйрығы'], ['paw', 'Қоянның аяғы']],
  },
  {
    title: 'Машинаны толықтыр', animal: 'car', missing: 'wheel',
    incomplete: 'Бір дөңгелегі жетіспейтін қызыл машина', complete: 'Екі дөңгелегі бар қызыл машина',
    choices: [['window', 'Терезе'], ['wheel', 'Дөңгелек'], ['door', 'Есік']],
  },
  {
    title: 'Гүлді толықтыр', animal: 'flower', missing: 'bloom',
    incomplete: 'Күлтесі жетіспейтін гүлдің сабағы мен жапырағы', complete: 'Күлтесі, сабағы және жапырағы бар гүл',
    choices: [['bloom', 'Гүлдің күлтесі'], ['root', 'Тамыры'], ['leaf', 'Жапырағы']],
  },
];

const sorts = [
  {
    title: 'Жемістер мен көкөністер', targets: [['Жемістер'], ['Көкөністер']],
    items: [['Қызанақ', 'tomato', 1], ['Алма', 'apple', 0], ['Сәбіз', 'carrot', 1],
      ['Банан', 'banana', 0], ['Қияр', 'cucumber', 1], ['Алмұрт', 'pear', 0]],
  },
  {
    title: 'Жануарлар мен көліктер', targets: [['Жануарлар'], ['Көліктер']],
    items: [['Ұшақ', 'airplane', 1], ['Ит', 'dog', 0], ['Піл', 'elephant', 0],
      ['Автобус', 'bus', 1], ['Мысық', 'cat', 0], ['Пойыз', 'train', 1]],
  },
  {
    title: 'Киімдер мен аяқ киімдер', targets: [['Киімдер'], ['Аяқ киімдер']],
    items: [['Кроссовка', 'sneaker', 1], ['Шалбар', 'trousers', 0], ['Көйлек', 'dress', 0],
      ['Етік', 'boot', 1], ['Жейде', 'shirt', 0], ['Тәпішке', 'slipper', 1]],
  },
];

const matches = [
  {
    title: 'Жануарлардың мекені',
    targets: [['Ұя', 'nest'], ['Шөл', 'desert'], ['Су', 'water'], ['Апан', 'den']],
    items: [['Балық', 'fish', 2], ['Құс', 'sparrow', 0], ['Аю', 'bear', 3], ['Түйе', 'camel', 1]],
  },
  {
    title: 'Заттар қайда қолданылады?',
    targets: [['Жатын бөлме', 'bed'], ['Кітап сөресі', 'shelf'], ['Жуынатын бөлме', 'bathtub'], ['Ас үй', 'cooking']],
    items: [['Тіс щеткасы', 'toothbrush', 2], ['Қасық', 'spoon', 3], ['Жастық', 'pillow', 0], ['Кітап', 'book', 1]],
  },
  {
    title: 'Кім немен қоректенеді?',
    targets: [['Банан', 'banana'], ['Дән', 'grain'], ['Сәбіз', 'carrot'], ['Ет', 'meat']],
    items: [['Қоян', 'rabbit', 2], ['Маймыл', 'monkey', 0], ['Арыстан', 'lion', 3], ['Құс', 'sparrow', 1]],
  },
];

const existing = new Set(['apple', 'pear', 'carrot', 'cucumber', 'airplane', 'dog', 'bus', 'cat', 'train',
  'trousers', 'dress', 'boot', 'sparrow', 'spoon']);
const illustrations = new Set(['den', 'shelf', 'pillow']);

function objectPicture(id, label = '') {
  if (illustrations.has(id)) return `<span class="logic-medium-vignette logic-medium-vignette--${id}" aria-hidden="true"></span>`;
  const directory = existing.has(id) ? 'words/objects' : 'logic-medium';
  return `<img src="./assets/${directory}/${id}.webp" alt="${label}" width="144" height="144" draggable="false">`;
}

function piece(id) {
  const petals = id === 'bloom' ? Array.from({ length: 8 }, (_, index) => `<i style="--petal-angle:${index * 45}deg"></i>`).join('') : '';
  return `<span class="logic-medium-piece logic-medium-piece--${id}" aria-hidden="true">${petals}</span>`;
}

const drawings = {
  rabbit: `
    <span class="logic-medium-rabbit-tail">${piece('tail')}</span><span class="logic-medium-rabbit-body"></span>
    <span class="logic-medium-rabbit-foot">${piece('paw')}</span><span class="logic-medium-rabbit-ear">${piece('ear')}</span>
    <span class="logic-medium-rabbit-head"><i></i><i></i><b></b></span>`,
  car: `
    <span class="logic-medium-car-roof"></span><span class="logic-medium-car-glass">${piece('window')}</span>
    <span class="logic-medium-car-body"></span><span class="logic-medium-car-door">${piece('door')}</span>
    <span class="logic-medium-car-wheel">${piece('wheel')}</span>`,
  flower: `
    <span class="logic-medium-flower-stem"></span><span class="logic-medium-flower-leaf">${piece('leaf')}</span>
    <span class="logic-medium-flower-leaf logic-medium-flower-leaf--left">${piece('leaf')}</span>`,
};

function mountParts(panel, award) {
  let index = 0;
  let solved = false;
  const game = groups.parts;
  panel.innerHTML = `
    <section class="logic-medium-card">
      <div class="logic-medium-main" data-logic-medium-main></div>
      <div class="logic-medium-footer">
        <p class="logic-medium-status" role="status" aria-atomic="true"></p>
        <button class="button primary" data-logic-medium-next type="button" hidden></button>
      </div>
    </section>`;
  const main = panel.querySelector('[data-logic-medium-main]');
  const status = panel.querySelector('.logic-medium-status');
  const next = panel.querySelector('[data-logic-medium-next]');

  function render(focus = false) {
    const round = parts[index];
    status.textContent = '';
    status.dataset.tone = '';
    next.hidden = true;
    main.innerHTML = `
      <div class="logic-medium-drawing logic-medium-drawing--${round.animal}" role="img" aria-label="${round.incomplete}">
        ${drawings[round.animal]}<span class="logic-medium-slot logic-medium-slot--${round.missing}"></span>
      </div>
      <div class="logic-medium-guide">
        <span class="logic-medium-count">Тапсырма ${index + 1} / ${parts.length}</span>
        <h3 tabindex="-1">${round.title}</h3>
        <p>${game.instruction}</p>
        <div class="logic-medium-parts" role="group" aria-label="Бөлшектер">
          ${round.choices.map(([id, label]) => `<button type="button" class="logic-medium-choice" data-logic-part="${id}">
            ${piece(id)} <span>${label}</span>
          </button>`).join('')}
        </div>
      </div>`;
    if (focus) main.querySelector('h3').focus({ preventScroll: true });
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !panel.contains(button)) return;
    if (button === next && solved) {
      index = (index + 1) % parts.length;
      solved = false;
      render(true);
      return;
    }
    const part = button.dataset.logicPart;
    if (!part || solved) return;
    const round = parts[index];
    solved = part === round.missing;
    for (const option of main.querySelectorAll('[data-logic-part]')) {
      option.dataset.tone = option === button ? (solved ? 'correct' : 'hint') : '';
      option.setAttribute('aria-disabled', String(solved));
    }
    status.textContent = solved ? game.correct : 'Тағы бір рет ойланып көр!';
    status.dataset.tone = solved ? 'correct' : 'hint';
    if (!solved) return;

    const scene = main.querySelector('.logic-medium-drawing');
    scene.setAttribute('aria-label', round.complete);
    scene.dataset.complete = '';
    scene.querySelector('.logic-medium-slot').innerHTML = piece(part);
    const finished = index === parts.length - 1;
    next.hidden = false;
    next.innerHTML = finished ? `${icon('repeat')} Қайта ойнау` : `Келесі тапсырма ${icon('arrow')}`;
    if (finished) award('logic:parts', game.name);
  }

  render();
  panel.addEventListener('click', onClick);
  return () => panel.removeEventListener('click', onClick);
}

function mountPlacement(panel, task, award) {
  const sorting = task === 'sort';
  const rounds = sorting ? sorts : matches;
  const game = groups[task];
  const placed = new Set();
  let index = 0;
  let selected;
  let badZone;
  let source;
  let hovered;
  let pointer;
  panel.innerHTML = `
    <section class="logic-medium-card">
      <div class="logic-medium-placement" data-logic-medium-main></div>
      <div class="logic-medium-footer">
        <p class="logic-medium-status" role="status" aria-atomic="true"></p>
        <button class="button primary" data-logic-medium-next type="button" hidden></button>
      </div>
    </section>`;
  const main = panel.querySelector('[data-logic-medium-main]');
  const status = panel.querySelector('.logic-medium-status');
  const next = panel.querySelector('[data-logic-medium-next]');
  let palette;
  let destinations;

  function renderRound(focus = false) {
    const round = rounds[index];
    status.textContent = '';
    status.dataset.tone = '';
    next.hidden = true;
    main.innerHTML = `
      <div class="logic-medium-round-info">
        <span class="logic-medium-count">Тапсырма ${index + 1} / ${rounds.length}</span>
        <h3 tabindex="-1">${round.title}</h3>
        <p>${game.instruction}</p>
      </div>
      <div class="logic-medium-targets logic-medium-targets--${task}" role="group" aria-label="${sorting ? 'Себеттер' : 'Сәйкес орындар'}"></div>
      <div class="logic-medium-palette" role="group" aria-label="Суреттер"></div>`;
    palette = main.querySelector('.logic-medium-palette');
    destinations = main.querySelector('.logic-medium-targets');
    renderOptions();
    if (focus) main.querySelector('h3').focus({ preventScroll: true });
  }

  function renderOptions(focusItem) {
    const { items, targets } = rounds[index];
    destinations.innerHTML = targets.map(([label, image], zone) => {
      const contents = items.filter((item, key) => placed.has(key) && item[2] === zone);
      const visuals = contents.map(([placedLabel, placedImage]) => objectPicture(placedImage, placedLabel)).join('');
      const done = placed.size === items.length || (!sorting && contents.length > 0);
      const names = contents.map(item => item[0]).join(', ');
      return `<button type="button" class="logic-medium-target" data-logic-zone="${zone}" aria-disabled="${done}"
          aria-label="${label}${names ? `. Орналасты: ${names}` : ''}" data-tone="${badZone === zone ? 'hint' : contents.length ? 'correct' : ''}">
        ${image ? objectPicture(image) : '<span class="logic-medium-basket" aria-hidden="true"></span>'}
        <strong>${label}</strong>
        ${contents.length ? `<span class="logic-medium-placed">${visuals}${icon('check')}</span>` : ''}
      </button>`;
    }).join('');
    palette.hidden = placed.size === items.length;
    palette.innerHTML = items.map(([label, image], key) => placed.has(key) ? '' : `
      <button type="button" class="logic-medium-token" data-logic-token="${key}" draggable="true" aria-pressed="${selected === key}">
        ${objectPicture(image)} <span>${label}</span><i class="logic-medium-grip" aria-hidden="true"></i>
      </button>`).join('');
    if (focusItem !== undefined) {
      (palette.querySelector(`[data-logic-token="${focusItem}"]`) || palette.firstElementChild || next)
        .focus({ preventScroll: true });
    }
  }

  function place(item, zone, focus = false) {
    const round = rounds[index];
    if (placed.has(item) || !round.items[item] || !round.targets[zone]) return;
    const token = round.items[item];
    if (token[2] !== zone) {
      selected = item;
      badZone = zone;
      status.textContent = sorting ? 'Басқа себетті байқап көр.' : 'Басқа орынды байқап көр.';
      status.dataset.tone = 'hint';
      renderOptions(focus ? item : undefined);
      return;
    }
    placed.add(item);
    selected = badZone = undefined;
    const done = placed.size === round.items.length;
    status.textContent = done ? game.correct : 'Дұрыс!';
    status.dataset.tone = 'correct';
    if (done) {
      const finished = index === rounds.length - 1;
      next.hidden = false;
      next.innerHTML = finished ? `${icon('repeat')} Қайта ойнау` : `Келесі тапсырма ${icon('arrow')}`;
      if (finished) award(`logic:${task}`, game.name);
    }
    renderOptions(focus ? item : undefined);
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !panel.contains(button)) return;
    const { logicToken, logicZone } = button.dataset;
    if (button === next) {
      index = (index + 1) % rounds.length;
      selected = badZone = undefined;
      placed.clear();
      renderRound(true);
    } else if (logicToken !== undefined) {
      const item = Number(logicToken);
      selected = selected === item ? undefined : item;
      badZone = undefined;
      status.textContent = selected === undefined ? '' : sorting ? 'Енді себетті таңда.' : 'Енді сәйкес орнын таңда.';
      status.dataset.tone = '';
      renderOptions(item);
    } else if (logicZone !== undefined && button.getAttribute('aria-disabled') !== 'true') {
      if (selected === undefined) {
        status.textContent = 'Алдымен бір суретті таңда.';
        status.dataset.tone = '';
      } else {
        place(selected, Number(logicZone), true);
      }
    }
  }

  function itemOf(element, name) {
    const elementWithData = element?.closest(name === 'token' ? '[data-logic-token]' : '[data-logic-zone]');
    if (!elementWithData || !panel.contains(elementWithData)) return undefined;
    return Number(name === 'token' ? elementWithData.dataset.logicToken : elementWithData.dataset.logicZone);
  }

  function showHover(zone) {
    if (hovered === zone) return;
    destinations.querySelector('[data-drag-over]')?.removeAttribute('data-drag-over');
    hovered = zone;
    destinations.querySelector(`[data-logic-zone="${zone}"]`)?.setAttribute('data-drag-over', '');
  }

  function resetDrag() {
    if (pointer !== undefined && panel.hasPointerCapture(pointer)) panel.releasePointerCapture(pointer);
    pointer = source = undefined;
    palette.querySelector('[data-drag-source]')?.removeAttribute('data-drag-source');
    showHover(undefined);
  }

  function startDrag(item) {
    source = item;
    palette.querySelector(`[data-logic-token="${item}"]`)?.setAttribute('data-drag-source', '');
  }

  function onDragStart(event) {
    const item = itemOf(event.target, 'token');
    if (item === undefined) return;
    startDrag(item);
    event.dataTransfer.setData('text/plain', String(item));
    event.dataTransfer.effectAllowed = 'move';
  }

  function onDragOver(event) {
    const zone = itemOf(event.target, 'zone');
    if (source === undefined || zone === undefined) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    showHover(zone);
  }

  function onDrop(event) {
    const zone = itemOf(event.target, 'zone');
    if (source === undefined || zone === undefined) return;
    event.preventDefault();
    place(source, zone);
    resetDrag();
  }

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' || pointer !== undefined || !event.target.closest('.logic-medium-grip')) return;
    const item = itemOf(event.target, 'token');
    if (item === undefined) return;
    event.preventDefault();
    pointer = event.pointerId;
    startDrag(item);
    panel.setPointerCapture(pointer);
  }

  function onPointerMove(event) {
    if (pointer === event.pointerId) showHover(itemOf(document.elementFromPoint(event.clientX, event.clientY), 'zone'));
  }

  function onPointerEnd(event) {
    if (pointer !== event.pointerId) return;
    const zone = itemOf(document.elementFromPoint(event.clientX, event.clientY), 'zone');
    if (event.type === 'pointerup' && zone !== undefined) place(source, zone);
    resetDrag();
  }

  const handlers = {
    click: onClick, dragstart: onDragStart, dragover: onDragOver, dragend: resetDrag, drop: onDrop,
    pointerdown: onPointerDown, pointermove: onPointerMove, pointerup: onPointerEnd, pointercancel: onPointerEnd,
  };
  renderRound();
  for (const [event, handler] of Object.entries(handlers)) panel.addEventListener(event, handler);
  return () => {
    resetDrag();
    for (const [event, handler] of Object.entries(handlers)) panel.removeEventListener(event, handler);
  };
}

export function mountLogicMedium(panel, task, { award }) {
  if (!Object.hasOwn(groups, task)) return () => {};
  return task === 'parts' ? mountParts(panel, award) : mountPlacement(panel, task, award);
}

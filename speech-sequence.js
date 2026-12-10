import { icon } from './icons.js';

const defaultHint = 'Алдымен не болғанын есіңе түсір. Суреттердің ретін тағы бір қарап шық.';
const defaultPraise = 'Жарайсың! Оқиғаны дұрыс реттедің.';

function shuffle(count) {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  if (order.every((item, index) => item === index)) order.push(order.shift());
  return order;
}

export function mountSpeechSequence(panel, {
  cards, speak, instruction, onComplete,
  hint = defaultHint, praise = defaultPraise, storyPrompt = '',
}) {
  const order = shuffle(cards.length);
  let solved = false;
  let selected;
  let dragSource;
  let dropTarget;
  let activePointer;

  panel.innerHTML = `
    <div class="speech-sequence">
      <div class="speech-sequence-intro">
        <p>${instruction}</p>
        <button class="icon-button" type="button" data-sequence-action="listen"
          aria-label="Нұсқауды тыңдау" title="Нұсқауды тыңдау">${icon('sound')}</button>
      </div>
      <div class="speech-sequence-done-prompt speech-sequence-intro" hidden>
        <p tabindex="-1">${storyPrompt}</p>
        <button class="icon-button" type="button" data-sequence-action="story"
          aria-label="Әңгімелеу нұсқауын тыңдау" title="Әңгімелеу нұсқауын тыңдау">${icon('sound')}</button>
      </div>
      <ol class="speech-sequence-cards" role="list" aria-label="Оқиға суреттері"></ol>
      <button class="button primary speech-sequence-check" type="button" data-sequence-action="check">
        ${icon('check')} Ретін тексеру
      </button>
      <p class="speech-sequence-status" role="status" aria-atomic="true" tabindex="-1"></p>
    </div>`;

  const list = panel.querySelector('.speech-sequence-cards');
  const status = panel.querySelector('.speech-sequence-status');
  const checkButton = panel.querySelector('[data-sequence-action="check"]');
  const donePrompt = panel.querySelector('.speech-sequence-done-prompt');

  function renderTiles(focusItem) {
    list.innerHTML = order.map((item, position) => {
      const { image, alt, sentence } = cards[item];
      const visual = `<img src="${image}" alt="${alt}" draggable="false" decoding="async" width="480" height="320">`;
      return `<li class="speech-sequence-item" data-sequence-position="${position}" ${solved ? '' : 'draggable="true"'}>
        <span class="speech-sequence-number" aria-label="${position + 1}-орын">${position + 1}</span>
        ${solved ? `<div class="speech-sequence-image">${visual}</div>` : `
          <button type="button" class="speech-sequence-image" aria-pressed="${selected === position}"
            data-sequence-select="${item}">
            ${visual}<span class="speech-sequence-grip" aria-hidden="true"></span>
          </button>`}
        ${solved && sentence ? `<button class="button secondary speech-sequence-example" type="button"
          data-sequence-model="${item}" aria-label="${position + 1}-сурет бойынша үлгіні тыңдау">${icon('sound')} Үлгі</button>` : ''}
      </li>`;
    }).join('');
    if (focusItem !== undefined) {
      list.querySelector(`[data-sequence-select="${focusItem}"]`)?.focus({ preventScroll: true });
    }
  }

  function setStatus(message, tone) {
    status.textContent = message;
    status.dataset.tone = tone;
  }

  function move(from, to) {
    if (from === to || solved) return;
    const [item] = order.splice(from, 1);
    order.splice(to, 0, item);
    selected = undefined;
    renderTiles(item);
    setStatus(`Сурет ${to + 1}-орынға қойылды.`, '');
  }

  function setDrop(position) {
    if (dropTarget === position) return;
    list.querySelector('[data-drop-target]')?.removeAttribute('data-drop-target');
    dropTarget = position;
    list.querySelector(`[data-sequence-position="${position}"]`)?.setAttribute('data-drop-target', '');
  }

  function resetDrag() {
    if (activePointer !== undefined && panel.hasPointerCapture(activePointer)) {
      panel.releasePointerCapture(activePointer);
    }
    activePointer = undefined;
    dragSource = undefined;
    list.querySelector('[data-drag-source]')?.removeAttribute('data-drag-source');
    setDrop(undefined);
  }

  function positionOf(target) {
    const tile = target?.closest('[data-sequence-position]');
    return tile && list.contains(tile) ? Number(tile.dataset.sequencePosition) : undefined;
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !panel.contains(button)) return;
    const { sequenceAction, sequenceModel, sequenceSelect } = button.dataset;
    if (sequenceAction === 'listen') {
      speak(instruction);
    } else if (sequenceAction === 'story') {
      speak(storyPrompt);
    } else if (sequenceModel !== undefined) {
      speak(cards[Number(sequenceModel)].sentence);
    } else if (sequenceAction === 'check' && !solved) {
      if (!order.every((item, position) => item === position)) {
        setStatus(hint, 'hint');
        speak(hint);
        return;
      }
      solved = true;
      const hadCheckFocus = document.activeElement === checkButton;
      resetDrag();
      renderTiles();
      checkButton.hidden = true;
      donePrompt.hidden = !storyPrompt;
      setStatus(praise, 'correct');
      speak(praise);
      onComplete?.();
      if (hadCheckFocus && (document.activeElement === checkButton || document.activeElement === document.body)) {
        (storyPrompt ? donePrompt.querySelector('p') : status).focus({ preventScroll: true });
      }
    } else if (sequenceSelect !== undefined && !solved) {
      const next = positionOf(button);
      if (selected === undefined || selected === next) {
        selected = selected === next ? undefined : next;
        button.setAttribute('aria-pressed', String(selected !== undefined));
        setStatus(selected === undefined ? '' : 'Суретті апаратын орынды бас.', '');
      } else {
        move(selected, next);
      }
    }
  }

  function onDragStart(event) {
    const source = positionOf(event.target);
    if (source === undefined || solved) return;
    dragSource = source;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(source));
    list.querySelector(`[data-sequence-position="${source}"]`).setAttribute('data-drag-source', '');
  }

  function onDragOver(event) {
    const target = positionOf(event.target);
    if (dragSource === undefined || target === undefined) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setDrop(target);
  }

  function onDrop(event) {
    const target = positionOf(event.target);
    if (dragSource === undefined || target === undefined) return;
    event.preventDefault();
    move(dragSource, target);
    resetDrag();
  }

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' || !event.target.closest('.speech-sequence-grip')
      || activePointer !== undefined || solved) return;
    dragSource = positionOf(event.target);
    if (dragSource === undefined) return;
    event.preventDefault();
    activePointer = event.pointerId;
    event.target.closest('[data-sequence-position]').setAttribute('data-drag-source', '');
    panel.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (activePointer !== event.pointerId) return;
    setDrop(positionOf(document.elementFromPoint(event.clientX, event.clientY)));
  }

  function onPointerEnd(event) {
    if (activePointer !== event.pointerId) return;
    const target = positionOf(document.elementFromPoint(event.clientX, event.clientY));
    if (event.type === 'pointerup' && target !== undefined) move(dragSource, target);
    resetDrag();
  }

  const handlers = {
    click: onClick, dragstart: onDragStart, dragover: onDragOver, drop: onDrop, dragend: resetDrag,
    pointerdown: onPointerDown, pointermove: onPointerMove, pointerup: onPointerEnd, pointercancel: onPointerEnd,
  };
  renderTiles();
  for (const [event, handler] of Object.entries(handlers)) panel.addEventListener(event, handler);
  return () => {
    resetDrag();
    for (const [event, handler] of Object.entries(handlers)) panel.removeEventListener(event, handler);
  };
}

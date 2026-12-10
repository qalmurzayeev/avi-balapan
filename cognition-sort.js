import { icon } from './icons.js';

const dragThreshold = 8;

export function mountCognitionSort(panel, round, state, { picture, check }) {
  const displayOrder = [3, 0, 4, 1, 2, 5].map(index => round.items[index]);
  const placements = state.placements ??= new Map();
  let selected;
  let drag;

  function tile(item) {
    return `<button class="cognition-pick cognition-sort-tile" type="button" data-sort-item="${item}"
      ${state.done ? 'disabled' : ''} aria-pressed="${item === selected}">${picture(item)}</button>`;
  }

  function render(focusItem) {
    const pool = displayOrder.filter(item => !placements.has(item));
    panel.innerHTML = `
      <p class="cognition-prompt">Суреттерді топтарға сүйреп апар. Суретті, содан кейін себетті басуға да болады.</p>
      <div class="cognition-sort-board" role="group" aria-label="Суреттер мен топтар">
        <div class="cognition-sort-pool" data-sort-zone="pool" aria-label="Топталмаған суреттер">
          ${pool.length ? pool.map(tile).join('') : '<span>Барлық сурет себеттерде</span>'}
        </div>
        <div class="cognition-sort-groups">${round.groups.map((group, index) => `
          <section class="cognition-sort-group cognition-sort-group--${round.types[index]}" data-sort-zone="${index}">
            <button class="cognition-sort-label" data-sort-place="${index}" type="button" ${state.done ? 'disabled' : ''}>
              <span class="cognition-basket" aria-hidden="true"></span>${group}
            </button>
            <div class="cognition-sort-placed">${displayOrder.filter(item => placements.get(item) === index).map(tile).join('')}</div>
          </section>`).join('')}</div>
        <div class="cognition-sort-actions">
          <button class="button quiet" data-sort-place="pool" type="button" ${selected && placements.has(selected) && !state.done ? '' : 'hidden'}>Суретті кері қайтару</button>
          <button class="button primary" data-sort-check type="button" ${state.done ? 'hidden' : ''}>${icon('check')} Тексеру</button>
        </div>
      </div>`;
    if (focusItem) panel.querySelector(`[data-sort-item="${focusItem}"]`)?.focus({ preventScroll: true });
  }

  function place(item, zone) {
    if (zone === 'pool') placements.delete(item);
    else placements.set(item, Number(zone));
    selected = undefined;
    render(item);
  }

  function markDrop(zone) {
    panel.querySelector('[data-sort-aim]')?.removeAttribute('data-sort-aim');
    if (zone && panel.contains(zone)) zone.setAttribute('data-sort-aim', '');
  }

  function cancelDrag() {
    const active = drag;
    drag = undefined;
    if (active?.pointer !== undefined && panel.hasPointerCapture(active.pointer)) panel.releasePointerCapture(active.pointer);
    active?.ghost?.remove();
    panel.querySelector('[data-sort-dragging]')?.removeAttribute('data-sort-dragging');
    markDrop();
  }

  function targetZone(node) {
    const zone = node?.closest('[data-sort-zone]');
    return zone && panel.contains(zone) ? zone : undefined;
  }

  const handlers = {
    click(event) {
      const button = event.target.closest('button');
      if (!button || state.done) return;
      const { sortItem, sortPlace } = button.dataset;
      if (sortItem) {
        selected = selected === sortItem ? undefined : sortItem;
        render(sortItem);
      } else if (sortPlace !== undefined && selected) {
        place(selected, sortPlace);
      } else if (button.hasAttribute('data-sort-check')) {
        check(round.items.every((item, index) => placements.get(item) === round.answers[index]));
      }
    },
    pointerdown(event) {
      const source = event.target.closest('[data-sort-item]');
      if (!source || event.button !== 0 || !event.isPrimary || drag || state.done) return;
      drag = { item: source.dataset.sortItem, source, pointer: event.pointerId, x: event.clientX, y: event.clientY };
    },
    pointermove(event) {
      if (!drag || event.pointerId !== drag.pointer) return;
      if (!drag.moving) {
        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < dragThreshold) return;
        drag.moving = true;
        drag.source.setAttribute('data-sort-dragging', '');
        panel.setPointerCapture(event.pointerId);
        const ghost = document.createElement('div');
        ghost.className = 'cognition-drag-ghost';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.append(drag.source.querySelector('.cognition-picture').cloneNode(true));
        panel.append(ghost);
        drag.ghost = ghost;
      }
      event.preventDefault();
      drag.ghost.style.left = `${event.clientX}px`;
      drag.ghost.style.top = `${event.clientY}px`;
      markDrop(targetZone(document.elementFromPoint(event.clientX, event.clientY)));
    },
    pointerup(event) {
      if (!drag || event.pointerId !== drag.pointer) return;
      const { item, moving } = drag;
      const zone = targetZone(document.elementFromPoint(event.clientX, event.clientY));
      cancelDrag();
      if (!moving) return;
      if (zone) place(item, zone.dataset.sortZone);
    },
    pointerleave() { if (!drag?.moving) cancelDrag(); },
    pointercancel: cancelDrag,
  };

  render();
  for (const [event, handler] of Object.entries(handlers)) panel.addEventListener(event, handler);
  return () => {
    cancelDrag();
    for (const [event, handler] of Object.entries(handlers)) panel.removeEventListener(event, handler);
  };
}

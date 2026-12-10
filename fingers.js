import { icon } from './icons.js';

export const fingerExercises = [
  { id: 'open-close', name: 'Аш та, жұм', instruction: 'Алақаныңды аш. Саусақтарыңды жұдырық қылып жұм. Үш рет қайтала.',
    start: 'Алақан ашық, саусақтар жазулы', end: 'Саусақтар жұмылып, жұдырық болды' },
  { id: 'finger-steps', name: 'Саусақтар жүреді', instruction: 'Сұқ саусағың мен ортаңғы саусағыңды үстелге қой. Екеуін кезек қозғап, үш қадам жаса.',
    start: 'Сұқ саусақ пен ортаңғы саусақ үстелге тірелді', end: 'Саусақтар кезек қозғалып, алға жылжыды' },
  { id: 'clap', name: 'Шапалақ', instruction: 'Екі алақаныңды бір-біріне жай тигіз. Үш рет шапалақта.',
    start: 'Екі алақан бір-біріне қараған', end: 'Екі алақан жай ғана түйісті' },
  { id: 'rabbit', name: 'Қоян', instruction: 'Жұдырығыңды түй. Сұқ саусағың мен ортаңғы саусағыңды жоғары көтер. Қоянның құлақтары сияқты екеуін жай ғана бүк те, қайта жаз.',
    start: 'Қол жеңіл жұдырық болып тұр', end: 'Сұқ саусақ пен ортаңғы саусақ қоян құлағындай жазылып тұр' },
  { id: 'cup-saucer', name: 'Кесе мен тәрелке', instruction: 'Бір алақаныңды жоғары қаратып, жазып ұста. Екінші қолыңның саусақтарын дөңгелетіп, кесе пішінін жаса. Кесені ашық алақаныңа жайлап қой.',
    start: 'Бір алақан жоғары қараған, екінші қол жанында ашық тұр', end: 'Кесе пішінін жасаған қол ашық алақанның үстіне қойылды' },
  { id: 'mushroom', name: 'Саңырауқұлақ', instruction: 'Бір қолыңды жұдырық қылып, тік ұста. Екінші алақаныңды жаз да, жұдырығыңның үстіне жайлап қой. Алақаның саңырауқұлақтың қалпағы болады.',
    start: 'Екі қол бір-бірінен бөлек тұр', end: 'Жазылған алақан тік жұдырықтың үстінде жатыр' },
  { id: 'ring', name: 'Сақина', instruction: 'Бас бармағың мен сұқ саусағыңның ұшын түйістіріп, сақина жаса. Бас бармағыңды ортаңғы саусаққа, аты жоқ саусаққа, сосын шынашаққа кезек тигіз.',
    start: 'Бас бармақ пен төрт саусақ еркін жазылған', end: 'Бас бармақ пен шынашақ ұштары түйісті' },
  { id: 'cat', name: 'Мысық', instruction: 'Ортаңғы саусағың мен аты жоқ саусағыңды бүк. Екеуін бас бармағыңмен ұстап тұр. Сұқ саусағың мен шынашағыңды көтеріп, мысықтың құлағындай сәл бүк.',
    start: 'Алақан ашық, саусақтар еркін жазылған', end: 'Ортаңғы екі саусақ бүгілген, сұқ саусақ пен шынашақ сәл иіліп жоғары тұр' },
];

const asset = (id, suffix) => `./assets/fingers/${id}${suffix}`;

export function mountFingers(panel, variant, { speak, stopSpeech, award, hasAward }) {
  const index = Math.max(0, fingerExercises.findIndex(item => item.id === variant));
  const exercise = fingerExercises[index];
  const id = `fingers:${exercise.id}`;
  const prev = fingerExercises[index - 1];
  const next = fingerExercises[index + 1];

  panel.innerHTML = `
    <nav class="finger-picker" aria-label="Саусақ жаттығулары">
      ${fingerExercises.map(item => `<a href="#fingers/${item.id}" ${item === exercise ? 'aria-current="page"' : ''}>${item.name}</a>`).join('')}
    </nav>
    <section class="activity-card finger-card" aria-labelledby="finger-title">
      <div class="activity-guide">
        <span class="activity-count">Тапсырма ${index + 1} / ${fingerExercises.length}</span>
        <h2 class="activity-heading" id="finger-title">${exercise.name}</h2>
        <p class="activity-instructions">${exercise.instruction}</p>
        <div class="activity-controls">
          <button class="activity-button activity-button--secondary" type="button" data-finger="listen">${icon('sound')} Тыңдау</button>
          <button class="activity-button activity-button--secondary" type="button" data-finger="replay">${icon('repeat')} Қайталау</button>
          <button class="activity-button activity-button--primary" type="button" data-finger="done" ${hasAward(id) ? 'disabled' : ''}>${hasAward(id) ? 'Орындалды' : 'Мен орындадым'}</button>
        </div>
        <p class="activity-feedback" role="status" aria-atomic="true"></p>
      </div>
      <div class="activity-stage activity-stage--fingers finger-visual">
        <video playsinline muted preload="none" poster="${asset(exercise.id, '-start.webp')}" aria-label="${exercise.name} қол қимылы">
          <source src="${asset(exercise.id, '.mp4')}" type="video/mp4">
        </video>
        <div class="finger-poses">
          <figure><img src="${asset(exercise.id, '-start.webp')}" alt="${exercise.start}" width="480" height="360"><figcaption>Бастапқы қалып</figcaption></figure>
          <figure><img src="${asset(exercise.id, '-end.webp')}" alt="${exercise.end}" width="480" height="360"><figcaption>Соңғы қалып</figcaption></figure>
        </div>
      </div>
    </section>
    <nav class="finger-navigation" aria-label="Көршілес жаттығулар">
      ${prev ? `<a class="button quiet" href="#fingers/${prev.id}">${icon('back')} Алдыңғы</a>` : ''}
      ${next ? `<a class="button secondary" href="#fingers/${next.id}">Келесі жаттығу ${icon('arrow')}</a>` : '<a class="button secondary" href="#awards">Жетістіктерді көру</a>'}
    </nav>`;

  const video = panel.querySelector('video');
  const status = panel.querySelector('[role="status"]');
  let active = true;

  function onClick(event) {
    const button = event.target.closest('[data-finger]');
    if (!button) return;
    if (button.dataset.finger === 'listen') {
      video.pause();
      void speak(exercise.instruction);
    } else if (button.dataset.finger === 'replay') {
      video.currentTime = 0;
      status.textContent = 'Қол қимылына қарап, жайлап қайтала.';
      void video.play().catch(() => {
        if (active) status.textContent = 'Көрсетілім ойнатылмады. Екі қалыптың суретін қарап көр.';
      });
      void speak(exercise.instruction);
    } else if (award(id, exercise.name)) {
      button.disabled = true;
      button.textContent = 'Орындалды';
      status.textContent = 'Жарайсың! Бір жұлдызша алдың.';
      panel.querySelector('.finger-navigation a:last-child').focus({ preventScroll: true });
    }
  }

  panel.addEventListener('click', onClick);
  return () => {
    active = false;
    video.pause();
    stopSpeech();
    panel.removeEventListener('click', onClick);
  };
}

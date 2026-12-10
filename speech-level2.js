import { icon } from './icons.js';
import { mountSpeechSequence } from './speech-sequence.js';

const asset = (name) => `./assets/speech/${name}.webp`;
const matchInstruction = 'Сол жақтан сын есімді таңда. Оған сәйкес келетін зат есімді оң жақтан тап.';
const finishInstruction = 'Суретке қара. Сөйлемді дұрыс сөздермен аяқта.';
const morningInstruction = 'Суреттерді оқиға ретімен қой. Бір суретті сүйреп жылжыт немесе екі суретті кезекпен бас. Сосын тексер.';

const pairs = [
  { adjective: 'Қызыл', cue: '🔴', noun: 'Алма', image: 'apple', phrase: 'Қызыл алма.', hint: 'Қызыл жемісті ізде.' },
  { adjective: 'Үлкен', cue: '●', noun: 'Доп', image: 'ball', phrase: 'Үлкен доп.', hint: 'Ойынға қолданатын дөңгелек затты ізде.' },
  { adjective: 'Әдемі', cue: '✨', noun: 'Гүл', image: 'flower', phrase: 'Әдемі гүл.', hint: 'Күлтелері бар затты ізде.' },
  { adjective: 'Тәтті', cue: '🍬', noun: 'Бал', image: 'honey', phrase: 'Тәтті бал.', hint: 'Ара жасайтын тәтті тағамды ізде.' },
  { adjective: 'Биік', cue: '↑', noun: 'Ағаш', image: 'tree', phrase: 'Биік ағаш.', hint: 'Діңі мен бұтақтары бар затты ізде.' },
];

const sentences = [
  {
    image: 'play', alt: 'Ауладағы бала мен доп',
    stem: 'Бала доппен…', answer: 'ойнап жүр',
    choices: ['ұйықтап жатыр', 'ойнап жүр', 'ұшып жүр'],
    hint: 'Бала қолындағы доппен не істеп жатыр?',
  },
  {
    image: 'read', alt: 'Алдында ашық кітабы бар қыз',
    stem: 'Қыз кітап…', answer: 'оқып отыр',
    choices: ['оқып отыр', 'теуіп жүр', 'ішіп жатыр'],
    hint: 'Қыз кітаптың беттеріне қарап отыр.',
  },
  {
    image: 'drink', alt: 'Тостағанға еңкейген мысық',
    stem: 'Мысық сүт…', answer: 'ішіп жатыр',
    choices: ['оқып отыр', 'суарып жатыр', 'ішіп жатыр'],
    hint: 'Мысық тілімен сүт жалап жатыр.',
  },
  {
    image: 'bake', alt: 'Пештің алдында нан ұстаған әже',
    stem: 'Әже нан…', answer: 'пісіріп жатыр',
    choices: ['ұшып жүр', 'пісіріп жатыр', 'оқып отыр'],
    hint: 'Әже нанды пештен алып жатыр.',
  },
  {
    image: 'fly', alt: 'Аспанда қанатын жайған құс',
    stem: 'Құс аспанда…', answer: 'ұшып жүр',
    choices: ['ұшып жүр', 'нан пісіріп жатыр', 'кітап оқып отыр'],
    hint: 'Құстың қанаттары жайылған.',
  },
];

const morning = [
  { image: asset('morning-1'), alt: 'Төсегінде керіліп отырған бала', sentence: 'Алдымен бала ұйқыдан оянды.' },
  { image: asset('morning-2'), alt: 'Бетін сулап тұрған бала', sentence: 'Содан кейін бала бетін жуды.' },
  { image: asset('morning-3'), alt: 'Тамақ үстелінде отырған бала', sentence: 'Одан кейін бала таңғы ас ішті.' },
  { image: asset('morning-4'), alt: 'Мектептің алдында сөмке асынған бала', sentence: 'Соңында бала мектепке барды.' },
];

function listenButton(action, label) {
  return `<button class="icon-button speech-two-listen" type="button" data-two-action="${action}"
    aria-label="${label}" title="${label}">${icon('sound')}</button>`;
}

function mountMatch(panel, { speak, award }) {
  let selected;
  let wrongNoun;
  const solved = new Set();
  const nounOrder = [2, 4, 3, 0, 1];

  function wordButton(key, kind) {
    const pair = pairs[key];
    const label = pair[kind];
    const visual = kind === 'noun'
      ? `<img src="${asset(`match-${pair.image}`)}" alt="" width="64" height="64">`
      : `<span class="speech-two-word-cue speech-two-word-cue--${pair.image}" aria-hidden="true">${pair.cue}</span>`;
    return `<button type="button" class="speech-two-word" data-two-action="${kind}" data-pair="${key}" aria-label="${label}">
      ${visual}<span>${label}</span><span class="speech-two-word-icon">${icon('sound')}</span>
    </button>`;
  }

  panel.innerHTML = `
    <div class="speech-two-card">
      <div class="speech-two-instructions">
        <p>${matchInstruction}</p>${listenButton('listen', 'Нұсқауды тыңдау')}
      </div>
      <div class="speech-two-match">
        <section class="speech-two-column speech-two-column--adjectives" aria-label="Сын есімдер">
          <h3>Сын есімдер</h3>${pairs.map((_, key) => wordButton(key, 'adjective')).join('')}
        </section>
        <section class="speech-two-column speech-two-column--nouns" aria-label="Зат есімдер">
          <h3>Зат есімдер</h3>${nounOrder.map(key => wordButton(key, 'noun')).join('')}
        </section>
      </div>
      <div class="speech-two-feedback">
        <p class="speech-two-status" role="status" aria-atomic="true"></p>
        <span class="speech-two-progress" aria-label="Табылған жұптар" data-two-progress></span>
      </div>
      <div class="speech-two-completed" aria-label="Құрылған сөз тіркестері" hidden></div>
      <button type="button" class="button secondary" data-two-action="restart" hidden>${icon('repeat')} Қайта ойнау</button>
    </div>`;
  const status = panel.querySelector('.speech-two-status');
  const progress = panel.querySelector('[data-two-progress]');
  const completedList = panel.querySelector('.speech-two-completed');
  const restart = panel.querySelector('[data-two-action="restart"]');
  const words = [...panel.querySelectorAll('.speech-two-word')];

  function update() {
    for (const word of words) {
      const key = Number(word.dataset.pair);
      const kind = word.dataset.twoAction;
      const matched = solved.has(key);
      if (kind === 'adjective') word.setAttribute('aria-pressed', String(selected === key));
      word.dataset.tone = matched ? 'correct' : (kind === 'noun' && wrongNoun === key) ? 'hint' : '';
      word.setAttribute('aria-label', `${pairs[key][kind]}${matched ? ', жұбы табылды' : ''}`);
      word.lastElementChild.innerHTML = icon(matched ? 'check' : 'sound');
    }
    progress.textContent = `${solved.size} / ${pairs.length}`;
    completedList.hidden = !solved.size;
    completedList.innerHTML = [...solved].map(key => `
      <button type="button" class="button secondary" data-two-action="phrase" data-pair="${key}">
        ${icon('sound')} ${pairs[key].phrase.replace(/\.$/, '')}
      </button>`).join('');
    restart.hidden = solved.size !== pairs.length;
  }

  function setStatus(message, tone = '') {
    status.textContent = message;
    status.dataset.tone = tone;
  }

  function onClick(event) {
    const button = event.target.closest('[data-two-action]');
    if (!button || !panel.contains(button)) return;
    const action = button.dataset.twoAction;
    const key = Number(button.dataset.pair);
    const pair = pairs[key];
    if (action === 'listen') {
      speak(matchInstruction);
    } else if (action === 'phrase') {
      speak(pair.phrase);
    } else if (action === 'restart') {
      selected = wrongNoun = undefined;
      solved.clear();
      setStatus('');
      update();
      words[0].focus({ preventScroll: true });
    } else if (action === 'adjective') {
      speak(`${pair.adjective}.`);
      if (solved.has(key)) return;
      selected = selected === key ? undefined : key;
      wrongNoun = undefined;
      setStatus(selected === undefined ? '' : `«${pair.adjective}» сөзіне сәйкес затты таңда.`);
      update();
    } else if (action === 'noun') {
      if (selected === undefined || solved.has(key)) {
        speak(`${pair.noun}.`);
        if (selected === undefined && !solved.size) setStatus('Алдымен сол жақтан сын есімді таңда.');
      } else if (key === selected) {
        solved.add(key);
        selected = wrongNoun = undefined;
        const allDone = solved.size === pairs.length;
        if (allDone) award('speech:match', 'Сөздерді байланыстыр');
        setStatus(`${allDone ? 'Жарайсың! Барлық жұпты таптың. ' : 'Дұрыс! '}${pair.phrase}`, 'correct');
        speak(pair.phrase);
        update();
      } else {
        wrongNoun = key;
        const hint = pairs[selected].hint;
        setStatus(hint, 'hint');
        speak(hint);
        update();
      }
    }
  }

  update();
  panel.addEventListener('click', onClick);
  return () => panel.removeEventListener('click', onClick);
}

function mountFinish(panel, { speak, stopSpeech, award }) {
  let index = 0;
  let solved = false;
  let wrong;
  panel.innerHTML = `
    <div class="speech-two-card">
      <div class="speech-two-instructions">
        <p>${finishInstruction}</p>${listenButton('listen', 'Нұсқауды тыңдау')}
      </div>
      <div class="speech-two-sentence">
        <img class="speech-two-sentence-image" width="720" height="480" decoding="async" alt="">
        <div class="speech-two-sentence-body" data-two-body></div>
      </div>
      <p class="speech-two-status" role="status" aria-atomic="true"></p>
    </div>`;
  const image = panel.querySelector('.speech-two-sentence-image');
  const body = panel.querySelector('[data-two-body]');
  const status = panel.querySelector('.speech-two-status');

  function fullSentence(round) {
    return round.stem.replace('…', ` ${round.answer}.`);
  }

  function render(focusRound = false) {
    const round = sentences[index];
    image.src = asset(`sentence-${round.image}`);
    image.alt = round.alt;
    body.innerHTML = `
      <span class="speech-two-progress">Сөйлем ${index + 1} / ${sentences.length}</span>
      <div class="speech-two-stem">
        <p tabindex="-1" data-two-stem>${solved ? fullSentence(round) : round.stem}</p>
        ${listenButton('stem', solved ? 'Толық сөйлемді тыңдау' : 'Сөйлемнің басын тыңдау')}
      </div>
      <div class="speech-two-choices" role="group" aria-label="Жауап нұсқалары">
        ${round.choices.map((answer, position) => `
          <button type="button" class="button secondary" data-two-action="answer" data-choice="${position}"
            aria-disabled="${solved}" data-tone="${solved && answer === round.answer ? 'correct' : wrong === position ? 'hint' : ''}">
            ${solved && answer === round.answer ? icon('check') : ''}${answer}
          </button>`).join('')}
      </div>
      ${solved ? `<p class="speech-two-repeat">Осы сөйлемді дауыстап қайтала.</p>
        <button class="button primary" type="button" data-two-action="next">${index + 1 === sentences.length
          ? `${icon('repeat')} Қайта ойнау` : `Келесі сөйлем ${icon('arrow')}`}</button>` : ''}`;
    if (focusRound) body.querySelector('[data-two-stem]').focus({ preventScroll: true });
  }

  function setStatus(message, tone = '') {
    status.textContent = message;
    status.dataset.tone = tone;
  }

  function onClick(event) {
    const button = event.target.closest('[data-two-action]');
    if (!button || !panel.contains(button)) return;
    const round = sentences[index];
    const action = button.dataset.twoAction;
    if (action === 'listen') {
      speak(finishInstruction);
    } else if (action === 'stem') {
      speak(solved ? fullSentence(round) : round.stem);
    } else if (action === 'answer' && !solved) {
      const choice = Number(button.dataset.choice);
      if (round.choices[choice] === round.answer) {
        wrong = undefined;
        solved = true;
        if (index + 1 === sentences.length) award('speech:finish', 'Сөйлемді аяқта');
        setStatus(`Жарайсың! ${fullSentence(round)}`, 'correct');
        render();
        body.querySelector(`[data-choice="${choice}"]`).focus({ preventScroll: true });
        speak(fullSentence(round));
      } else {
        wrong = choice;
        for (const option of body.querySelectorAll('[data-choice]')) {
          option.dataset.tone = Number(option.dataset.choice) === wrong ? 'hint' : '';
        }
        setStatus(round.hint, 'hint');
        speak(round.hint);
      }
    } else if (action === 'next' && solved) {
      stopSpeech();
      index = (index + 1) % sentences.length;
      solved = false;
      setStatus('');
      render(true);
    }
  }

  render();
  panel.addEventListener('click', onClick);
  return () => panel.removeEventListener('click', onClick);
}

export function mountSpeechLevelTwo(panel, task, actions) {
  const { speak, stopSpeech, award } = actions;
  let unmount;
  if (task === 'match') unmount = mountMatch(panel, actions);
  else if (task === 'finish') unmount = mountFinish(panel, actions);
  else if (task === 'morning') {
    unmount = mountSpeechSequence(panel, {
      cards: morning, speak, instruction: morningInstruction,
      storyPrompt: 'Әр суретке қарап, бала не істегенін өз сөзіңмен айт.',
      onComplete: () => award('speech:morning', 'Оқиғаны ретімен орналастыр'),
    });
  }
  return () => {
    unmount?.();
    stopSpeech();
  };
}

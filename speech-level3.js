import { icon, illustration } from './icons.js';
import { mountSpeechRecorder } from './speech-recorder.js';
import { mountSpeechSequence } from './speech-sequence.js';

export const speechLevelThreeClips = {
  'speech-picture-guide': 'Суретке мұқият қара. Төрт немесе бес сөйлемнен тұратын шағын әңгіме құрастыр.',
  'speech-picture-who': 'Суретте кімдер бейнеленген?',
  'speech-picture-where': 'Олар қайда жүр?',
  'speech-picture-action': 'Балалар не істеп жатыр?',
  'speech-picture-around': 'Айналада нелер бар?',
  'speech-picture-favorite': 'Саған суреттегі қай әрекет ұнады?',
  'speech-continue-opener': 'Бір күні Айдана далаға серуендеуге шықты. Кенет аспанды қара бұлт торлап, жаңбыр жауа бастады…',
  'speech-continue-action': 'Айдана не істеді?',
  'speech-continue-help': 'Оған кім көмектесті?',
  'speech-story-end': 'Оқиға қалай аяқталды?',
  'speech-compare-guide': 'Екі суретті мұқият қара. Айырмашылықтарын тап та, толық сөйлемдермен айтып бер.',
  'speech-compare-similar': 'Екі сурет несімен ұқсайды?',
  'speech-compare-difference': 'Олардың қандай айырмашылықтары бар?',
  'speech-retell-guide': 'Суреттерді оқиға ретімен орналастыр. Содан кейін оқиғаны өз сөзіңмен айтып бер.',
  'speech-retell-start': 'Оқиғаның басында не болды?',
  'speech-retell-middle': 'Оқиғаның ортасында не өзгерді?',
  'speech-story-praise': 'Жарайсың! Өз ойыңды айтып бердің.',
};

const tasks = {
  picture: {
    title: 'Сурет бойынша әңгіме құрастыр',
    guide: 'speech-picture-guide',
    questions: ['speech-picture-who', 'speech-picture-where', 'speech-picture-action', 'speech-picture-around', 'speech-picture-favorite'],
  },
  continue: {
    title: 'Әңгімені жалғастыр',
    guide: 'speech-continue-opener',
    questions: ['speech-continue-action', 'speech-continue-help', 'speech-story-end'],
  },
  compare: {
    title: 'Суреттерді салыстыр',
    guide: 'speech-compare-guide',
    questions: ['speech-compare-similar', 'speech-compare-difference'],
  },
  retell: {
    title: 'Оқиғаны баянда',
    guide: 'speech-retell-guide',
    questions: ['speech-retell-start', 'speech-retell-middle', 'speech-story-end'],
  },
};

const puppyStory = [
  { image: './assets/speech/puppy-1.webp', alt: 'Көшеде кішкентай күшікке қарап тұрған бала' },
  { image: './assets/speech/puppy-2.webp', alt: 'Күшікке көмектесіп жатқан бала' },
  { image: './assets/speech/puppy-3.webp', alt: 'Күшікпен бірге иесін іздеп жүрген бала' },
  { image: './assets/speech/puppy-4.webp', alt: 'Иесіне қауышқан күшік' },
];

const scene = (file, description) => `<img class="speech-level3-image" src="./assets/speech/${file}.webp" alt="${description}">`;

const pictures = {
  picture: () => scene('park', 'Саябақта балалар ойнап жүр. Бір бала доп теуіп жүр, қыз гүл суарып жатыр, ағашта құстар отыр.'),
  continue: () => scene('rain', 'Серуендеп жүрген Айдананың үстіне қара бұлт үйіріліп, жаңбыр жауа бастады.'),
  compare: () => `<div class="speech-level3-compare">
    <figure>${scene('compare-sunny', 'Күн ашық саябақ. Бала доп ұстап тұр. Ағашта құс, орындықта сөмке бар. Жерде қызыл доп жатыр. Екі бала ойнап жүр.')}<figcaption>Бірінші сурет</figcaption></figure>
    <figure>${scene('compare-rainy', 'Жаңбырлы саябақ. Бала кітап ұстап тұр. Ағашта құс жоқ, орындық бос. Қызыл доп ағаштың түбінде жатыр. Үш бала ойнап жүр.')}<figcaption>Екінші сурет</figcaption></figure>
  </div>`,
};

function speechButton(key, label) {
  return `<button class="button secondary" type="button" data-speech3-clip="${key}">${icon('sound')} ${label}</button>`;
}

export function mountSpeechLevelThree(panel, taskId, { speak, stopSpeech, award, setMusicQuiet }) {
  const task = tasks[taskId];
  if (!task) return () => {};
  const isRetell = taskId === 'retell';
  const isContinuation = taskId === 'continue';
  let recorder;
  let disposeSequence;
  let recording = false;

  panel.innerHTML = `
    <section class="speech-level3 speech-level3--${taskId}" aria-labelledby="speech-level3-title">
      <h2 id="speech-level3-title" tabindex="-1">${task.title}</h2>
      ${isRetell ? '<div data-speech3-sequence></div>' : `
        <div class="speech-level3-scene">${pictures[taskId]()}</div>
        <div class="speech-level3-guide ${isContinuation ? 'speech-level3-guide--opener' : ''}">
          ${isContinuation ? `<blockquote>«${speechLevelThreeClips[task.guide]}»</blockquote>` : `<p>${speechLevelThreeClips[task.guide]}</p>`}
          ${speechButton(task.guide, isContinuation ? 'Оқиғаның басын тыңдау' : 'Нұсқаулықты тыңдау')}
        </div>`}
      <div class="speech-level3-response" ${isRetell ? 'hidden' : ''}>
        <section class="speech-level3-prompts" aria-labelledby="speech-level3-questions">
          <div class="speech-level3-prompt-title">
            <span class="speech-level3-lucky" aria-hidden="true">${illustration('speech')}</span>
            <h3 id="speech-level3-questions" tabindex="-1">Лакидің сұрақтары</h3>
          </div>
          ${taskId === 'compare' ? '<p class="speech-level3-sentence-frame">Бірінші суретте …, ал екінші суретте …</p>' : ''}
          <ul class="speech-level3-questions">
            ${task.questions.map(key => `<li><button type="button" data-speech3-clip="${key}"><span>${speechLevelThreeClips[key]}</span>${icon('sound')}</button></li>`).join('')}
          </ul>
        </section>
        <div data-speech3-recorder></div>
        <p class="speech-level3-praise" role="status" aria-atomic="true"></p>
      </div>
    </section>`;

  const response = panel.querySelector('.speech-level3-response');
  const praise = panel.querySelector('.speech-level3-praise');

  function play(text, button) {
    if (recording || !text) return;
    recorder?.stopPlayback();
    if (!button) return speak(text);
    panel.querySelector('.speech-level3-questions [aria-current]')?.removeAttribute('aria-current');
    if (button.closest('.speech-level3-questions')) button.setAttribute('aria-current', 'step');
    return speak(text);
  }

  function revealResponse() {
    if (recorder) return;
    response.hidden = false;
    recorder = mountSpeechRecorder(panel.querySelector('[data-speech3-recorder]'), {
      stopSpeech,
      setMusicQuiet,
      onBusy(busy) {
        recording = busy;
        for (const button of panel.querySelectorAll('[data-speech3-clip]')) button.disabled = busy;
      },
      onComplete() {
        const earned = award(`speech:${taskId}`, task.title);
        const message = speechLevelThreeClips['speech-story-praise'];
        praise.textContent = earned ? `${message} Бір жұлдызша алдың!` : message;
        void speak(message);
      },
    });
    if (isRetell) response.querySelector('h3').focus();
  }

  function onClick(event) {
    const trigger = event.target.closest('[data-speech3-clip]');
    if (trigger && panel.contains(trigger)) void play(speechLevelThreeClips[trigger.dataset.speech3Clip], trigger);
  }

  if (isRetell) {
    disposeSequence = mountSpeechSequence(panel.querySelector('[data-speech3-sequence]'), {
      cards: puppyStory,
      speak: (text) => play(text),
      instruction: speechLevelThreeClips[task.guide],
      onComplete: revealResponse,
    });
  } else {
    revealResponse();
  }
  panel.addEventListener('click', onClick);

  return () => {
    panel.removeEventListener('click', onClick);
    disposeSequence?.();
    recorder?.cleanup();
    stopSpeech();
  };
}

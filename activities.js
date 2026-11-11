const speechRounds = [
  {
    key: 'apple',
    picture: '🍎',
    word: 'Алма',
    line: 'Алма қызыл.',
  },
  {
    key: 'rabbit',
    picture: '🐇',
    word: 'Қоян',
    line: 'Қоян секіреді.',
  },
  {
    key: 'butterfly',
    picture: '🦋',
    word: 'Көбелек',
    line: 'Көбелек ұшады.',
  },
];

const fingerRounds = [
  {
    key: 'open-close',
    pictures: ['🖐️', '✊'],
    name: 'Аш та, жұм',
    line: 'Алақаныңды аш. Саусақтарыңды жұдырық қылып жұм. Үш рет қайтала.',
  },
  {
    key: 'finger-steps',
    pictures: ['✌️', '👆'],
    name: 'Саусақтар жүреді',
    line: 'Сұқ саусағың мен ортаңғы саусағыңды үстелге қой. Екеуін кезек қозғап, үш қадам жаса.',
  },
  {
    key: 'clap',
    pictures: ['🙌', '👏'],
    name: 'Шапалақ',
    line: 'Екі алақаныңды бір-біріне жай тигіз. Үш рет шапалақта.',
  },
];

const cognitionRounds = [
  {
    key: 'yellow',
    name: 'Сары түсті тап',
    line: 'Қай зат сары түсті? Соны таңда.',
    choices: [['🍋', 'Лимон'], ['🍏', 'Алма'], ['🍓', 'Құлпынай']],
    answer: 0,
  },
  {
    key: 'shape',
    name: 'Дөңгелекті тап',
    line: 'Қай пішін дөңгелек? Соны таңда.',
    choices: [['🔺', 'Үшбұрыш'], ['🟩', 'Шаршы'], ['🔵', 'Дөңгелек']],
    answer: 2,
  },
  {
    key: 'animal',
    name: 'Жануарды тап',
    line: 'Үш суреттің ішінен жануарды таңда.',
    choices: [['🌷', 'Қызғалдақ'], ['🐈', 'Мысық'], ['☂️', 'Қолшатыр']],
    answer: 1,
  },
];

const logicRounds = [
  {
    key: 'alternating',
    name: 'Қатарды жалғастыр',
    line: 'Алма мен алмұрт кезектеседі. Келесі суретті таңда.',
    pattern: [['🍎', 'Алма'], ['🍐', 'Алмұрт'], ['🍎', 'Алма'], ['🍐', 'Алмұрт']],
    choices: [['🍇', 'Жүзім'], ['🍎', 'Алма'], ['🍐', 'Алмұрт']],
    answer: 1,
  },
  {
    key: 'pairs',
    name: 'Жұптарды жалғастыр',
    line: 'Екі гүлден кейін бір жапырақ келеді. Келесі суретті таңда.',
    pattern: [['🌼', 'Гүл'], ['🌼', 'Гүл'], ['🍃', 'Жапырақ'], ['🌼', 'Гүл'], ['🌼', 'Гүл']],
    choices: [['🍃', 'Жапырақ'], ['🌼', 'Гүл'], ['🌱', 'Өскін']],
    answer: 0,
  },
  {
    key: 'sequence',
    name: 'Үш пішінді жалғастыр',
    line: 'Үш пішін бір ретпен қайталанады. Келесі пішінді таңда.',
    pattern: [['🔵', 'Дөңгелек'], ['🔺', 'Үшбұрыш'], ['🟩', 'Шаршы'], ['🔵', 'Дөңгелек']],
    choices: [['🔵', 'Дөңгелек'], ['🟩', 'Шаршы'], ['🔺', 'Үшбұрыш']],
    answer: 2,
  },
];

const roundSets = {
  speech: speechRounds,
  fingers: fingerRounds,
  cognition: cognitionRounds,
  logic: logicRounds,
};

const praise = 'Жарайсың! Сен бүгін өте жақсы жұмыс жасадың!';
const noAction = () => {};

function button(label, action, kind = 'primary', attrs = '') {
  return `<button type="button" class="activity-button activity-button--${kind}" data-activity-action="${action}" ${attrs}>${label}</button>`;
}

function picture(symbol, label) {
  return `<span class="activity-picture" role="img" aria-label="${label}">${symbol}</span>`;
}

function drawCard(panel, { stage, count, name, line, controls, feedback = '', mood = '' }) {
  panel.innerHTML = `
    <div class="activity-card">
      <div class="activity-guide">
        <span class="activity-count">${count}</span>
        <h2 class="activity-heading" tabindex="-1">${name}</h2>
        <p class="activity-instructions">${line}</p>
        <p class="activity-feedback">${feedback}</p>
        <div class="activity-controls">${controls}</div>
      </div>
      <div class="activity-stage activity-stage--${mood}">
        ${stage}
      </div>
    </div>`;
}

function drawFinish(panel, count, starCount) {
  drawCard(panel, {
    stage: picture('🌟', 'Жұлдызша'),
    count,
    name: 'Жарайсың!',
    line: 'Сен бүгін өте жақсы жұмыс жасадың!',
    controls: button('Қайта ойнау', 'restart', 'secondary'),
    feedback: starCount ? `${starCount} жаңа жұлдызша алдың!` : 'Тапсырмалар аяқталды!',
    mood: 'finish',
  });
}

function drawRoundStage(id, round, result) {
  if (id === 'speech') {
    return `<div class="activity-word">${picture(round.picture, round.word)}<strong>${round.word}</strong></div>`;
  }
  if (id === 'fingers') {
    return `<div class="activity-gestures" aria-hidden="true">
      <span>${round.pictures[0]}</span><span class="activity-gesture-arrow">→</span><span>${round.pictures[1]}</span>
    </div>`;
  }

  const pattern = round.pattern ? `<div class="activity-pattern" role="group" aria-label="Үлгі">
    ${round.pattern.map(([symbol, label]) => `<span class="activity-pattern-tile">${picture(symbol, label)}</span>`).join('')}
    <span class="activity-pattern-tile activity-pattern-blank" role="img" aria-label="Келесі пішін">?</span>
  </div>` : '';

  const choices = round.choices.map(([symbol, label], index) => {
    const selected = result?.choice === index;
    const state = selected ? (result.correct ? 'correct' : 'try-again') : '';
    return `<button type="button" class="activity-choice ${state}" data-activity-action="choice" data-choice="${index}"
        aria-label="${label}" aria-disabled="${result?.correct || false}">
      <span aria-hidden="true">${symbol}</span>
    </button>`;
  }).join('');

  return `${pattern}<div class="activity-choices" role="group" aria-label="Жауаптар">${choices}</div>`;
}

function mountRounds(panel, id, { speak, award, effect, announce }) {
  const rounds = roundSets[id];
  let index = 0;
  let result = null;
  let newStars = 0;

  function render(focusHeading = false) {
    const round = rounds[index];
    const count = `Тапсырма ${Math.min(index + 1, rounds.length)} / ${rounds.length}`;
    if (!round) {
      drawFinish(panel, `${rounds.length} / ${rounds.length} орындалды`, newStars);
    } else {
      const isGame = Boolean(round.choices);
      const name = id === 'speech' ? 'Тыңда да, қайтала' : round.name;
      const line = id === 'speech' ? `«${round.word}». Енді сөйлемді айтып көр. «${round.line}»` : round.line;
      const controls = [
        button('Тыңдау', 'listen', 'secondary'),
        result?.correct
          ? button(index === rounds.length - 1 ? 'Аяқтау' : 'Келесі тапсырма', 'next')
          : isGame ? '' : button('Мен орындадым', 'complete'),
      ].join('');

      drawCard(panel, {
        stage: drawRoundStage(id, round, result),
        count,
        name,
        line,
        controls,
        feedback: result?.message,
        mood: id,
      });
    }
    if (focusHeading) panel.querySelector('.activity-heading').focus();
  }

  function complete(round, choice) {
    const earned = award(`${id}:${round.key}`, round.word ?? round.name);
    if (earned) newStars += 1;
    result = { correct: true, choice, message: earned ? 'Жарайсың! Бір жұлдызша алдың.' : 'Жарайсың! Тапсырманы орындадың.' };
    effect();
    render();
    announce(result.message);
    panel.querySelector('[data-activity-action="next"]').focus();
  }

  function onClick(event) {
    const trigger = event.target.closest('[data-activity-action]');
    if (!trigger || !panel.contains(trigger)) return;

    const action = trigger.dataset.activityAction;
    const round = rounds[index];

    if (action === 'restart') {
      index = 0;
      result = null;
      newStars = 0;
      render(true);
    } else if (action === 'next' && result?.correct) {
      index += 1;
      result = null;
      render(true);
      if (index === rounds.length) speak(praise);
    } else if (action === 'listen' && round) {
      speak(id === 'speech' ? `${round.word}. ${round.line}` : round.line);
    } else if (action === 'complete' && round && !result?.correct) {
      complete(round);
    } else if (action === 'choice' && round?.choices && !result?.correct) {
      const choice = Number(trigger.dataset.choice);
      if (choice === round.answer) {
        complete(round, choice);
        return;
      }
      result = { correct: false, choice, message: 'Тағы бір рет байқап көр!' };
      render();
      announce(result.message);
      panel.querySelector(`[data-choice="${choice}"]`).focus();
    }
  }

  render();
  panel.addEventListener('click', onClick);
  return () => panel.removeEventListener('click', onClick);
}

function mountBreathing(panel, { speak, award, effect, announce }) {
  const cycleCount = 3;
  const inhaleTime = 2500;
  const exhaleTime = 3500;
  let phase = 'ready';
  let cycle = 0;
  let timer;
  let starCount = 0;

  function render() {
    if (phase === 'finish') {
      drawFinish(panel, `${cycleCount} / ${cycleCount} орындалды`, starCount);
    } else {
      const running = phase === 'in' || phase === 'out';
      const name = {
        ready: 'Гүлді иіске',
        in: 'Жай дем ал',
        out: 'Баяу дем шығар',
        paused: 'Үзіліс',
        done: 'Үш рет қайталадың!',
      }[phase];
      const line = {
        ready: 'Мұрныңмен жай дем ал. Сосын аузыңмен баяу дем шығар.',
        in: 'Мұрныңмен жай дем ал.',
        out: 'Аузыңмен баяу дем шығар.',
        paused: 'Дайын болғанда жаттығуды жалғастыр.',
        done: 'Дайын болсаң, орындағаныңды белгіле.',
      }[phase];
      const controls = running
        ? button('Үзіліс', 'pause', 'secondary')
        : phase === 'done'
          ? button('Мен орындадым', 'complete')
          : button(phase === 'paused' ? 'Жалғастыру' : 'Бастау', 'start');

      drawCard(panel, {
        stage: `<div class="activity-breath activity-breath--${phase}" style="--inhale:${inhaleTime}ms;--exhale:${exhaleTime}ms" aria-hidden="true">
          <div class="activity-breath-ring"></div><span>🌼</span>
        </div>`,
        count: `Қайталау ${Math.min(cycle + 1, cycleCount)} / ${cycleCount}`,
        name,
        line,
        controls,
        mood: 'breathing',
      });
    }
  }

  function setPhase(nextPhase) {
    const hadControlFocus = panel.querySelector('.activity-controls')?.contains(document.activeElement);
    phase = nextPhase;
    render();
    announce(panel.querySelector('.activity-heading').textContent);
    if (hadControlFocus) panel.querySelector('.activity-controls button').focus();
  }

  function inhale() {
    setPhase('in');
    speak('Жай дем ал.');
    timer = setTimeout(() => {
      setPhase('out');
      speak('Баяу дем шығар.');
      timer = setTimeout(() => {
        cycle += 1;
        if (cycle < cycleCount) {
          inhale();
        } else {
          setPhase('done');
        }
      }, exhaleTime);
    }, inhaleTime);
  }

  function onClick(event) {
    const trigger = event.target.closest('[data-activity-action]');
    if (!trigger || !panel.contains(trigger)) return;

    const action = trigger.dataset.activityAction;
    if (action === 'start' && (phase === 'ready' || phase === 'paused')) {
      inhale();
    } else if (action === 'pause' && (phase === 'in' || phase === 'out')) {
      clearTimeout(timer);
      setPhase('paused');
    } else if (action === 'complete' && phase === 'done') {
      starCount = Number(Boolean(award('breathing:flower', 'Гүлді иіске')));
      effect();
      setPhase('finish');
      speak(praise);
    } else if (action === 'restart' && phase === 'finish') {
      cycle = 0;
      starCount = 0;
      setPhase('ready');
    }
  }

  render();
  panel.addEventListener('click', onClick);
  return () => {
    clearTimeout(timer);
    panel.removeEventListener('click', onClick);
  };
}

export function mountActivity(container, id, { speak = noAction, award = noAction, effect = noAction } = {}) {
  if (id !== 'breathing' && !Object.hasOwn(roundSets, id)) return noAction;

  const panel = document.createElement('div');
  const status = document.createElement('div');
  status.setAttribute('role', 'status');
  status.className = 'activity-announcement';
  container.replaceChildren(panel, status);

  const actions = { speak, award, effect, announce: (message) => { status.textContent = message; } };
  return id === 'breathing' ? mountBreathing(panel, actions) : mountRounds(panel, id, actions);
}

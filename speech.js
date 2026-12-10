import { mountActivity } from './activities.js';
import { mountSpeechLevelTwo } from './speech-level2.js';
import { mountSpeechLevelThree } from './speech-level3.js';

const levels = [
  { number: 1, entry: '#speech', name: 'Тыңда да, қайтала', tasks: [] },
  { number: 2, entry: '#speech/match', name: 'Сөз бен сөйлем', tasks: [
    { id: 'match', title: 'Сөздерді байланыстыр' },
    { id: 'finish', title: 'Сөйлемді аяқта' },
    { id: 'morning', title: 'Оқиғаны ретімен орналастыр' },
  ] },
  { number: 3, entry: '#speech/picture', name: 'Әңгіме құрастыр', tasks: [
    { id: 'picture', title: 'Сурет бойынша әңгіме құрастыр' },
    { id: 'continue', title: 'Әңгімені жалғастыр' },
    { id: 'compare', title: 'Суреттерді салыстыр' },
    { id: 'retell', title: 'Оқиғаны баянда' },
  ] },
];

export function mountSpeech(container, variant, actions) {
  const level = levels.find(entry => entry.tasks.some(task => task.id === variant)) ?? levels[0];
  container.innerHTML = `
    <nav class="speech-levels" aria-label="Сөйлеуді дамыту деңгейлері">
      ${levels.map(item => `<a href="${item.entry}" ${level === item ? 'aria-current="page"' : ''}>
        <span class="speech-level-number">${item.number}-деңгей</span>
        <span>${item.name}</span>
      </a>`).join('')}
    </nav>
    ${level.tasks.length ? `<nav class="speech-tasks" aria-label="${level.number}-деңгей тапсырмалары">
      ${level.tasks.map(task => `<a href="#speech/${task.id}" ${task.id === variant ? 'aria-current="page"' : ''}>${task.title}</a>`).join('')}
    </nav>` : ''}
    <div class="speech-game"></div>`;

  const game = container.querySelector('.speech-game');
  if (level.number === 1) return mountActivity(game, 'speech', actions);
  if (level.number === 2) return mountSpeechLevelTwo(game, variant, actions);
  return mountSpeechLevelThree(game, variant, actions);
}

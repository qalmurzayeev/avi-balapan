import { mountActivity } from './activities.js';
import { mountGameLevels } from './game-levels.js';
import { mountLogicHard } from './logic-hard.js';
import { mountLogicMedium } from './logic-medium.js';

const games = [
  { level: 2, id: 'parts', title: 'Жетіспейтін бөлікті тап' },
  { level: 2, id: 'sort', title: 'Заттарды топтастыр' },
  { level: 2, id: 'match', title: 'Қайсысы қайда жатады?' },
  { level: 3, id: 'maze', title: 'Дұрыс жолды тап' },
  { level: 3, id: 'weight', title: 'Қайсысы ауыр?' },
  { level: 3, id: 'sudoku', title: 'Суретті судоку' },
];

export function mountLogic(panel, variant, section, actions) {
  return mountGameLevels(panel, variant, {
    section, games, levels: ['Жеңіл', 'Орташа', 'Қиын'], actions,
    mount(gamePanel, game, options) {
      if (!game) return mountActivity(gamePanel, 'logic', options);
      if (game.level === 2) return mountLogicMedium(gamePanel, game.id, options);
      return mountLogicHard(gamePanel, game.id, options);
    },
  });
}

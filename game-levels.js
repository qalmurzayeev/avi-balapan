export function mountGameLevels(panel, variant, { section, games, levels, actions, mount }) {
  const game = games.find(item => item.id === variant);
  const level = game?.level ?? 1;
  const href = (id) => `#${section.id}${id ? '/' + id : ''}`;

  panel.innerHTML = `
    <nav class="speech-levels" aria-label="${section.title} деңгейлері">
      ${levels.map((title, index) => {
        const number = index + 1;
        const first = games.find(item => item.level === number);
        return `<a href="${href(first?.id)}" ${level === number ? 'aria-current="page"' : ''}>
          <span class="speech-level-number">${number}-деңгей</span><span>${title}</span>
        </a>`;
      }).join('')}
    </nav>
    ${game ? `<nav class="speech-tasks" aria-label="${level}-деңгей ойындары">
      ${games.filter(item => item.level === level).map(item =>
        `<a href="${href(item.id)}" ${item === game ? 'aria-current="page"' : ''}>${item.title}</a>`).join('')}
    </nav>` : ''}
    <div class="game-level-content"></div>`;

  return mount(panel.querySelector('.game-level-content'), game, actions);
}

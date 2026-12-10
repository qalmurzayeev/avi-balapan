const seasons = {
  snow: 'winter', snowman: 'winter', leaves: 'spring', butterfly: 'spring',
  flower: 'summer', bubbles: 'summer', autumn: 'autumn', hedgehog: 'autumn',
};

function placeAll(className, positions, contents = '') {
  return positions.map(([x, y, size, tilt = 0], index) => `
    <span class="${className}" style="--x:${x}%;--y:${y}%;--size:${size};--tilt:${tilt}deg;--i:${index}">${contents}</span>`).join('');
}

const pine = '<i></i>';
const blossom = '<i></i><b></b>';
const landscapes = {
  winter: () => placeAll('breathing-pine', [[5, 67, 16], [15, 69, 11], [86, 69, 13], [96, 67, 17]], pine),
  spring: () => placeAll('breathing-meadow-flower', [[5, 78, 7, -12], [91, 80, 8, 12], [95, 74, 5, 10], [12, 71, 4, -5]], blossom),
  summer: () => placeAll('breathing-meadow-flower', [[8, 79, 9, -15], [17, 74, 5, -8], [88, 76, 7, 12], [94, 82, 10, 14]], blossom),
  autumn: () => placeAll('breathing-pine breathing-pine--soft', [[6, 67, 16], [16, 69, 12], [87, 68, 11], [96, 69, 18]], pine),
};

const tree = '<span class="breathing-tree"><i></i><b></b><em></em></span>';
const flake = '<i></i><i></i><i></i>';
const leaves = [
  [37, 43, 5, 45], [34, 32, 6, -25], [42, 25, 6, 35], [54, 21, 6, 15],
  [59, 31, 7, -55], [65, 37, 5, 5], [51, 40, 6, 75], [45, 48, 5, -25],
];

const scenes = {
  snow: () => placeAll('breathing-flake', [
    [31, 39, 7, 13], [43, 27, 9, -20], [61, 26, 5, 19], [68, 48, 8, -10],
    [39, 66, 5, 22], [55, 55, 8, 15], [62, 71, 5, -6], [23, 62, 4, -14],
    [74, 64, 4, 18], [49, 80, 4, -21],
  ], flake),

  snowman: () => `<span class="breathing-snowman">
    <span class="breathing-snowman-arm"></span><span class="breathing-snowman-arm"></span>
    <span class="breathing-snowman-body"></span><span class="breathing-snowman-head"></span>
    <span class="breathing-snowman-scarf"></span><span class="breathing-snowman-hat"></span>
  </span>${placeAll('breathing-snowball', [
    [31, 77, 6], [37, 83, 4], [39, 71, 3], [61, 76, 4], [69, 82, 7], [73, 72, 5], [25, 73, 3],
  ])}`,

  leaves: () => tree + placeAll('breathing-leaf breathing-tree-leaf', leaves),

  butterfly: () => `${placeAll('breathing-meadow-flower breathing-landing-flower', [
    [27, 82, 19, -12], [52, 71, 19, 7], [74, 83, 20, 14],
  ], blossom)}<span class="breathing-butterfly"><i></i><b></b><em></em></span>`,

  flower: () => `<span class="breathing-bloom">
    <span class="breathing-bloom-stem"></span><span class="breathing-bloom-leaf"></span>
    <span class="breathing-bloom-leaf"></span><span class="breathing-bloom-head">
      ${[0, 60, 120, 180, 240, 300].map(angle => `<i style="--angle:${angle}deg"></i>`).join('')}<b></b>
    </span>
  </span>`,

  bubbles: () => `<span class="breathing-wand"><i></i><i></i><b></b></span>${placeAll('breathing-bubble', [
    [54, 57, 9], [53, 51, 12], [49, 50, 7], [54, 52, 10], [56, 49, 9], [48, 56, 7], [50, 51, 5], [57, 59, 7],
  ])}`,

  autumn: () => tree + placeAll('breathing-leaf breathing-tree-leaf', leaves),

  hedgehog: () => `${placeAll('breathing-apple', [[57, 72, 7, 10], [67, 76, 6, -15], [73, 70, 5, 15]], '<i></i>')}
    <span class="breathing-hedgehog"><i></i><b></b><em></em><small></small></span>
    ${placeAll('breathing-leaf breathing-cover-leaf', [
      [53, 78, 10, 35], [60, 76, 9, -25], [63, 80, 9, 50], [65, 69, 10, -25],
      [72, 73, 11, 36], [67, 73, 10, 60], [76, 77, 8, -10], [57, 68, 8, -35],
    ])}`,
};

export function renderBreathingScene(taskId) {
  const season = seasons[taskId];
  const variant = taskId === season ? '' : ` breathing-scene--${taskId}`;
  return `<div class="breathing-scene breathing-scene--${season}${variant}" aria-hidden="true">
    <span class="breathing-sky-light"></span><span class="breathing-cloud"></span><span class="breathing-cloud breathing-cloud--right"></span>
    <span class="breathing-ridge"></span><span class="breathing-ridge breathing-ridge--near"></span>
    ${landscapes[season]()}<span class="breathing-ground"></span>
    ${scenes[taskId]()}<span class="breathing-air"><i></i><i></i><i></i></span>
  </div>`;
}

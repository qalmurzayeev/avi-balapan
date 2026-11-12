const symbols = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  flag: '<path d="M5 21V4m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
  music: '<path d="M9 18V6l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>',
  mute: '<path d="m11 5-6 4H2v6h3l6 4V5Zm5 4 6 6m0-6-6 6"/>',
  play: '<path d="M8 5.5a.8.8 0 0 1 1.2-.7l10 6.5a.8.8 0 0 1 0 1.4l-10 6.5a.8.8 0 0 1-1.2-.7Z" fill="currentColor" stroke="none"/>',
  repeat: '<path d="m16 3 4 4-4 4M4 11V9a2 2 0 0 1 2-2h14M8 21l-4-4 4-4m12 0v2a2 2 0 0 1-2 2H4"/>',
  sound: '<path d="m11 5-6 4H2v6h3l6 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  star: '<path d="m12 2.8 2.9 5.9 6.5 1-4.7 4.5 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.5 6.5-1Z" fill="#ffca50" stroke="#a26317" stroke-width="1.4"/>',
  stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" stroke="none"/>',
  sun: '<circle cx="12" cy="12" r="4" fill="#ffc64e" stroke="#a56b16"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" stroke="#a56b16"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5m-13-10h6m-3-3v6"/>',
};

const illustrations = {
  mouth: '<path d="M5 23c8 0 11-12 20-9l3 2 3-2c9-3 12 9 20 9-5 11-13 16-23 16S10 34 5 23Z" fill="#f58188" stroke="#7e3852"/><path d="M11 24c6 .5 11-2 17-2s11 2.5 17 2c-4 7-10 10-17 10s-13-3-17-10Z" fill="#66304a" stroke="#66304a"/><path d="M14 24c5 1 9-1 14-1s9 2 14 1l-3 4H17Z" fill="#fff9e9" stroke="none"/><path d="M22 33c1-4 10-4 12 0" fill="#f7a4ac" stroke="none"/>',
  wind: '<path d="M7 21h27c7 0 7-11 1-11-3 0-5 2-5 4m-22 14h37c8 0 8-11 2-11-3 0-5 2-5 4M10 35h22c8 0 8 11 1 11-3 0-5-2-5-4" stroke="#286992" stroke-width="3.7"/><path d="M3 28h1M4 35h1" stroke="#286992" stroke-width="3.7"/>',
  speech: '<path d="M13 15h28a8 8 0 0 1 8 8v9a8 8 0 0 1-8 8H26l-10 7 2-7h-5a8 8 0 0 1-8-8v-9a8 8 0 0 1 8-8Z" fill="#a08ce4" stroke="#654d9e"/><circle cx="17" cy="28" r="2" fill="#fff" stroke="none"/><circle cx="27" cy="28" r="2" fill="#fff" stroke="none"/><circle cx="37" cy="28" r="2" fill="#fff" stroke="none"/>',
  shapes: '<circle cx="18" cy="19" r="10" fill="#f79a7e" stroke="#9e4d39"/><rect x="29" y="29" width="17" height="17" rx="4" transform="rotate(9 38 38)" fill="#a08ce4" stroke="#654d9e"/><path d="m33 14 12 1-5-11Z" fill="#f7c54c" stroke="#996319"/><path d="M10 36h8m-4-4v8" stroke="#996319"/>',
  hand: '<path d="M18 46 9 30c-2-4 2-7 5-4l4 4-3-16a3 3 0 0 1 6-1l3 13-1-18a3 3 0 1 1 6 0l1 17 2-14a3 3 0 1 1 6 1l-2 15 4-9a3 3 0 0 1 6 2l-5 18c-2 8-7 12-14 12Z" fill="#f6b38f" stroke="#975241"/><path d="M22 35c4-2 9 0 11 3" stroke="#975241"/>',
  puzzle: '<path d="M14 12h10c-2-7 9-7 8 0h11v10c7-2 7 9 0 8v12H31c2-7-9-7-8 0h-9V31c-7 2-7-9 0-8Z" fill="#9aca6c" stroke="#4f7528"/><path d="m44 5 4 2m3 4 2 3M6 43l3 4m3 3 3 1" stroke="#4f7528"/>',
  book: '<path d="M28 16c-7-5-15-6-22-3v29c7-3 15-2 22 3 7-5 15-6 22-3V13c-7-3-15-2-22 3Z" fill="#fff9e9" stroke="#955b35"/><path d="M28 16v29" stroke="#955b35"/><path d="M11 21c4-1 8 0 12 2m-12 5c4-1 8 0 12 2m-12 5c4-1 8 0 12 2m10-15c4-2 8-3 12-2m-12 9c4-2 8-3 12-2m-12 9c4-2 8-3 12-2" stroke="#ba794d"/><path d="m42 4 1.6 3.2L47 8l-2.5 2.3.5 3.4-3-1.7-3 1.7.5-3.4L37 8l3.4-.8Z" fill="#f8bf5d" stroke="#955b35" stroke-width="1.3"/>',
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
}

export function illustration(name) {
  return `<svg viewBox="0 0 56 56" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${illustrations[name]}</svg>`;
}

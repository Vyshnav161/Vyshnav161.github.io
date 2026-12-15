'use strict';
const previews = {
  chat: ['chat.jpg', 'WZipChat Pro in Normal style with dated message bubbles.', 'Normal style'],
  glassy: ['glassy.jpg', 'WZipChat Pro in the dark Glassy style.', 'Glassy style'],
  search: ['search.jpg', 'Search results with the word itinerary highlighted.', 'Message search'],
  export: ['export.jpg', 'The export menu showing PDF and TXT options.', 'Transcript export'],
};
const screen = document.querySelector('#screen');
const caption = document.querySelector('#caption');
const buttons = document.querySelectorAll('[data-preview]');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const preview = previews[button.dataset.preview];
    if (!preview || !screen || !caption) return;
    screen.src = 'art/' + preview[0];
    screen.alt = preview[1];
    caption.textContent = preview[2] + ' · Preview uses demo messages';
    for (const peer of buttons) peer.setAttribute('aria-pressed', String(peer === button));
  });
}

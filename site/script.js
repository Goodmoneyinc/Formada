// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.querySelector('span').textContent = open ? '−' : '+';
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// Film: plays once, then rests on its last frame. Never autoplays for reduced motion or data saver.
const film = document.getElementById('film');
const filmButton = document.querySelector('.film-toggle');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
film.src = matchMedia('(max-width: 700px)').matches ? 'assets/drift-mobile.mp4' : 'assets/drift-1080.mp4';
const label = () => { filmButton.textContent = film.ended ? 'Replay film' : film.paused ? 'Play film' : 'Pause film'; };
['play', 'pause', 'ended'].forEach((name) => film.addEventListener(name, label));
film.addEventListener('playing', () => film.classList.add('on'));
filmButton.addEventListener('click', () => { film.paused ? film.play().catch(label) : film.pause(); });
filmButton.hidden = false;
label();
if (!calm) film.play().catch(label);

// Before and after: drag anywhere on the photo, or use the arrow keys
const compare = document.getElementById('compare');
const range = compare.querySelector('input');
function setSplit(value) {
  const v = Math.max(0, Math.min(100, value));
  range.value = v;
  compare.style.setProperty('--x', v + '%');
  range.setAttribute('aria-valuetext', `${Math.round(v)}% before, ${Math.round(100 - v)}% after`);
}
const fromPointer = (e) => {
  const box = compare.getBoundingClientRect();
  setSplit(((e.clientX - box.left) / box.width) * 100);
};
let dragging = false;
compare.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  dragging = true;
  compare.setPointerCapture(e.pointerId);
  if (e.pointerType === 'mouse') fromPointer(e);
});
compare.addEventListener('pointermove', (e) => { if (dragging) fromPointer(e); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => compare.addEventListener(n, () => { dragging = false; }));
range.addEventListener('input', () => setSplit(+range.value));

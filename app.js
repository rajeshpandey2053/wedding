'use strict';
const dialog = document.querySelector('#curtain-dialog');
const openButton = document.querySelector('#open-curtain');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !reduced.matches;
try { const saved = localStorage.getItem('wedding-motion'); if (saved !== null) motion = saved === 'on' && !reduced.matches; } catch {}
document.documentElement.dataset.motion = motion ? 'on' : 'off';
const weddingMusic = new Audio(new URL('assets/wedding-music.m4a', document.currentScript.src));
weddingMusic.preload = 'none';
weddingMusic.loop = true;
const musicToggle = document.createElement('button');
musicToggle.type = 'button';
musicToggle.className = 'music-toggle';
musicToggle.hidden = true;
musicToggle.textContent = 'सङ्गीत';
musicToggle.setAttribute('aria-pressed', 'false');
document.body.append(musicToggle);

function playWeddingMusic() {
  weddingMusic.play().catch(() => musicToggle.setAttribute('aria-pressed', 'false'));
}

let musicStopTimer;
weddingMusic.addEventListener('playing', () => {
  musicToggle.setAttribute('aria-pressed', 'true');
  if (musicStopTimer === undefined) {
    musicStopTimer = setTimeout(() => weddingMusic.pause(), 20_000);
  }
});
weddingMusic.addEventListener('pause', () => {
  clearTimeout(musicStopTimer);
  musicStopTimer = undefined;
  musicToggle.setAttribute('aria-pressed', 'false');
});
musicToggle.addEventListener('click', () => {
  if (weddingMusic.paused) playWeddingMusic();
  else weddingMusic.pause();
});

let revealTimer, showerTimer, cueTimer;
const scrollCue = document.querySelector('.scroll-invitation');
function showScrollCue() { scrollCue.hidden = false; requestAnimationFrame(() => scrollCue.classList.add('visible')); }
function finishReveal() {
  clearTimeout(revealTimer);
  clearTimeout(showerTimer);
  if (dialog.open) dialog.close();
  document.body.classList.remove('curtain-active');
  musicToggle.hidden = false;
  document.querySelector('.invitation-stage').classList.add('revealed');
}
function openCurtain(skip = false) {
  openButton.disabled = true;
  dialog.classList.add('opening');
  document.querySelector('.invitation-stage').classList.add('revealed');
  if (skip || !motion) { finishReveal(); showScrollCue(); return; }
  showerTimer = setTimeout(() => window.celebrateFlowers(), 853);
  revealTimer = setTimeout(finishReveal, 2300);
  cueTimer = setTimeout(showScrollCue, 3853);
}
openButton.onclick = () => {
  playWeddingMusic();
  openCurtain();
};
dialog.addEventListener('cancel', e => { e.preventDefault(); clearTimeout(cueTimer); finishReveal(); showScrollCue(); });
document.body.classList.add('curtain-active');
dialog.showModal();
openButton.focus();

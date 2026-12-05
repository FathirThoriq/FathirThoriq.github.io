'use strict';

const dialog = document.querySelector('#file-dialog');
const dialogContent = document.querySelector('#dialog-content');
const intro = document.querySelector('#intro-screen');
const introAnimation = document.querySelector('#intro-animation');
const introStatus = document.querySelector('#intro-status');
const skipIntro = document.querySelector('#skip-intro');
const cards = [...document.querySelectorAll('.playing-card')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let lastOpener = null;
let introTimer;
let introWatchdog;
let introRun = 0;
let dealTimer;
let frame = 0;
let pointer = null;
let initialFileOpened = false;
let detonation = null;
let detonationRun = 0;
const explosionPreload = new Image();
explosionPreload.src = 'assets/card-explosion.gif';

function finishDetonation(shouldOpen = true) {
  if (!detonation) return;
  const { link, image, timer, watchdog } = detonation;
  clearTimeout(timer);
  clearTimeout(watchdog);
  detonation = null;
  detonationRun += 1;
  image.hidden = true;
  image.removeAttribute('src');
  link.classList.remove('is-detonating', 'is-near');
  link.removeAttribute('aria-busy');
  if (shouldOpen) openFile(link.dataset.open, link);
}

function activateCard(link) {
  if (detonation || dialog.open || !intro.hidden) return;
  if (reducedMotion.matches) {
    openFile(link.dataset.open, link);
    return;
  }
  const image = link.querySelector('.card-blast');
  const run = ++detonationRun;
  detonation = { link, image, timer: null, watchdog: null };
  clearPeeks();
  link.classList.add('is-detonating');
  link.setAttribute('aria-busy', 'true');
  image.hidden = false;
  image.onload = () => {
    if (!detonation || run !== detonationRun) return;
    clearTimeout(detonation.watchdog);
    // Existing Tenor explosion playback; no generated particles or animation frames.
    detonation.timer = setTimeout(() => finishDetonation(), 1050);
  };
  image.onerror = () => {
    if (run === detonationRun) finishDetonation();
  };
  image.src = `${image.dataset.src}?blast=${run}`;
  detonation.watchdog = setTimeout(() => {
    if (run === detonationRun) finishDetonation();
  }, 2200);
}

function openFile(id, opener) {
  const section = document.getElementById(id);
  if (!section || !section.matches('.file-section')) return;
  const content = section.cloneNode(true);
  content.removeAttribute('id');
  content.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
  const heading = content.querySelector('h2');
  heading.id = 'dialog-heading';
  content.setAttribute('aria-labelledby', heading.id);
  if (id !== 'credits') {
    const titleRow = document.createElement('div');
    titleRow.className = 'file-heading';
    heading.before(titleRow);
    titleRow.append(heading);
    const pose = document.createElement('img');
    pose.className = 'dialog-peek';
    pose.src = 'assets/killer-queen-peeking.png';
    pose.alt = '';
    pose.setAttribute('aria-hidden', 'true');
    pose.width = 1001;
    pose.height = 886;
    pose.addEventListener('error', () => {
      pose.remove();
      titleRow.classList.remove('file-heading');
    }, { once: true });
    titleRow.append(pose);
  }
  dialogContent.replaceChildren(content);
  document.querySelector('#dialog-label').textContent = `MORIOH ARCHIVE / ${section.dataset.label}`;
  document.querySelector('#dialog-suit').textContent = section.dataset.suit;
  lastOpener = opener;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
}

if (typeof dialog.showModal === 'function') {
  document.documentElement.classList.add('enhanced');
  document.querySelectorAll('[data-open]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', 'file-dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.classList.contains('playing-card')) activateCard(link);
      else if (!detonation) openFile(link.dataset.open, link);
    });
    link.addEventListener('keydown', event => {
      if (event.code !== 'Space') return;
      event.preventDefault();
      link.click();
    });
  });
  document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    dialogContent.replaceChildren();
    lastOpener?.focus({ preventScroll: true });
  });
}

function setPageInert(value) {
  document.querySelectorAll('.topbar, main, .site-footer, .skip-link').forEach(element => {
    element.inert = value;
  });
}

function enterMenu() {
  clearTimeout(introTimer);
  clearTimeout(introWatchdog);
  introRun += 1;
  const wasOpen = !intro.hidden;
  intro.hidden = true;
  introAnimation.removeAttribute('src');
  document.body.classList.remove('intro-active');
  setPageInert(false);
  document.body.classList.remove('menu-entering');
  requestAnimationFrame(() => {
    document.body.classList.add('menu-entering');
    clearTimeout(dealTimer);
    dealTimer = setTimeout(() => document.body.classList.remove('menu-entering'), 850);
  });
  if (wasOpen) document.querySelector('#hero-title').focus({ preventScroll: true });
  if (!initialFileOpened && typeof dialog.showModal === 'function') {
    initialFileOpened = true;
    const id = location.hash.slice(1);
    const link = [...document.querySelectorAll('[data-open]')].find(item => item.dataset.open === id);
    if (link) openFile(id, link);
  }
}

function startIntro(userRequested = false) {
  if (detonation) return;
  clearTimeout(introTimer);
  clearTimeout(introWatchdog);
  if (reducedMotion.matches && !userRequested) {
    enterMenu();
    return;
  }
  const run = ++introRun;
  intro.hidden = false;
  document.body.classList.add('intro-active');
  setPageInert(true);
  introStatus.textContent = 'Memuat animasi…';
  skipIntro.focus({ preventScroll: true });
  introAnimation.onload = () => {
    if (run !== introRun || intro.hidden) return;
    clearTimeout(introWatchdog);
    introStatus.textContent = 'Bites The Dust — membuka arsip.';
    // The downloaded GIF runs for 2340 ms. This is playback time, not fake loading progress.
    introTimer = setTimeout(enterMenu, 2400);
  };
  introAnimation.onerror = () => {
    if (run !== introRun || intro.hidden) return;
    enterMenu();
  };
  introAnimation.src = `${introAnimation.dataset.src}?play=${run}`;
  introWatchdog = setTimeout(() => {
    if (run === introRun) enterMenu();
  }, 7000);
}

skipIntro.addEventListener('click', enterMenu);
document.querySelector('#replay-intro').addEventListener('click', () => startIntro(true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !intro.hidden) enterMenu();
  else if (event.key === 'Escape' && detonation) finishDetonation(false);
});
reducedMotion.addEventListener('change', event => {
  if (event.matches && !intro.hidden) enterMenu();
  if (event.matches && detonation) finishDetonation();
});

function clearPeeks() {
  pointer = null;
  cards.forEach(card => card.classList.remove('is-near'));
}

function updatePeeks() {
  frame = 0;
  if (!pointer || !intro.hidden || dialog.open || detonation) return clearPeeks();
  let closest = null;
  let minimum = 85;
  for (const card of cards) {
    const rect = card.getBoundingClientRect();
    const dx = Math.max(rect.left - pointer.x, 0, pointer.x - rect.right);
    const dy = Math.max(rect.top - pointer.y, 0, pointer.y - rect.bottom);
    const distance = Math.hypot(dx, dy);
    if (distance < minimum) {
      minimum = distance;
      closest = card;
    }
  }
  cards.forEach(card => card.classList.toggle('is-near', card === closest));
}

document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  pointer = { x: event.clientX, y: event.clientY };
  if (!frame) frame = requestAnimationFrame(updatePeeks);
}, { passive: true });
document.addEventListener('pointerleave', clearPeeks);
window.addEventListener('blur', clearPeeks);
window.addEventListener('scroll', () => {
  if (pointer && !frame) frame = requestAnimationFrame(updatePeeks);
}, { passive: true });
window.addEventListener('resize', clearPeeks);

startIntro();

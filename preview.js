'use strict';

const dialog = document.querySelector('#file-dialog');
const dialogContent = document.querySelector('#dialog-content');
const revealButton = document.querySelector('#reveal-button');
const standImage = document.querySelector('#stand-image');
const standStatus = document.querySelector('#stand-status');
let lastOpener = null;

function openFile(id, opener) {
  const section = document.getElementById(id);
  if (!section || !section.matches('.file-section')) return;

  const content = section.cloneNode(true);
  content.removeAttribute('id');
  content.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
  const heading = content.querySelector('h2');
  heading.id = 'dialog-heading';
  content.setAttribute('aria-labelledby', heading.id);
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
      openFile(link.dataset.open, link);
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

  const initialId = location.hash.slice(1);
  const initialLink = [...document.querySelectorAll('[data-open]')]
    .find(link => link.dataset.open === initialId);
  if (initialLink) openFile(initialId, initialLink);
}

revealButton.addEventListener('click', () => {
  const revealed = document.body.classList.toggle('stand-revealed');
  revealButton.setAttribute('aria-pressed', String(revealed));
  revealButton.innerHTML = `${revealed ? 'HIDE STAND' : 'REVEAL STAND'} <span aria-hidden="true">♣</span>`;
  standStatus.textContent = revealed
    ? 'Killer Queen terungkap. Tekan lagi untuk kembali ke bayangan.'
    : 'Killer Queen bersembunyi dalam bayangan.';
});

function reportImageFailure(image) {
  if (image === standImage) {
    revealButton.disabled = true;
    revealButton.textContent = 'STAND TIDAK TERSEDIA';
    standStatus.textContent = 'Gambar Killer Queen gagal dimuat. Muat ulang halaman untuk mencoba lagi.';
  } else {
    image.closest('figure').classList.add('image-unavailable');
    image.alt = 'Gambar Yoshikage Kira gagal dimuat. Muat ulang halaman untuk mencoba lagi.';
  }
}

document.querySelectorAll('.hero img').forEach(image => {
  image.addEventListener('error', () => reportImageFailure(image));
  if (image.complete && image.naturalWidth === 0) reportImageFailure(image);
});

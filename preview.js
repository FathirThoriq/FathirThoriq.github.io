const transformBtn = document.querySelector('#transformBtn');
const soundBtn = document.querySelector('#soundBtn');
const trailerBtn = document.querySelector('#trailerBtn');
const dialog = document.querySelector('#videoDialog');
const shell = document.querySelector('#videoShell');
let audioContext;
let soundOn = false;

function playCue() {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(95, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(38, audioContext.currentTime + .28);
    gain.gain.setValueAtTime(.07, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .3);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + .31);
  } catch (error) {
    soundOn = false;
    soundBtn.setAttribute('aria-pressed', 'false');
    soundBtn.textContent = 'SOUND: UNAVAILABLE';
  }
}

soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.textContent = `SOUND: ${soundOn ? 'ON' : 'OFF'}`;
  playCue();
});
transformBtn.addEventListener('click', () => {
  const transformed = document.body.classList.toggle('mutated');
  transformBtn.setAttribute('aria-pressed', String(transformed));
  transformBtn.textContent = transformed ? 'RETURN TO HUMAN FORM' : 'ACTIVATE TRANSFORMATION';
  playCue();
  if (matchMedia('(max-width: 900px)').matches) document.querySelector('#home').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
trailerBtn.addEventListener('click', () => {
  if (!dialog.showModal) { window.open('https://www.youtube.com/watch?v=b51C8AbRDGU', '_blank', 'noopener,noreferrer'); return; }
  shell.replaceChildren();
  const iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube-nocookie.com/embed/b51C8AbRDGU?autoplay=1';
  iframe.title = 'STEEL BALL RUN: trailer resmi Netflix Anime';
  iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  shell.append(iframe);
  dialog.showModal();
  document.body.classList.add('dialog-open');
});
function closeVideo() { dialog.close(); }
document.querySelector('#closeDialog').addEventListener('click', closeVideo);
dialog.addEventListener('close', () => { shell.replaceChildren(); document.body.classList.remove('dialog-open'); });
dialog.addEventListener('click', event => { if (event.target === dialog) closeVideo(); });

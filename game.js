import { SnowGame, swipeDegrees } from './model.js';
import { Renderer } from './render.js';

const $ = id => document.getElementById(id);
const canvas = $('slope');
const game = new SnowGame();
const renderer = new Renderer(canvas);
const number = value => Math.floor(value).toLocaleString('de-DE');
let best = 0;
try { best = Math.max(0, Number(localStorage.getItem('offpiste.best')) || 0); } catch { /* Private browsing may block storage. */ }
$('welcome-best').textContent = number(best);

let pointer = null;
let keys = new Set();
let soundEnabled = false;
let audio = null;
let trickTimer = 0;
let runTime = 0;
let priorFrame = performance.now();
let lastHud = '';

function beep(frequency, duration = .1, volume = .035) {
  if (!soundEnabled || !audio) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'sine'; oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + duration);
  oscillator.connect(gain); gain.connect(audio.destination);
  oscillator.start(); oscillator.stop(audio.currentTime + duration);
}

function clearInput() {
  if (pointer && canvas.hasPointerCapture(pointer.id)) canvas.releasePointerCapture(pointer.id);
  pointer = null;
  keys.clear();
  $('zone-left').classList.remove('active');
  $('zone-right').classList.remove('active');
}

function syncState() {
  const state = game.state;
  $('app').dataset.state = state;
  $('welcome').hidden = state !== 'ready';
  $('hud').hidden = state === 'ready';
  $('pause').hidden = state !== 'running';
  $('touch-zones').hidden = state !== 'running';
  $('overlay').hidden = state !== 'paused' && state !== 'over';
  $('resume').hidden = state !== 'paused';
  $('restart').hidden = state !== 'over';
  $('results').hidden = state !== 'over';
  if (state !== 'running') {
    clearInput();
    $('air-hint').hidden = true;
    $('run-hint').hidden = true;
    $('trick').classList.remove('visible');
  }
}

function start() {
  game.reset();
  renderer.trail = []; renderer.particles = [];
  trickTimer = 0; runTime = 0;
  clearInput(); syncState();
  canvas.focus({ preventScroll: true });
  if (audio) audio.resume().catch(() => {});
  beep(440, .14);
}

function pause() {
  if (game.state !== 'running') return;
  game.pause();
  $('result-eyebrow').textContent = 'KURZ DURCHATMEN';
  $('result-title').textContent = 'Bergpause.';
  $('result-message').textContent = 'Dein Powder wartet auf dich.';
  syncState();
  $('resume').focus({ preventScroll: true });
}

function resume() {
  game.resume(); clearInput(); syncState();
  priorFrame = performance.now();
  canvas.focus({ preventScroll: true });
}

function finish() {
  const record = game.score > best;
  best = Math.max(best, game.score);
  try { localStorage.setItem('offpiste.best', String(best)); } catch { /* The run also works without persistence. */ }
  $('welcome-best').textContent = number(best);
  $('result-eyebrow').textContent = record ? 'DEIN NEUER REKORD' : 'DER BERG RUFT WIEDER';
  $('result-title').textContent = record ? 'Starker Run!' : 'Schnee geküsst.';
  $('result-message').textContent = record ? 'Ein guter Grund für noch eine Abfahrt.' : 'Kurz abklopfen. Weiter geht’s.';
  $('final-score').textContent = number(game.score);
  $('final-distance').textContent = `${number(game.distance)} m`;
  $('final-tricks').textContent = game.tricks;
  $('final-best').textContent = number(best);
  renderer.burst(game, 24);
  syncState(); beep(110, .25, .055);
  $('restart').focus({ preventScroll: true });
}

function showTrick(title, caption) {
  $('trick').replaceChildren(document.createTextNode(title));
  const small = document.createElement('small'); small.textContent = caption;
  $('trick').append(small); $('trick').classList.add('visible');
  trickTimer = 1.5;
}

$('start').addEventListener('click', start);
$('restart').addEventListener('click', start);
$('pause').addEventListener('click', pause);
$('resume').addEventListener('click', resume);
$('home').addEventListener('click', () => {
  game.state = 'ready'; renderer.trail = []; renderer.particles = []; syncState();
  $('start').focus({ preventScroll: true });
});
$('sound').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audio ||= new AudioContext();
      audio.resume().catch(() => {});
    } catch { soundEnabled = false; }
  }
  $('sound').setAttribute('aria-pressed', String(soundEnabled));
  $('sound').setAttribute('aria-label', soundEnabled ? 'Ton ausschalten' : 'Ton einschalten');
  $('sound').title = soundEnabled ? 'Ton ausschalten' : 'Ton einschalten';
  beep(660);
});

canvas.addEventListener('pointerdown', event => {
  if (game.state !== 'running' || pointer || (event.pointerType === 'mouse' && event.button !== 0)) return;
  event.preventDefault();
  pointer = { id: event.pointerId, x: event.clientX, startX: event.clientX, startY: event.clientY, y: event.clientY, wasAirborne: game.airborne };
  canvas.setPointerCapture(event.pointerId);
});

function handleSwipe() {
  if (!pointer || !game.airborne || !pointer.wasAirborne) return;
  const degrees = swipeDegrees(pointer.x - pointer.startX, pointer.y - pointer.startY, renderer.w);
  if (degrees) game.spin(degrees);
}

canvas.addEventListener('pointermove', event => {
  if (!pointer || pointer.id !== event.pointerId || game.state !== 'running') return;
  event.preventDefault();
  pointer.x = event.clientX; pointer.y = event.clientY;
  handleSwipe();
});

canvas.addEventListener('pointerup', event => {
  if (!pointer || pointer.id !== event.pointerId) return;
  pointer.x = event.clientX; pointer.y = event.clientY;
  handleSwipe(); clearInput();
});
canvas.addEventListener('pointercancel', clearInput);
canvas.addEventListener('lostpointercapture', clearInput);
canvas.addEventListener('contextmenu', event => event.preventDefault());

window.addEventListener('keydown', event => {
  if (event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement) {
    if (event.key !== 'Escape') return;
  }
  if (['ArrowLeft','ArrowRight',' ','Escape','a','d','A','D'].includes(event.key)) event.preventDefault();
  if (event.key === 'Escape' || event.key === ' ') {
    if (event.repeat) return;
    if (game.state === 'running') pause(); else if (game.state === 'paused') resume();
    return;
  }
  if (game.state !== 'running') return;
  if (['ArrowLeft','ArrowRight','a','d','A','D'].includes(event.key)) {
    keys.add(event.key.toLowerCase());
    if (game.airborne && !event.repeat) game.spin((['ArrowLeft','a','A'].includes(event.key) ? -1 : 1) * (event.shiftKey ? 360 : 180));
  }
});
window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
window.addEventListener('blur', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
window.addEventListener('resize', () => {
  const previousWidth = renderer.w;
  renderer.resize();
  // Safari's browser bars can resize the viewport without changing orientation.
  if (Math.abs(previousWidth - renderer.w) > 1 && game.state === 'running') pause();
});

function frame(now) {
  const dt = Math.min((now - priorFrame) / 1000, .05);
  priorFrame = now;
  let steering = 0;
  if (game.state === 'running') {
    runTime += dt;
    if (pointer) steering = pointer.x < renderer.w / 2 ? -1 : 1;
    else steering = Number(keys.has('arrowright') || keys.has('d')) - Number(keys.has('arrowleft') || keys.has('a'));
    // During a trick, swiping rotates the board without throwing it sideways.
    if (game.airborne) steering = 0;
    $('zone-left').classList.toggle('active', steering < 0);
    $('zone-right').classList.toggle('active', steering > 0);
    game.update(dt, steering);
    for (const event of game.events) {
      if (event.type === 'jump') {
        if (pointer) { pointer.startX = pointer.x; pointer.startY = pointer.y; pointer.wasAirborne = true; }
        beep(500,.15);
      } else if (event.type === 'spin') {
        showTrick(`${Math.abs(event.degrees)}°`, event.degrees < 0 ? 'BACKSIDE' : 'FRONTSIDE');
        beep(740,.13);
      } else if (event.type === 'land') {
        if (pointer) { pointer.wasAirborne = false; pointer.startX = pointer.x; pointer.startY = pointer.y; }
        renderer.burst(game);
        if (event.degrees) { showTrick(`${Math.abs(event.degrees)}° GELANDET`, `+${number(event.points)} PKT${event.combo > 1 ? ` · ×${event.combo} COMBO` : ''}`); beep(880,.2); }
        else beep(220,.08);
      } else if (event.type === 'coin') beep(1047,.06,.016);
      else if (event.type === 'crash') finish();
    }
    game.events = [];
    $('air-hint').hidden = game.state !== 'running' || !game.airborne || !!game.trickTarget;
    $('run-hint').hidden = game.state !== 'running' || runTime > 7 || game.airborne;
    $('run-hint').textContent = game.distance > 30 ? 'Die orange Schanze springt für dich' : 'Bildschirm links oder rechts halten';
    trickTimer -= dt;
    if (trickTimer <= 0) $('trick').classList.remove('visible');
  }
  const hud = `${game.score}/${Math.floor(game.distance)}/${game.combo}`;
  if (hud !== lastHud) {
    $('score').textContent = number(game.score);
    $('distance').textContent = number(game.distance);
    $('combo').hidden = game.combo < 2;
    $('combo').textContent = `×${game.combo} COMBO`;
    lastHud = hud;
  }
  renderer.draw(game, game.state === 'paused' || game.state === 'over' ? 0 : dt, game.state === 'ready');
  requestAnimationFrame(frame);
}

syncState();
requestAnimationFrame(frame);

// Lantern Shoal entry point: loop, sidebar (catch count, log, shop), banner.
import { HINTS, SHOP } from './config.js';
import { newGame, update, startDay, buy } from './world.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
const g = newGame(seed);
const canvas = document.getElementById('cv');
const ctx = canvas.getContext('2d');
const overlay = document.getElementById('overlay');
const bannerEl = document.getElementById('banner');
const hintEl = document.getElementById('hint');
const logEl = document.getElementById('log');
const shopEl = document.getElementById('shop');
const stCatch = document.getElementById('stCatch');
const stCoins = document.getElementById('stCoins');
const stTime = document.getElementById('stTime');
const stBest = document.getElementById('stBest');

const shot = params.get('shot');
let staged = null;
if (shot) staged = stageShot(g, shot);
if (staged === 'title') overlay.classList.remove('hidden');
else if (shot) overlay.classList.add('hidden');

document.getElementById('startBtn').addEventListener('click', () => {
  startDay(g);
  overlay.classList.add('hidden');
  syncSidebar();
});

const shopButtons = SHOP.map((item, i) => {
  const btn = document.createElement('button');
  btn.className = 'shopitem';
  btn.addEventListener('click', () => { buy(g, i); syncSidebar(); });
  shopEl.appendChild(btn);
  return btn;
});

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

function syncSidebar() {
  stCatch.textContent = String(g.catches.length);
  stCoins.textContent = String(g.coins);
  stTime.textContent = fmtTime(Math.max(0, g.dayLeft));
  const best = g.catches.reduce((a, c) => (c.kg > (a?.kg || 0) ? c : a), null);
  stBest.textContent = best ? `${best.kg.toFixed(1)} kg` : '—';
  hintEl.textContent = HINTS[g.message] || HINTS.aim;
  if (g.catches.length === 0) {
    logEl.innerHTML = '<li class="empty">No fish yet — the shoal is waiting.</li>';
  } else {
    logEl.innerHTML = g.catches.slice(0, 6).map((c) =>
      `<li class="${c.rare ? 'rare' : ''}"><b>${c.name}</b> ${c.kg.toFixed(1)} kg · +${c.coins} coins</li>`).join('');
  }
  SHOP.forEach((item, i) => {
    const level = g.upgrades[item.id];
    const btn = shopButtons[i];
    if (level >= item.prices.length) {
      btn.innerHTML = `<span>${item.name} · MAX<small>${item.desc}</small></span><span class="price">★</span>`;
      btn.disabled = true;
    } else {
      const price = item.prices[level];
      btn.innerHTML = `<span>${i + 1}. ${item.name} Lv${level}<small>${item.desc}</small></span><span class="price">${price}c</span>`;
      btn.disabled = g.coins < price;
    }
  });
  if (g.banner && g.time < g.bannerUntil) {
    bannerEl.textContent = g.banner;
    bannerEl.classList.remove('hidden');
  } else {
    bannerEl.classList.add('hidden');
  }
  if (g.mode === 'dayend' && !shot) overlay.classList.remove('hidden');
}

attachInput(g, canvas, syncSidebar);
syncSidebar();

// Exposed for local play-testing only; the game needs no network or storage.
window.__lanternShoal = g;

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) update(g, dt);
  else g.time += dt * 0.25;   // staged scenes breathe slowly, state stays put
  draw(ctx, g);
  syncSidebar();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

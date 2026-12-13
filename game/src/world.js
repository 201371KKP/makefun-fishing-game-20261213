// Lantern Shoal rules: casting, biting, the tension fight, the log and shop.
import { W, WATER_Y, DOCK_X, DAY_SECONDS, SPECIES, SHOP } from './config.js';
import { mulberry32, range, pickWeighted } from './random.js';
import { sfx } from './audio.js';

export function newGame(seed = (Date.now() % 100000)) {
  const rng = mulberry32(seed);
  const g = {
    rng, seed, mode: 'title', time: 0, dayLeft: DAY_SECONDS,
    fisherX: DOCK_X, aimX: 620, charge: 0, charging: false,
    bobber: null, fish: [], hooked: null, biteAt: 0, biteWindow: 0,
    tension: 0, reelProgress: 0, reeling: false, runPhase: 0,
    catches: [], coins: 0, upgrades: { rod: 0, lure: 0, line: 0 },
    banner: '', bannerUntil: 0, ripples: [], splashes: [], message: 'aim',
    castCount: 0, escaped: 0,
  };
  for (let i = 0; i < 11; i++) g.fish.push(spawnFish(g, true));
  return g;
}

export function spawnFish(g, anywhere = false) {
  const sp = pickWeighted(g.rng, SPECIES, (s) => s.rarity);
  const depth = range(g.rng, 0.15, 0.92);
  return {
    sp, x: anywhere ? range(g.rng, 240, W - 40) : (g.rng() < 0.5 ? 230 : W - 30),
    y: WATER_Y + 46 + depth * 300, depth,
    dir: g.rng() < 0.5 ? -1 : 1, speed: range(g.rng, 14, 34),
    wobble: range(g.rng, 0, Math.PI * 2), kg: 0, state: 'swim',
  };
}

export function rodTip(g) {
  const bend = g.mode === 'fighting' ? g.tension * 46 : (g.charging ? g.charge * 18 : 0);
  return { x: g.fisherX + 118 - bend * 0.4, y: WATER_Y - 148 + bend };
}

export function startDay(g) {
  const fresh = newGame(g.seed + 1);
  Object.assign(g, fresh, { mode: 'aim', message: 'aim' });
}

export function beginCharge(g) {
  if (g.mode !== 'aim') return;
  g.charging = true; g.charge = 0; g.mode = 'charging'; g.message = 'charging';
}

export function releaseCast(g) {
  if (g.mode !== 'charging') return;
  g.charging = false;
  const reach = 300 + g.upgrades.rod * 90;
  const targetX = Math.min(W - 36, g.fisherX + 150 + g.charge * reach);
  const tip = rodTip(g);
  g.bobber = { x: tip.x, y: tip.y, fromX: tip.x, fromY: tip.y, toX: targetX, toY: WATER_Y + 4, t: 0 };
  g.mode = 'flying'; g.message = 'flying'; g.castCount++;
  sfx.cast();
}

function landBobber(g) {
  g.mode = 'waiting'; g.message = 'waiting';
  const lureBonus = g.upgrades.lure * 0.9;
  g.biteAt = g.time + Math.max(1.4, range(g.rng, 2.6, 6.2) - lureBonus);
  ripple(g, g.bobber.x, WATER_Y + 6, 26);
  sfx.splash();
}

export function ripple(g, x, y, r) { g.ripples.push({ x, y, r: 4, max: r, a: 0.8 }); }
export function splash(g, x, y, n = 14) {
  for (let i = 0; i < n; i++) {
    g.splashes.push({ x, y, vx: range(g.rng, -70, 70), vy: range(g.rng, -190, -40), life: range(g.rng, 0.35, 0.8) });
  }
}

function chooseBiter(g) {
  // Deeper casts and brighter lures pull rarer, heavier fish.
  const depthBias = Math.max(0, (g.bobber.x - 420) / 420);
  const sp = pickWeighted(g.rng, SPECIES, (s) =>
    s.rarity * (1 + depthBias * (s.value / 14) + g.upgrades.lure * (s.value / 40)));
  const fish = {
    sp, x: g.bobber.x + range(g.rng, -90, 90), y: WATER_Y + 70 + depthBias * 180,
    depth: 0.4 + depthBias * 0.5, dir: 1, speed: 60,
    wobble: 0, kg: range(g.rng, sp.minKg, sp.maxKg), state: 'bite',
  };
  return fish;
}

export function strike(g) {
  if (g.mode === 'bite') {
    g.hooked = g.pendingFish;
    g.hooked.state = 'hooked';
    g.mode = 'fighting'; g.message = 'fighting';
    g.tension = 0.35; g.reelProgress = 0.12; g.runPhase = range(g.rng, 0, 6);
    splash(g, g.bobber.x, WATER_Y, 20);
    sfx.hook();
    banner(g, `Hooked: ${g.hooked.sp.name}!`);
  } else if (g.mode === 'waiting') {
    // Struck too soon: reel the empty bobber back in.
    g.bobber = null; g.mode = 'aim'; g.message = 'lost';
    banner(g, 'Too soon — nothing there.');
  }
}

export function banner(g, text, seconds = 2.4) {
  g.banner = text; g.bannerUntil = g.time + seconds;
}

function landFish(g) {
  const f = g.hooked;
  const coins = Math.round(f.sp.value * (0.7 + (f.kg - f.sp.minKg) / Math.max(0.1, f.sp.maxKg - f.sp.minKg) * 0.8));
  const entry = { name: f.sp.name, kg: f.kg, coins, rare: f.sp.value >= 55 };
  g.catches.unshift(entry);
  g.coins += coins;
  g.hooked = null; g.pendingFish = null; g.bobber = null;
  g.mode = 'aim'; g.message = 'caught';
  banner(g, `Caught ${entry.name} · ${entry.kg.toFixed(1)} kg · +${coins} coins`, 3.2);
  splash(g, g.fisherX + 90, WATER_Y - 6, 18);
  sfx.catch();
  g.fish.push(spawnFish(g));
}

function loseFish(g, why) {
  g.escaped++;
  g.hooked = null; g.pendingFish = null; g.bobber = null;
  g.mode = 'aim'; g.message = 'lost';
  banner(g, why);
  sfx.snap();
}

export function buy(g, index) {
  const item = SHOP[index];
  if (!item) return false;
  const level = g.upgrades[item.id];
  if (level >= item.prices.length) { sfx.denied(); return false; }
  const price = item.prices[level];
  if (g.coins < price) { sfx.denied(); banner(g, `Need ${price} coins for ${item.name}.`); return false; }
  g.coins -= price;
  g.upgrades[item.id]++;
  banner(g, `${item.name} upgraded to level ${g.upgrades[item.id]}!`);
  sfx.buy();
  return true;
}

export function update(g, dt) {
  g.time += dt;
  for (const r of g.ripples) { r.r += dt * 46; r.a -= dt * 0.7; }
  g.ripples = g.ripples.filter((r) => r.a > 0 && r.r < r.max + 30);
  for (const s of g.splashes) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 520 * dt; s.life -= dt; }
  g.splashes = g.splashes.filter((s) => s.life > 0);
  for (const f of g.fish) {
    f.wobble += dt * 3;
    if (f.state === 'swim') {
      f.x += f.dir * f.speed * dt;
      if (f.x < 225) f.dir = 1;
      if (f.x > W - 34) f.dir = -1;
    }
  }
  if (g.mode === 'title' || g.mode === 'dayend') return;
  g.dayLeft -= dt;
  if (g.dayLeft <= 0) {
    g.dayLeft = 0; g.mode = 'dayend'; g.message = 'dayend';
    g.bobber = null; g.hooked = null;
    banner(g, `Dark. ${g.catches.length} fish · ${g.coins} coins unspent.`, 99);
    return;
  }
  if (g.mode === 'charging') g.charge = Math.min(1, g.charge + dt * 0.85);
  if (g.mode === 'flying' && g.bobber) {
    g.bobber.t += dt * 1.7;
    const t = Math.min(1, g.bobber.t);
    g.bobber.x = g.bobber.fromX + (g.bobber.toX - g.bobber.fromX) * t;
    g.bobber.y = g.bobber.fromY + (g.bobber.toY - g.bobber.fromY) * t - Math.sin(t * Math.PI) * 130;
    if (t >= 1) landBobber(g);
  }
  if (g.mode === 'waiting' && g.time >= g.biteAt) {
    g.pendingFish = chooseBiter(g);
    g.mode = 'bite'; g.message = 'bite';
    g.biteWindow = g.time + 1.15;
    ripple(g, g.bobber.x, WATER_Y + 6, 44);
    splash(g, g.bobber.x, WATER_Y, 10);
    sfx.bite();
  }
  if (g.mode === 'bite' && g.time > g.biteWindow) {
    g.pendingFish = null; g.bobber = null;
    g.mode = 'aim'; g.message = 'lost';
    banner(g, 'It took the bait and vanished…');
  }
  if (g.mode === 'fighting' && g.hooked) {
    const f = g.hooked;
    g.runPhase += dt * (1.6 + f.sp.fight);
    const running = Math.sin(g.runPhase) > 0.25;   // fish surges in pulses
    const lineHelp = 1 - g.upgrades.line * 0.16;
    if (g.reeling) {
      g.reelProgress += dt * (running ? 0.055 : 0.16) / f.sp.fight;
      g.tension += dt * (running ? 0.52 : 0.2) * f.sp.fight * lineHelp;
      if (Math.random() < 0.3) sfx.reel();
    } else {
      g.reelProgress -= dt * 0.045 * f.sp.fight;
      g.tension -= dt * 0.55;
    }
    if (running && !g.reeling) g.tension += dt * 0.12 * f.sp.fight;
    g.tension = Math.max(0, Math.min(1.15, g.tension));
    g.reelProgress = Math.max(0, Math.min(1, g.reelProgress));
    // The hooked fish thrashes near the surface, dragged toward the dock.
    f.x = g.fisherX + 130 + (1 - g.reelProgress) * (W - g.fisherX - 260) + Math.sin(g.time * 7) * 16;
    f.y = WATER_Y + 34 + Math.abs(Math.sin(g.time * 5.2)) * 46;
    f.dir = -1;
    if (g.bobber) { g.bobber.x = f.x - f.sp.size; g.bobber.y = WATER_Y + 2; }
    if (Math.random() < dt * 6) splash(g, f.x, WATER_Y, 5);
    if (g.tension >= 1) loseFish(g, 'The line snapped! Ease off in the red.');
    else if (g.reelProgress >= 1) landFish(g);
    else if (g.reelProgress <= 0 && g.time > 2 && g.tension === 0 && !g.reeling && g.runPhase > 14) {
      loseFish(g, 'It shook the hook free…');
    }
  }
}

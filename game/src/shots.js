// Deterministic screenshot staging: ?shot=title|cast|fight|log&seed=7
// Each scene is the real game state, arranged so a still frame shows the loop.
import { WATER_Y, SPECIES } from './config.js';
import { banner, ripple, splash } from './world.js';

export function stageShot(g, name) {
  g.time = 42;
  if (name === 'title') {
    g.mode = 'title';
    g.bobber = { x: 618, y: WATER_Y + 3 };
    g.mode = 'waiting';           // line in the water behind the title card
    g.message = 'waiting';
    ripple(g, 618, WATER_Y + 6, 40);
    return 'title';
  }
  if (name === 'cast') {
    g.mode = 'waiting'; g.message = 'waiting';
    g.bobber = { x: 640, y: WATER_Y + 3 };
    g.catches = [
      { name: 'Amber Perch', kg: 1.1, coins: 14, rare: false },
      { name: 'Glass Minnow', kg: 0.3, coins: 5, rare: false },
    ];
    g.coins = 19; g.dayLeft = 142;
    ripple(g, 640, WATER_Y + 6, 46); ripple(g, 640, WATER_Y + 6, 24);
    banner(g, 'Caught Amber Perch · 1.1 kg · +14 coins', 99);
    return 'play';
  }
  if (name === 'fight') {
    const sp = SPECIES[6]; // Golden Koi
    g.mode = 'fighting'; g.message = 'fighting';
    g.hooked = { sp, x: 560, y: WATER_Y + 52, depth: 0.3, dir: -1, speed: 0, wobble: 2.1, kg: 2.8, state: 'hooked' };
    g.bobber = { x: 526, y: WATER_Y + 2 };
    g.tension = 0.62; g.reelProgress = 0.48; g.reeling = true;
    g.catches = [
      { name: 'Ember Trout', kg: 2.4, coins: 44, rare: false },
      { name: 'Violet Bream', kg: 1.6, coins: 29, rare: false },
      { name: 'Amber Perch', kg: 0.9, coins: 12, rare: false },
    ];
    g.coins = 85; g.dayLeft = 104;
    splash(g, 560, WATER_Y, 22); ripple(g, 560, WATER_Y + 6, 54);
    return 'play';
  }
  if (name === 'log') {
    g.mode = 'bite'; g.message = 'bite';
    const sp = SPECIES[7]; // Lantern Leviathan
    g.pendingFish = { sp, x: 612, y: WATER_Y + 66, depth: 0.35, dir: -1, speed: 0, wobble: 1.2, kg: 6.4, state: 'bite' };
    g.bobber = { x: 646, y: WATER_Y - 4 };
    g.catches = [
      { name: 'Moon Catfish', kg: 3.9, coins: 71, rare: true },
      { name: 'Golden Koi', kg: 2.2, coins: 128, rare: true },
      { name: 'Ember Trout', kg: 2.7, coins: 49, rare: false },
      { name: 'Reed Pike', kg: 1.8, coins: 23, rare: false },
      { name: 'Amber Perch', kg: 1.2, coins: 15, rare: false },
    ];
    g.coins = 166; g.dayLeft = 61;
    g.upgrades = { rod: 1, lure: 1, line: 0 };
    splash(g, 646, WATER_Y, 16); ripple(g, 646, WATER_Y + 6, 50);
    return 'play';
  }
  return null;
}

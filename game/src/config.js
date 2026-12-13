// Lantern Shoal tuning: the lake, the fish, the shop.
export const W = 880;
export const H = 720;
export const WATER_Y = 330;          // surface line on the canvas
export const DOCK_X = 150;           // fisher stands near here
export const DAY_SECONDS = 180;

export const SPECIES = [
  { name: 'Glass Minnow',   color: '#bfe8ef', belly: '#eefbfd', minKg: 0.1, maxKg: 0.5,  value: 4,   fight: 0.35, rarity: 30, size: 15 },
  { name: 'Amber Perch',    color: '#e8a33d', belly: '#ffe0ae', minKg: 0.4, maxKg: 1.4,  value: 10,  fight: 0.55, rarity: 24, size: 22 },
  { name: 'Reed Pike',      color: '#5d9c59', belly: '#d8ecc2', minKg: 0.8, maxKg: 2.6,  value: 18,  fight: 0.75, rarity: 16, size: 30 },
  { name: 'Violet Bream',   color: '#8a6fd6', belly: '#e2d7ff', minKg: 0.6, maxKg: 2.0,  value: 24,  fight: 0.7,  rarity: 12, size: 26 },
  { name: 'Ember Trout',    color: '#d95f43', belly: '#ffd9c4', minKg: 1.0, maxKg: 3.2,  value: 36,  fight: 0.95, rarity: 8,  size: 30 },
  { name: 'Moon Catfish',   color: '#4a5f8a', belly: '#c9d6f2', minKg: 1.8, maxKg: 5.0,  value: 55,  fight: 1.15, rarity: 5,  size: 38 },
  { name: 'Golden Koi',     color: '#f2c531', belly: '#fff3c4', minKg: 1.2, maxKg: 3.6,  value: 110, fight: 1.05, rarity: 3,  size: 34 },
  { name: 'Lantern Leviathan', color: '#2ec4b6', belly: '#d2fff6', minKg: 4.0, maxKg: 9.5, value: 220, fight: 1.45, rarity: 2, size: 52 },
];

export const SHOP = [
  { id: 'rod',  name: 'Longer rod',   desc: 'Cast farther, reach the deep shoal', prices: [40, 90, 170] },
  { id: 'lure', name: 'Bright lure',  desc: 'Fish bite sooner, rarer fish notice', prices: [35, 80, 150] },
  { id: 'line', name: 'Strong line',  desc: 'Tension climbs slower while reeling', prices: [35, 85, 160] },
];

export const HINTS = {
  aim: 'Hold the mouse (or Space) to charge a cast, release to throw.',
  charging: 'Release to cast — the farther, the deeper the fish…',
  flying: 'The bobber is away…',
  waiting: 'Watch the bobber. Strike the instant you see !',
  bite: 'NOW! Click or press Space to strike!',
  fighting: 'Hold to reel. Ease off before tension hits the red!',
  caught: 'Landed! Coins paid. Cast again when ready.',
  lost: 'It slipped away. Cast again.',
  dayend: 'Dark has fallen. Press R for a new dusk.',
};

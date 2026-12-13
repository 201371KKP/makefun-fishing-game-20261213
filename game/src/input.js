// Keyboard + mouse: hold to charge/reel, release to cast, click to strike.
import { beginCharge, releaseCast, strike, buy, startDay } from './world.js';
import { toggleMute } from './audio.js';

export function attachInput(g, canvas, onChange) {
  const press = () => {
    if (g.mode === 'title' || g.mode === 'dayend') return;
    if (g.mode === 'aim') beginCharge(g);
    else if (g.mode === 'bite' || g.mode === 'waiting') strike(g);
    else if (g.mode === 'fighting') g.reeling = true;
    onChange();
  };
  const release = () => {
    if (g.mode === 'charging') releaseCast(g);
    g.reeling = false;
    onChange();
  };
  canvas.addEventListener('mousedown', (e) => { e.preventDefault(); press(); });
  window.addEventListener('mouseup', release);
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    g.aimX = (e.clientX - r.left) * (canvas.width / r.width);
  });
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.code === 'Space') { e.preventDefault(); press(); }
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') g.fisherX = Math.max(96, g.fisherX - 18);
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') g.fisherX = Math.min(196, g.fisherX + 18);
    else if (e.code === 'Digit1') buy(g, 0);
    else if (e.code === 'Digit2') buy(g, 1);
    else if (e.code === 'Digit3') buy(g, 2);
    else if (e.code === 'KeyM') toggleMute();
    else if (e.code === 'KeyR') startDay(g);
    else if (e.code === 'Enter' && (g.mode === 'title' || g.mode === 'dayend')) startDay(g);
    onChange();
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') release();
  });
  return { press, release };
}

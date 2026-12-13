// Canvas painting for Lantern Shoal: dusk sky, dock, water, fish, line.
import { W, H, WATER_Y } from './config.js';
import { rodTip } from './world.js';

function grad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

function drawSky(ctx, g) {
  ctx.fillStyle = grad(ctx, 0, WATER_Y, [[0, '#2b3a6e'], [0.55, '#b65c7a'], [1, '#f2a65a']]);
  ctx.fillRect(0, 0, W, WATER_Y);
  // low sun + glow
  const sun = ctx.createRadialGradient(660, 286, 8, 660, 286, 190);
  sun.addColorStop(0, 'rgba(255,226,160,0.95)');
  sun.addColorStop(0.25, 'rgba(255,190,110,0.55)');
  sun.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = sun; ctx.fillRect(430, 60, 450, WATER_Y - 40);
  ctx.fillStyle = '#ffe9b8';
  ctx.beginPath(); ctx.arc(660, 288, 34, 0, Math.PI * 2); ctx.fill();
  // stars up top
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W, y = (i * 67) % 130;
    ctx.fillRect(x, y, i % 5 === 0 ? 2.4 : 1.4, i % 5 === 0 ? 2.4 : 1.4);
  }
  // far hills
  ctx.fillStyle = '#3d4a7d';
  ctx.beginPath(); ctx.moveTo(0, WATER_Y);
  for (const [x, y] of [[0, 268], [140, 216], [300, 262], [470, 198], [640, 252], [790, 222], [880, 264], [880, WATER_Y]]) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c3862';
  ctx.beginPath(); ctx.moveTo(0, WATER_Y);
  for (const [x, y] of [[0, 302], [200, 262], [420, 300], [620, 268], [880, 306], [880, WATER_Y]]) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
  // pine silhouettes on the far shore
  ctx.fillStyle = '#1d2749';
  for (let i = 0; i < 17; i++) {
    const x = 250 + i * 38 + ((i * 29) % 13), h = 34 + ((i * 17) % 26), y = WATER_Y - 4;
    ctx.beginPath();
    ctx.moveTo(x, y - h); ctx.lineTo(x - 11, y); ctx.lineTo(x + 11, y); ctx.closePath(); ctx.fill();
    ctx.fillRect(x - 2, y - 6, 4, 8);
  }
  // drifting birds
  ctx.strokeStyle = 'rgba(30,30,60,0.8)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const x = ((g.time * 14 + i * 210) % (W + 80)) - 40, y = 74 + i * 26 + Math.sin(g.time + i) * 4;
    const flap = Math.sin(g.time * 6 + i * 2) * 5;
    ctx.beginPath();
    ctx.moveTo(x - 11, y + flap); ctx.quadraticCurveTo(x, y - 4, x, y);
    ctx.quadraticCurveTo(x, y - 4, x + 11, y + flap); ctx.stroke();
  }
}

function drawWater(ctx, g) {
  ctx.fillStyle = grad(ctx, WATER_Y, H, [[0, '#2e7f96'], [0.35, '#1d5d7d'], [1, '#0c2f4d']]);
  ctx.fillRect(0, WATER_Y, W, H - WATER_Y);
  // sun glitter path
  for (let i = 0; i < 70; i++) {
    const y = WATER_Y + 8 + i * 5.2;
    const spread = 26 + i * 1.5;
    const x = 660 + Math.sin(i * 12.9898) * spread + Math.sin(g.time * 2 + i) * 7;
    ctx.fillStyle = `rgba(255,205,130,${Math.max(0.05, 0.5 - i * 0.006)})`;
    ctx.fillRect(x, y, 16 + (i % 4) * 9, 2.4);
  }
  // gentle surface waves
  ctx.strokeStyle = 'rgba(190,240,245,0.35)'; ctx.lineWidth = 1.6;
  for (let row = 0; row < 5; row++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = WATER_Y + 12 + row * 34 + Math.sin(x * 0.03 + g.time * 1.7 + row * 2) * 2.6;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // light rays + rising bubbles
  ctx.fillStyle = 'rgba(150,225,235,0.055)';
  for (let i = 0; i < 5; i++) {
    const x = 330 + i * 120 + Math.sin(g.time * 0.4 + i) * 12;
    ctx.beginPath();
    ctx.moveTo(x, WATER_Y); ctx.lineTo(x + 42, WATER_Y);
    ctx.lineTo(x + 96, H); ctx.lineTo(x + 18, H); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(220,250,255,0.5)';
  for (let i = 0; i < 26; i++) {
    const x = 250 + ((i * 97) % 600);
    const y = H - ((g.time * (16 + (i % 5) * 6) + i * 83) % (H - WATER_Y - 30));
    ctx.beginPath(); ctx.arc(x, y, 1.6 + (i % 3), 0, Math.PI * 2); ctx.stroke();
  }
  // weed beds
  ctx.strokeStyle = 'rgba(46,140,105,0.75)'; ctx.lineWidth = 3;
  for (let i = 0; i < 22; i++) {
    const x = 260 + i * 29 + ((i * 13) % 9);
    const sway = Math.sin(g.time * 1.3 + i) * 7;
    ctx.beginPath(); ctx.moveTo(x, H);
    ctx.quadraticCurveTo(x + sway, H - 44, x + sway * 1.7, H - 74 - ((i * 19) % 34)); ctx.stroke();
  }
}

export function drawFish(ctx, f, alpha = 1, hooked = false) {
  const s = f.sp.size;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(f.x, f.y + Math.sin(f.wobble) * 3);
  ctx.scale(f.dir, 1);
  if (hooked) ctx.rotate(Math.sin(f.wobble * 2.4) * 0.35);
  // tail
  const wag = Math.sin(f.wobble * 2.2) * s * 0.22;
  ctx.fillStyle = f.sp.color;
  ctx.beginPath();
  ctx.moveTo(-s * 0.85, 0);
  ctx.lineTo(-s * 1.45, -s * 0.52 + wag);
  ctx.lineTo(-s * 1.45, s * 0.52 + wag);
  ctx.closePath(); ctx.fill();
  // body
  const body = ctx.createLinearGradient(0, -s * 0.55, 0, s * 0.55);
  body.addColorStop(0, f.sp.color); body.addColorStop(1, f.sp.belly);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-s, 0);
  ctx.quadraticCurveTo(-s * 0.2, -s * 0.62, s * 0.72, -s * 0.3);
  ctx.quadraticCurveTo(s * 1.12, 0, s * 0.72, s * 0.3);
  ctx.quadraticCurveTo(-s * 0.2, s * 0.62, -s, 0);
  ctx.fill();
  // fin + stripes
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath();
  ctx.moveTo(-s * 0.1, -s * 0.42); ctx.lineTo(s * 0.28, -s * 0.78); ctx.lineTo(s * 0.44, -s * 0.34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,30,60,0.28)'; ctx.lineWidth = 2;
  for (const off of [-0.35, 0.02, 0.38]) {
    ctx.beginPath();
    ctx.moveTo(s * off, -s * 0.42);
    ctx.quadraticCurveTo(s * (off + 0.14), 0, s * off, s * 0.42);
    ctx.stroke();
  }
  // eye + mouth
  ctx.fillStyle = '#12203a';
  ctx.beginPath(); ctx.arc(s * 0.72, -s * 0.1, Math.max(2, s * 0.09), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(s * 0.75, -s * 0.14, Math.max(0.8, s * 0.035), 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(18,32,58,0.7)';
  ctx.beginPath(); ctx.arc(s * 0.94, s * 0.08, s * 0.14, 0.4, 2.4); ctx.stroke();
  ctx.restore();
}

function drawDockAndFisher(ctx, g) {
  // posts + planks
  ctx.fillStyle = '#4a3220';
  for (const x of [26, 96, 176, 238]) ctx.fillRect(x, WATER_Y - 34, 15, 120);
  ctx.fillStyle = '#7a5636';
  ctx.fillRect(0, WATER_Y - 46, 272, 17);
  ctx.strokeStyle = 'rgba(40,24,10,0.6)'; ctx.lineWidth = 2;
  for (let x = 24; x < 272; x += 34) { ctx.beginPath(); ctx.moveTo(x, WATER_Y - 46); ctx.lineTo(x, WATER_Y - 29); ctx.stroke(); }
  // crates, bucket, lantern
  ctx.fillStyle = '#8a653c'; ctx.fillRect(18, WATER_Y - 86, 44, 40);
  ctx.strokeStyle = '#5d4225'; ctx.strokeRect(18, WATER_Y - 86, 44, 40);
  ctx.beginPath(); ctx.moveTo(18, WATER_Y - 86); ctx.lineTo(62, WATER_Y - 46);
  ctx.moveTo(62, WATER_Y - 86); ctx.lineTo(18, WATER_Y - 46); ctx.stroke();
  ctx.fillStyle = '#37506e';
  ctx.beginPath();
  ctx.moveTo(226, WATER_Y - 78); ctx.lineTo(262, WATER_Y - 78);
  ctx.lineTo(256, WATER_Y - 46); ctx.lineTo(232, WATER_Y - 46); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#bfe8ef';
  ctx.beginPath(); ctx.ellipse(244, WATER_Y - 78, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  const glow = ctx.createRadialGradient(84, WATER_Y - 118, 3, 84, WATER_Y - 118, 66);
  glow.addColorStop(0, 'rgba(255,214,130,0.85)'); glow.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = glow; ctx.fillRect(8, WATER_Y - 196, 152, 152);
  ctx.strokeStyle = '#2c1c0e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(84, WATER_Y - 46); ctx.lineTo(84, WATER_Y - 140); ctx.stroke();
  ctx.fillStyle = '#ffca6a'; ctx.fillRect(74, WATER_Y - 132, 20, 26);
  ctx.strokeRect(74, WATER_Y - 132, 20, 26);

  // fisher: coat, hat, legs, arms to the rod
  const x = g.fisherX, feet = WATER_Y - 46;
  const lean = g.mode === 'fighting' ? -g.tension * 10 : (g.charging ? -g.charge * 12 : 0);
  ctx.strokeStyle = '#26324e'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, feet - 58); ctx.lineTo(x - 13, feet); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, feet - 58); ctx.lineTo(x + 17, feet); ctx.stroke();
  ctx.fillStyle = '#c65b39';
  ctx.beginPath();
  ctx.moveTo(x - 19, feet - 52); ctx.lineTo(x - 13 + lean, feet - 118);
  ctx.lineTo(x + 17 + lean, feet - 118); ctx.lineTo(x + 21, feet - 52);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(x + 2 + lean, feet - 134, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#37506e';
  ctx.beginPath(); ctx.ellipse(x + 2 + lean, feet - 146, 25, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 11 + lean, feet - 164, 27, 19);
  // rod, bent by charge / tension
  const hand = { x: x + 26 + lean, y: feet - 92 };
  const tip = rodTip(g);
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(x - 6 + lean, feet - 74);
  ctx.quadraticCurveTo(hand.x + 44, hand.y - 66, tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = '#e8b08a'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(x + 8 + lean, feet - 106); ctx.lineTo(hand.x, hand.y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 4 + lean, feet - 96); ctx.lineTo(hand.x - 12, hand.y + 14); ctx.stroke();
  // reel
  ctx.fillStyle = '#c9973f';
  ctx.beginPath(); ctx.arc(hand.x + 4, hand.y + 9, 8, 0, Math.PI * 2); ctx.fill();
  return tip;
}

function drawLineAndBobber(ctx, g, tip) {
  if (!g.bobber) {
    // idle lure dangling from the tip
    const sway = Math.sin(g.time * 2) * 5;
    ctx.strokeStyle = 'rgba(240,248,255,0.85)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo(tip.x + 8, tip.y + 44, tip.x + sway, tip.y + 84); ctx.stroke();
    ctx.fillStyle = '#e0453a';
    ctx.beginPath(); ctx.arc(tip.x + sway, tip.y + 88, 5, 0, Math.PI * 2); ctx.fill();
    return;
  }
  const b = g.bobber;
  const bobY = (g.mode === 'waiting' || g.mode === 'bite')
    ? WATER_Y + 3 + Math.sin(g.time * 3.2) * 2.4 - (g.mode === 'bite' ? 7 : 0)
    : b.y;
  ctx.strokeStyle = g.mode === 'fighting' && g.tension > 0.78 ? '#ff6b5e' : 'rgba(240,248,255,0.92)';
  ctx.lineWidth = g.mode === 'fighting' ? 2.2 : 1.5;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  const sag = g.mode === 'fighting' ? 6 : 42;
  ctx.quadraticCurveTo((tip.x + b.x) / 2, Math.min(tip.y, bobY) + sag, b.x, bobY);
  ctx.stroke();
  // bobber: red top, white belly
  ctx.fillStyle = '#e0453a';
  ctx.beginPath(); ctx.arc(b.x, bobY, 8, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff7e8';
  ctx.beginPath(); ctx.arc(b.x, bobY, 8, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = 'rgba(20,30,50,0.5)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(b.x, bobY, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#2c1c0e'; ctx.fillRect(b.x - 1.2, bobY - 17, 2.4, 10);
  if (g.mode === 'bite') {
    ctx.fillStyle = '#ffe14d';
    ctx.font = 'bold 52px Georgia, serif'; ctx.textAlign = 'center';
    ctx.strokeStyle = '#7a2c12'; ctx.lineWidth = 6;
    ctx.strokeText('!', b.x, bobY - 34);
    ctx.fillText('!', b.x, bobY - 34);
  }
}

function drawHud(ctx, g) {
  ctx.textAlign = 'left';
  if (g.mode === 'charging') {
    ctx.fillStyle = 'rgba(10,18,36,0.72)';
    ctx.beginPath(); ctx.roundRect(300, 26, 380, 46, 10); ctx.fill();
    ctx.fillStyle = '#ffe3a3'; ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText('CAST POWER', 318, 56);
    ctx.fillStyle = '#233657'; ctx.fillRect(452, 40, 208, 18);
    const p = ctx.createLinearGradient(452, 0, 660, 0);
    p.addColorStop(0, '#57c7b8'); p.addColorStop(0.7, '#ffd98a'); p.addColorStop(1, '#ff6b5e');
    ctx.fillStyle = p; ctx.fillRect(452, 40, 208 * g.charge, 18);
  }
  if (g.mode === 'fighting' && g.hooked) {
    ctx.fillStyle = 'rgba(10,18,36,0.78)';
    ctx.beginPath(); ctx.roundRect(238, 22, 560, 92, 12); ctx.fill();
    ctx.fillStyle = '#ffe3a3'; ctx.font = 'bold 23px Georgia, serif';
    ctx.fillText(`${g.hooked.sp.name} · ${g.hooked.kg.toFixed(1)} kg — reel it in!`, 258, 54);
    ctx.font = '16px Georgia, serif'; ctx.fillStyle = '#b9c4de';
    ctx.fillText('TENSION', 258, 82); ctx.fillText('REEL', 258, 104);
    // tension bar with green / amber / red zones
    ctx.fillStyle = '#2e9e6b'; ctx.fillRect(340, 68, 250, 16);
    ctx.fillStyle = '#e8a33d'; ctx.fillRect(590, 68, 92, 16);
    ctx.fillStyle = '#d63c30'; ctx.fillRect(682, 68, 92, 16);
    ctx.fillStyle = '#fff';
    ctx.fillRect(340 + 434 * Math.min(1, g.tension) - 3, 63, 6, 26);
    ctx.fillStyle = '#233657'; ctx.fillRect(340, 92, 434, 13);
    ctx.fillStyle = '#57c7b8'; ctx.fillRect(340, 92, 434 * g.reelProgress, 13);
    ctx.fillStyle = g.reeling ? '#ffd98a' : '#93a3c4'; ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(g.reeling ? 'REELING…' : 'hold to reel', 778, 54);
    ctx.textAlign = 'left';
  }
  if (g.mode === 'aim' || g.mode === 'waiting' || g.mode === 'bite') {
    ctx.fillStyle = 'rgba(10,18,36,0.55)';
    ctx.beginPath(); ctx.roundRect(560, 24, 296, 40, 10); ctx.fill();
    ctx.fillStyle = '#e8eefc'; ctx.font = '17px Georgia, serif';
    const label = g.mode === 'aim' ? 'Hold to charge a cast' : g.mode === 'waiting' ? 'Waiting for a bite…' : 'STRIKE NOW!';
    ctx.fillText(label, 578, 50);
  }
}

export function draw(ctx, g) {
  ctx.clearRect(0, 0, W, H);
  drawSky(ctx, g);
  drawWater(ctx, g);
  // ambient fish under the surface, clearer near the top
  for (const f of g.fish) {
    if (g.hooked === f) continue;
    drawFish(ctx, f, 0.92 - f.depth * 0.42);
  }
  if (g.pendingFish && g.mode === 'bite') drawFish(ctx, g.pendingFish, 1);
  if (g.hooked) drawFish(ctx, g.hooked, 1, true);
  // reeds at the right bank
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) {
    const x = 812 + i * 8, sway = Math.sin(g.time * 1.4 + i) * 5;
    ctx.beginPath(); ctx.moveTo(x, WATER_Y + 26);
    ctx.quadraticCurveTo(x + sway, WATER_Y - 40, x + sway * 1.6, WATER_Y - 82 - (i % 4) * 16); ctx.stroke();
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(x + sway * 1.6 - 3, WATER_Y - 104 - (i % 4) * 16, 6, 24);
  }
  const tip = drawDockAndFisher(ctx, g);
  drawLineAndBobber(ctx, g, tip);
  // ripples + splashes
  for (const r of g.ripples) {
    ctx.strokeStyle = `rgba(220,250,255,${Math.max(0, r.a)})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(230,252,255,0.9)';
  for (const s of g.splashes) { ctx.beginPath(); ctx.arc(s.x, s.y, 2.6, 0, Math.PI * 2); ctx.fill(); }
  drawHud(ctx, g);
}

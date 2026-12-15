// Canvas painting for Twinlight Atelier: layered diorama backgrounds plus
// one small painter per object kind. Everything is vector shapes with soft
// outlines and highlights — no images, no network.
import { makeRng } from './logic.js';

const INK = 'rgba(38,32,54,.55)';
function shape(ctx, fill, path) { ctx.beginPath(); path(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); }
function circ(ctx, x, y, r, fill) { shape(ctx, fill, () => ctx.arc(x, y, r, 0, 7)); }
function rect(ctx, x, y, w, h, fill, r = 3) { shape(ctx, fill, () => ctx.roundRect(x, y, w, h, r)); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) { shape(ctx, fill, () => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); }); }
function line(ctx, x1, y1, x2, y2, color, w = 3) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function paintBackground(ctx, level, x, y, w, h, decorSeed) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, level.sky[0]); g.addColorStop(.55, level.sky[1]); g.addColorStop(1, level.sky[2]);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  const rng = makeRng(decorSeed);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  // distant silhouette band (hills / rooftops / dunes), same on both panels
  ctx.fillStyle = 'rgba(255,255,255,.20)';
  ctx.beginPath(); ctx.moveTo(x, y + h * .62);
  for (let i = 0; i <= 8; i++) ctx.lineTo(x + (w / 8) * i, y + h * (.52 + rng() * .14));
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  // ground / water
  ctx.fillStyle = level.ground; ctx.fillRect(x, y + h * .68, w, h * .32);
  ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(x, y + h * .68, w, 5);
  // seeded speckle decor: waves, grass, snow, bubbles or cobbles by theme
  for (let i = 0; i < 90; i++) {
    const dx = x + rng() * w, dy = y + h * (.70 + rng() * .28), s = 3 + rng() * 9;
    ctx.strokeStyle = level.bg === 'winter' ? 'rgba(140,175,220,.5)' : 'rgba(255,255,255,.35)';
    ctx.lineWidth = 2; ctx.beginPath();
    if (level.bg === 'forest' || level.bg === 'market') { ctx.moveTo(dx, dy); ctx.lineTo(dx + s * .4, dy - s); ctx.lineTo(dx + s * .8, dy); }
    else ctx.arc(dx, dy, s, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  // festoon bunting for market/town/winter; god-rays for harbor/reef
  if (['market', 'town', 'winter'].includes(level.bg)) {
    for (let s = 0; s < 2; s++) {
      const y0 = y + h * (.06 + s * .13);
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + w / 2, y0 + h * .16, x + w, y0);
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 1; i < 12; i++) {
        const t = i / 12, bx = x + w * t, by = y0 + h * .16 * 2 * t * (1 - t) * 2 * .5 + 4;
        ctx.fillStyle = ['#ffd166', '#f15bb5', '#2fb8a6', '#e5484d'][i % 4];
        ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, 7); ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = 'rgba(255,255,220,.10)';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); const rx = x + w * (.12 + i * .24); ctx.moveTo(rx, y); ctx.lineTo(rx + w * .09, y); ctx.lineTo(rx + w * .2, y + h * .68); ctx.lineTo(rx + w * .02, y + h * .68); ctx.closePath(); ctx.fill(); }
  }
  // sky sparkle / plankton / snow
  for (let i = 0; i < 46; i++) {
    ctx.fillStyle = `rgba(255,255,255,${.25 + rng() * .5})`;
    ctx.beginPath(); ctx.arc(x + rng() * w, y + rng() * h * .6, 1 + rng() * 2.2, 0, 7); ctx.fill();
  }
  // vignette
  const v = ctx.createRadialGradient(x + w / 2, y + h / 2, h * .35, x + w / 2, y + h / 2, h * .95);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,16,40,.20)');
  ctx.fillStyle = v; ctx.fillRect(x, y, w, h);
  ctx.restore();
}

const PAINTERS = {
  sun(c, u, col) { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(c, Math.cos(a) * u * .62, Math.sin(a) * u * .62, Math.cos(a) * u * .92, Math.sin(a) * u * .92, col, u * .12); } circ(c, 0, 0, u * .55, col); circ(c, -u * .16, -u * .16, u * .16, 'rgba(255,255,255,.65)'); },
  moon(c, u, col) { shape(c, col, () => { c.arc(0, 0, u * .55, Math.PI * .42, Math.PI * 1.58); c.arc(u * .34, -u * .1, u * .46, Math.PI * 1.45, Math.PI * .55, true); c.closePath(); }); circ(c, -u * .3, u * .22, u * .07, 'rgba(190,160,90,.5)'); },
  cloud(c, u, col) { circ(c, -u * .38, u * .08, u * .34, col); circ(c, 0, -u * .14, u * .44, col); circ(c, u * .4, u * .08, u * .32, col); rect(c, -u * .62, u * .02, u * 1.24, u * .34, col, u * .16); },
  bird(c, u, col) { c.beginPath(); c.arc(-u * .3, 0, u * .34, Math.PI * 1.15, Math.PI * 1.95); c.arc(u * .3, 0, u * .34, Math.PI * 1.05, Math.PI * 1.85); c.strokeStyle = col; c.lineWidth = u * .13; c.lineCap = 'round'; c.stroke(); },
  star(c, u, col) { shape(c, col, () => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? u * .24 : u * .55; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); }); },
  lighthouse(c, u, col, d) { tri(c, -u * .34, u * .62, u * .34, u * .62, u * .2, -u * .42, '#ffffff'); for (let i = 0; i < d; i++) rect(c, -u * (.3 - i * .035), u * (.34 - i * .3), u * (.6 - i * .07), u * .17, col, 2); rect(c, -u * .2, -u * .66, u * .4, u * .26, '#ffe9a8'); tri(c, -u * .3, -u * .66, u * .3, -u * .66, 0, -u * .95, shade(col, .8)); },
  house(c, u, col, d) { rect(c, -u * .48, -u * .05, u * .96, u * .68, col); tri(c, -u * .6, -u * .05, u * .6, -u * .05, 0, -u * .62, shade(col, .62)); rect(c, -u * .13, u * .22, u * .26, u * .41, '#5e4636'); for (let i = 0; i < d; i++) rect(c, -u * .38 + (i % 2) * u * .52, u * .08 + Math.floor(i / 2) * u * .3, u * .2, u * .2, '#ffe9a8', 2); },
  tree(c, u, col, d) { rect(c, -u * .09, u * .18, u * .18, u * .48, '#7c5636'); circ(c, 0, -u * .22, u * .5, col); circ(c, -u * .36, u * .08, u * .34, shade(col, 1.12)); circ(c, u * .36, u * .08, u * .34, shade(col, .9)); for (let i = 0; i < d; i++) circ(c, -u * .3 + i * u * .22, -u * .3 + (i % 2) * u * .34, u * .07, '#e5484d'); },
  pine(c, u, col, d) { rect(c, -u * .08, u * .42, u * .16, u * .3, '#6b4a2e'); for (let i = 0; i < d; i++) { const wdt = u * (.62 - i * .13), yy = u * (.48 - i * .3); tri(c, -wdt, yy, wdt, yy, 0, yy - u * .52, shade(col, .85 + i * .09)); } },
  boat(c, u, col, d) { line(c, 0, u * .18, 0, -u * .72, '#6b4a2e', u * .07); tri(c, u * .05, -u * .7, u * .05, u * .1, u * .52, u * .1, '#ffffff'); tri(c, -u * .05, -u * .55, -u * .05, u * .1, -u * .4, u * .1, shade(col, 1.25)); shape(c, col, () => { c.moveTo(-u * .62, u * .18); c.lineTo(u * .62, u * .18); c.lineTo(u * .42, u * .52); c.lineTo(-u * .42, u * .52); c.closePath(); }); for (let i = 0; i < d; i++) circ(c, -u * .28 + i * u * .28, u * .34, u * .06, '#ffffff'); },
  buoy(c, u, col) { tri(c, -u * .42, u * .42, u * .42, u * .42, 0, -u * .55, col); rect(c, -u * .3, u * .02, u * .6, u * .16, '#ffffff', 2); circ(c, 0, -u * .62, u * .12, '#ffd166'); },
  lantern(c, u, col) { line(c, 0, -u * .95, 0, -u * .5, INK, 2); shape(c, col, () => c.ellipse(0, 0, u * .44, u * .55, 0, 0, 7)); rect(c, -u * .2, -u * .62, u * .4, u * .14, '#5e4636', 2); rect(c, -u * .2, u * .5, u * .4, u * .14, '#5e4636', 2); line(c, 0, u * .64, 0, u * .9, '#ffd166', u * .08); circ(c, 0, 0, u * .16, 'rgba(255,240,180,.9)'); },
  stall(c, u, col, d) { rect(c, -u * .55, u * .02, u * 1.1, u * .6, '#8a5a3b'); for (let i = 0; i < d + 2; i++) rect(c, -u * .62 + i * (u * 1.24 / (d + 2)), -u * .52, u * 1.24 / (d + 2), u * .34, i % 2 ? '#ffffff' : col, 2); line(c, -u * .5, -u * .18, -u * .5, u * .62, '#6b4a2e', u * .07); line(c, u * .5, -u * .18, u * .5, u * .62, '#6b4a2e', u * .07); for (let i = 0; i < d; i++) circ(c, -u * .36 + i * u * .24, u * .3, u * .1, ['#f5a524', '#e5484d', '#2fb8a6', '#ffd166'][i % 4]); },
  crate(c, u, col, d) { rect(c, -u * .48, -u * .42, u * .96, u * .88, col); for (let i = 0; i < d; i++) line(c, -u * .48, -u * .42 + (i + 1) * u * .88 / (d + 1), u * .48, -u * .42 + (i + 1) * u * .88 / (d + 1), shade(col, .7), u * .06); line(c, -u * .48, -u * .42, u * .48, u * .46, shade(col, .8), u * .05); },
  barrel(c, u, col) { shape(c, col, () => c.ellipse(0, 0, u * .42, u * .55, 0, 0, 7)); line(c, -u * .42, -u * .22, u * .42, -u * .22, shade(col, .65), u * .09); line(c, -u * .42, u * .24, u * .42, u * .24, shade(col, .65), u * .09); },
  tent(c, u, col) { tri(c, -u * .68, u * .5, u * .68, u * .5, 0, -u * .55, col); tri(c, -u * .24, u * .5, u * .24, u * .5, 0, -u * .12, '#3a2e4a'); line(c, 0, -u * .55, 0, -u * .8, '#6b4a2e', u * .05); tri(c, 0, -u * .8, 0, -u * .6, u * .3, -u * .7, '#e5484d'); },
  fire(c, u, col) { line(c, -u * .5, u * .48, u * .5, u * .3, '#6b4a2e', u * .14); line(c, -u * .5, u * .3, u * .5, u * .48, '#8a5a3b', u * .14); shape(c, col, () => { c.moveTo(0, -u * .72); c.quadraticCurveTo(u * .48, -u * .05, u * .3, u * .34); c.quadraticCurveTo(0, u * .52, -u * .3, u * .34); c.quadraticCurveTo(-u * .48, -u * .05, 0, -u * .72); }); shape(c, '#ffd166', () => { c.moveTo(0, -u * .34); c.quadraticCurveTo(u * .26, u * .05, u * .16, u * .32); c.quadraticCurveTo(0, u * .44, -u * .16, u * .32); c.quadraticCurveTo(-u * .26, u * .05, 0, -u * .34); }); },
  mushroom(c, u, col, d) { rect(c, -u * .18, -u * .02, u * .36, u * .52, '#fff1e0', u * .12); shape(c, col, () => c.arc(0, 0, u * .58, Math.PI, 0)); for (let i = 0; i < d; i++) circ(c, -u * .34 + i * u * .3, -u * .28 + (i % 2) * u * .16, u * .09, '#ffffff'); },
  owl(c, u, col) { shape(c, col, () => c.ellipse(0, 0, u * .44, u * .56, 0, 0, 7)); circ(c, -u * .18, -u * .18, u * .17, '#ffffff'); circ(c, u * .18, -u * .18, u * .17, '#ffffff'); circ(c, -u * .18, -u * .18, u * .07, '#26203a'); circ(c, u * .18, -u * .18, u * .07, '#26203a'); tri(c, -u * .09, u * .02, u * .09, u * .02, 0, u * .18, '#f5a524'); shape(c, shade(col, 1.2), () => c.ellipse(0, u * .3, u * .26, u * .24, 0, 0, 7)); },
  cat(c, u, col) { shape(c, col, () => c.ellipse(0, u * .22, u * .48, u * .32, 0, 0, 7)); circ(c, u * .34, -u * .16, u * .3, col); tri(c, u * .14, -u * .36, u * .26, -u * .62, u * .36, -u * .38, col); tri(c, u * .4, -u * .4, u * .56, -u * .6, u * .58, -u * .32, col); c.beginPath(); c.arc(-u * .55, u * .05, u * .3, Math.PI * .4, Math.PI * 1.5); c.strokeStyle = col; c.lineWidth = u * .13; c.stroke(); circ(c, u * .44, -u * .18, u * .05, '#ffd166'); },
  fish(c, u, col) { shape(c, col, () => c.ellipse(0, 0, u * .58, u * .34, 0, 0, 7)); tri(c, -u * .5, 0, -u * .92, -u * .36, -u * .92, u * .36, shade(col, .8)); circ(c, u * .34, -u * .08, u * .07, '#26203a'); c.beginPath(); c.arc(u * .05, 0, u * .26, -1.1, 1.1); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = u * .07; c.stroke(); },
  coral(c, u, col, d) { for (let i = 0; i < d; i++) { const bx = -u * .42 + i * u * .84 / Math.max(1, d - 1), tx = bx + (i % 2 ? u * .2 : -u * .16), ty = -u * (.3 + (i % 3) * .2); line(c, bx, u * .58, tx, ty, col, u * .24); line(c, (bx + tx) / 2, (u * .58 + ty) / 2, tx + (i % 2 ? -u * .3 : u * .3), ty + u * .28, shade(col, 1.08), u * .15); circ(c, tx, ty, u * .14, shade(col, 1.25)); } },
  shell(c, u, col) { shape(c, col, () => c.arc(0, u * .3, u * .55, Math.PI, 0)); for (let i = -2; i <= 2; i++) line(c, 0, u * .3, i * u * .24, -u * .22 + Math.abs(i) * u * .1, shade(col, .75), u * .05); },
  snowman(c, u, col, d) { circ(c, 0, u * .34, u * .42, col); circ(c, 0, -u * .3, u * .3, col); rect(c, -u * .34, -u * .72, u * .68, u * .1, '#26203a'); rect(c, -u * .22, -u * 1.0, u * .44, u * .3, '#26203a'); tri(c, 0, -u * .3, u * .42, -u * .22, 0, -u * .18, '#f2762e'); circ(c, -u * .11, -u * .4, u * .045, '#26203a'); circ(c, u * .11, -u * .4, u * .045, '#26203a'); for (let i = 0; i < d; i++) circ(c, 0, u * (.16 + i * .2), u * .055, '#e5484d'); line(c, -u * .4, u * .2, -u * .78, -u * .1, '#6b4a2e', u * .07); line(c, u * .4, u * .2, u * .78, -u * .16, '#6b4a2e', u * .07); },
  lamp(c, u, col) { line(c, 0, u * .62, 0, -u * .4, '#3a3550', u * .1); circ(c, 0, -u * .52, u * .3, 'rgba(255,217,102,.35)'); circ(c, 0, -u * .52, u * .18, col); rect(c, -u * .2, u * .58, u * .4, u * .1, '#3a3550'); },
  sign(c, u, col, d) { line(c, 0, u * .62, 0, -u * .1, '#6b4a2e', u * .1); rect(c, -u * .55, -u * .58, u * 1.1, u * .52, col, u * .08); for (let i = 0; i < d; i++) line(c, -u * .38, -u * .42 + i * u * .2, u * .38 - (i % 2) * u * .2, -u * .42 + i * u * .2, '#5e4636', u * .07); },
  flag(c, u, col) { line(c, -u * .3, u * .62, -u * .3, -u * .62, '#6b4a2e', u * .07); shape(c, col, () => { c.moveTo(-u * .3, -u * .62); c.quadraticCurveTo(u * .15, -u * .78, u * .58, -u * .55); c.quadraticCurveTo(u * .15, -u * .34, -u * .3, -u * .22); c.closePath(); }); },
  kite(c, u, col) { shape(c, col, () => { c.moveTo(0, -u * .62); c.lineTo(u * .44, 0); c.lineTo(0, u * .68); c.lineTo(-u * .44, 0); c.closePath(); }); line(c, 0, -u * .62, 0, u * .68, 'rgba(255,255,255,.7)', u * .05); c.beginPath(); c.moveTo(0, u * .68); c.quadraticCurveTo(u * .3, u * .95, -u * .1, u * 1.15); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); },
  balloon(c, u, col, d) { shape(c, col, () => c.ellipse(0, -u * .18, u * .46, u * .56, 0, 0, 7)); for (let i = 0; i < d; i++) line(c, -u * .46 + (i + 1) * u * .92 / (d + 1), -u * .68, -u * .3 + (i + 1) * u * .6 / (d + 1), u * .32, 'rgba(255,255,255,.65)', u * .07); tri(c, -u * .12, u * .42, u * .12, u * .42, 0, u * .62, shade(col, .8)); c.beginPath(); c.moveTo(0, u * .62); c.quadraticCurveTo(u * .2, u * .85, 0, u * 1.05); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); },
  flower(c, u, col) { line(c, 0, u * .6, 0, u * .05, '#2e7d52', u * .09); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; circ(c, Math.cos(a) * u * .3, -u * .22 + Math.sin(a) * u * .3, u * .24, col); } circ(c, 0, -u * .22, u * .18, '#ffd166'); },
  butterfly(c, u, col) { shape(c, col, () => c.ellipse(-u * .34, -u * .14, u * .36, u * .26, -.6, 0, 7)); shape(c, col, () => c.ellipse(u * .34, -u * .14, u * .36, u * .26, .6, 0, 7)); shape(c, shade(col, 1.2), () => c.ellipse(-u * .3, u * .26, u * .28, u * .2, .5, 0, 7)); shape(c, shade(col, 1.2), () => c.ellipse(u * .3, u * .26, u * .28, u * .2, -.5, 0, 7)); line(c, 0, -u * .42, 0, u * .48, '#26203a', u * .12); },
  umbrella(c, u, col) { shape(c, col, () => c.arc(0, u * .08, u * .66, Math.PI, 0)); for (let i = -2; i <= 2; i++) line(c, 0, -u * .58, i * u * .3, u * .08, 'rgba(255,255,255,.6)', u * .05); line(c, 0, u * .08, 0, u * .66, '#5e4636', u * .08); c.beginPath(); c.arc(u * .14, u * .66, u * .14, Math.PI, 0, true); c.strokeStyle = '#5e4636'; c.lineWidth = u * .08; c.stroke(); },
};

export function paintObject(ctx, obj, panel) {
  if (obj.hidden) return;
  const u = obj.s * panel.h;
  ctx.save();
  ctx.translate(panel.x + obj.x * panel.w, panel.y + obj.y * panel.h);
  if (obj.flip) ctx.scale(-1, 1);
  // soft ground shadow for grounded kinds
  if (!['sun', 'moon', 'cloud', 'bird', 'star', 'lantern', 'kite', 'balloon', 'fish', 'butterfly'].includes(obj.kind)) {
    ctx.fillStyle = 'rgba(20,16,40,.18)';
    ctx.beginPath(); ctx.ellipse(0, u * .62, u * .55, u * .13, 0, 0, 7); ctx.fill();
  }
  (PAINTERS[obj.kind] || PAINTERS.star)(ctx, u, obj.color, obj.detail || 2);
  ctx.restore();
}

export function paintPanel(ctx, level, objects, panel, decorSeed) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18); ctx.clip();
  paintBackground(ctx, level, panel.x, panel.y, panel.w, panel.h, decorSeed);
  const sorted = [...objects].sort((a, b) => a.y - b.y);
  for (const o of sorted) paintObject(ctx, o, panel);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18); ctx.stroke();
  ctx.strokeStyle = 'rgba(38,32,54,.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(panel.x + 3, panel.y + 3, panel.w - 6, panel.h - 6, 15); ctx.stroke();
}

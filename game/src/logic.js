// Pure game logic for Twinlight Atelier: seeded RNG, difference picking,
// mutation application, hit-testing and scoring. No DOM, so tests import it.

export function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeRng(seed) {
  let a = (typeof seed === 'string' ? hashSeed(seed) : seed >>> 0) || 1;
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MUTATION_KINDS = ['recolor', 'vanish', 'resize', 'flip', 'detail', 'shift'];

// Pick `count` objects spread across the panel (greedy farthest-point after a
// seeded first pick) so differences never cluster in one corner.
export function pickDifferences(objects, count, rng) {
  const pool = objects.filter((o) => o.mutable !== false);
  const picked = [pool[Math.floor(rng() * pool.length)]];
  while (picked.length < Math.min(count, pool.length)) {
    let best = null, bestScore = -1;
    for (const o of pool) {
      if (picked.includes(o)) continue;
      const d = Math.min(...picked.map((p) => Math.hypot(p.x - o.x, p.y - o.y)));
      const score = d * (0.75 + rng() * 0.5);
      if (score > bestScore) { bestScore = score; best = o; }
    }
    picked.push(best);
  }
  return picked;
}

// Decide how each picked object changes on the right panel. Kinds cycle in a
// seeded shuffle so a level mixes recolors, vanishings, resizes and more;
// 'vanish' is only used on small objects (a missing lighthouse is a giveaway
// that also looks broken), 'flip' only on asymmetric kinds.
const FLIPPABLE = new Set(['boat', 'bird', 'cat', 'owl', 'fish', 'kite', 'flag', 'umbrella', 'butterfly', 'tent', 'stall']);
const DETAILABLE = new Set(['house', 'lighthouse', 'mushroom', 'tree', 'pine', 'snowman', 'stall', 'boat', 'balloon', 'sign']);

export function assignMutations(picked, rng) {
  const kinds = [...MUTATION_KINDS];
  for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  return picked.map((obj, i) => {
    let kind = kinds[i % kinds.length];
    if (kind === 'vanish' && obj.s > 0.11) kind = 'recolor';
    if (kind === 'flip' && !FLIPPABLE.has(obj.kind)) kind = DETAILABLE.has(obj.kind) ? 'detail' : 'recolor';
    if (kind === 'detail' && !DETAILABLE.has(obj.kind)) kind = 'resize';
    if (kind === 'shift' && obj.s > 0.13) kind = 'resize';
    return { id: obj.id, kind, x: obj.x, y: obj.y, r: Math.max(0.045, obj.s * 0.72), found: false };
  });
}

// Produce the right-panel version of an object given its mutation (or null).
export function mutatedObject(obj, mutation, palette) {
  if (!mutation) return obj;
  const o = { ...obj };
  if (mutation.kind === 'vanish') o.hidden = true;
  else if (mutation.kind === 'recolor') o.color = palette[(palette.indexOf(obj.color) + 3) % palette.length] || '#e5484d';
  else if (mutation.kind === 'resize') o.s = obj.s * (obj.s > 0.09 ? 0.62 : 1.45);
  else if (mutation.kind === 'flip') o.flip = !obj.flip;
  else if (mutation.kind === 'detail') o.detail = (obj.detail || 2) + 2;
  else if (mutation.kind === 'shift') { o.x = obj.x + (obj.x < 0.5 ? 0.055 : -0.055); o.y = obj.y - 0.03; }
  return o;
}

// Which unfound difference (if any) contains panel-normalised point (x, y)?
// Panel aspect correction: x is scaled so circles stay circles on screen.
export function hitDifference(differences, x, y, aspect = 590 / 470) {
  let best = null, bestD = Infinity;
  for (const d of differences) {
    if (d.found) continue;
    const dist = Math.hypot((x - d.x) * aspect, y - d.y);
    if (dist <= d.r && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}

export function scoreForFind(streak, secondsLeft) {
  return 100 + Math.min(streak, 8) * 25 + Math.floor(secondsLeft / 10) * 5;
}
export const WRONG_PENALTY_SECONDS = 5;
export const HINT_COST = 150;

export function timeBonus(secondsLeft) { return Math.floor(Math.max(0, secondsLeft)) * 10; }

export function starsFor(mistakes, hintsUsed, secondsLeft, totalSeconds) {
  if (mistakes === 0 && hintsUsed === 0 && secondsLeft > totalSeconds * 0.35) return 3;
  if (mistakes <= 3 && hintsUsed <= 1) return 2;
  return 1;
}

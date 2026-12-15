import assert from 'node:assert';
import { LEVELS } from '../game/src/scenes.js';
import { makeRng, pickDifferences, assignMutations, mutatedObject, hitDifference, scoreForFind, starsFor } from '../game/src/logic.js';

let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// every level: enough mutable objects, diffs pickable, spread out, deterministic
for (const lv of LEVELS) {
  ok(lv.objects.length >= 20, `${lv.name} rich scene`);
  const a = assignMutations(pickDifferences(lv.objects, lv.diffs, makeRng('seed:' + lv.name)), makeRng('m'));
  const b = assignMutations(pickDifferences(lv.objects, lv.diffs, makeRng('seed:' + lv.name)), makeRng('m'));
  ok(a.length === lv.diffs, `${lv.name} diff count`);
  ok(JSON.stringify(a) === JSON.stringify(b), `${lv.name} deterministic`);
  ok(new Set(a.map((d) => d.id)).size === a.length, `${lv.name} unique diffs`);
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++)
    ok(Math.hypot(a[i].x - a[j].x, a[i].y - a[j].y) > 0.12, `${lv.name} diffs spread`);
  // each mutation visibly changes its object
  for (const d of a) {
    const obj = lv.objects.find((o) => o.id === d.id);
    const m = mutatedObject(obj, d, lv.palette);
    ok(JSON.stringify(m) !== JSON.stringify(obj), `${lv.name} ${d.kind} changes ${obj.kind}`);
    if (d.kind === 'recolor') ok(m.color !== obj.color, 'recolor differs');
    if (d.kind === 'vanish') ok(m.hidden && obj.s <= 0.11, 'vanish only small');
  }
  // hit test: centre hits, far corner misses, found diffs ignored
  const d0 = a[0];
  ok(hitDifference(a, d0.x, d0.y)?.id === d0.id, 'centre hit');
  ok(hitDifference(a, 0.001, 0.001) === null || a.some((d) => Math.hypot(d.x, d.y) < 0.1), 'corner mostly miss');
  d0.found = true; ok(hitDifference([d0], d0.x, d0.y) === null, 'found ignored');
}
// different seeds give different hunts on at least some levels
const hunts = new Set();
for (const lv of LEVELS) for (const s of [1, 2, 3, 4, 5])
  hunts.add(pickDifferences(lv.objects, lv.diffs, makeRng(s + lv.name)).map((o) => o.id).sort().join());
ok(hunts.size > LEVELS.length, `seed variety exists (${hunts.size} hunts)`);
// scoring / stars monotonic sanity
ok(scoreForFind(5, 60) > scoreForFind(0, 60), 'streak pays');
ok(starsFor(0, 0, 80, 120) === 3 && starsFor(9, 3, 5, 120) === 1, 'stars');
console.log(`all ${n} assertions passed`);

const test = require('node:test');
const assert = require('node:assert');
const { pack, asText } = require('./engine.js');
const base = { nights: 3, weather: 'mild', plans: [], limitKg: 15, bagKg: 2 };
const names = (p) => p.groups.flatMap((g) => g.items.map((i) => i.name));
const count = (p, n) => p.groups.flatMap((g) => g.items).find((i) => i.name === n)?.count;

test('weights add up', () => {
  const p = pack(base);
  assert.strictEqual(p.grams, p.groups.flatMap((g) => g.items).reduce((n, i) => n + i.g * i.count, 0));
  assert.strictEqual(p.total, p.grams + 2000);
});
test('papers and medicines are always there', () => {
  for (const limitKg of [3, 7, 23]) for (const n of ['ID or passport', 'Your medicines']) assert.ok(names(pack({ ...base, limitKg })).includes(n));
});
test('plans add the right things', () => {
  assert.ok(names(pack({ ...base, plans: ['beach'] })).includes('Swimwear'));
  assert.ok(!names(pack(base)).includes('Swimwear'));
  assert.ok(names(pack({ ...base, plans: ['work'] })).includes('Laptop and charger'));
});
test('weather changes the list', () => {
  assert.ok(names(pack({ ...base, weather: 'cold' })).includes('Thermal set'));
  assert.ok(!names(pack({ ...base, weather: 'hot' })).includes('Light sweater'));
  assert.ok(pack({ ...base, weather: 'cold' }).worn.includes('Heavy coat'));
});
test('going abroad adds an adapter', () => {
  assert.ok(names(pack({ ...base, abroad: true })).includes('Plug adapter'));
});
test('long trips do not mean endless clothes', () => {
  assert.strictEqual(count(pack({ ...base, nights: 30, limitKg: 30 }), 'Tops'), 7);
  assert.strictEqual(count(pack({ ...base, nights: 30, limitKg: 30, laundry: true }), 'Tops'), 4);
});
test('a tight limit drops nice-to-haves before anything useful', () => {
  const p = pack({ ...base, nights: 5, limitKg: 7 });
  assert.ok(p.cut.includes('Book'));
  assert.ok(p.fits);
});
test('never drops a must-have, and says so when it cannot fit', () => {
  const p = pack({ nights: 7, weather: 'cold', plans: ['work', 'party'], limitKg: 4, bagKg: 2 });
  assert.strictEqual(p.fits, false);
  assert.ok(names(p).includes('Laptop and charger'));
});
test('anything marked as fitting is within the limit', () => {
  for (const nights of [1, 4, 9, 20]) for (const weather of ['hot', 'mild', 'cold']) for (const limitKg of [7, 10, 15]) {
    const p = pack({ nights, weather, plans: ['work', 'beach'], limitKg, bagKg: 2 });
    assert.strictEqual(p.fits, p.total <= p.limit);
  }
});
test('bad numbers are tidied up', () => {
  assert.ok(pack({ ...base, nights: -4 }).grams > 0);
  assert.ok(pack({ ...base, nights: 'x' }).grams > 0);
});
test('the text list has every item', () => {
  const p = pack(base), text = asText(p);
  for (const n of names(p)) assert.ok(text.includes(n));
});

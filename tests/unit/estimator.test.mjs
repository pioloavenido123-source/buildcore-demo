import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateConstruction } from '../../src/features/estimator.ts';

// Behavioral constants intentionally independent of implementation coefficients.
const valid = () => ({
  projectType: 'residential',
  areaSqFt: 1200,
  finishTier: 'standard',
});

const expectedResidential = () => ({
  currency: 'USD',
  illustrative: true,
  disclaimer: 'Illustrative only — not a quote',
  total: 240000,
  low: 204000,
  high: 276000,
  breakdown: { materials: 120000, labor: 84000, siteManagement: 36000 },
  excludedCosts: [
    'Land acquisition',
    'Design and engineering',
    'Permits and inspections',
    'Taxes and financing',
    'Demolition and unforeseen site conditions',
  ],
});

test('returns the exact illustrative result, USD breakdown and excluded costs', () => {
  assert.deepStrictEqual(estimateConstruction(valid()), expectedResidential());
});

// Literal expected outputs prevent a copied implementation formula from being
// the only oracle; all nine supported combinations must produce actual numbers.
for (const [projectType, finishTier, total, low, high] of [
  ['residential', 'standard', 200000, 170000, 230000],
  ['residential', 'premium', 250000, 212500, 287500],
  ['residential', 'signature', 300000, 255000, 345000],
  ['commercial', 'standard', 250000, 212500, 287500],
  ['commercial', 'premium', 312500, 265625, 359375],
  ['commercial', 'signature', 375000, 318750, 431250],
  ['renovation', 'standard', 125000, 106250, 143750],
  ['renovation', 'premium', 156250, 132813, 179688],
  ['renovation', 'signature', 187500, 159375, 215625],
]) {
  test(`calculates ${projectType} / ${finishTier} at 1000 square feet`, () => {
    const result = estimateConstruction({ projectType, finishTier, areaSqFt: 1000 });
    assert.deepStrictEqual(
      { total: result.total, low: result.low, high: result.high },
      { total, low, high },
    );
    assert.equal(result.breakdown.materials, Math.round(total * 0.5));
    assert.equal(result.breakdown.labor, Math.round(total * 0.35));
    assert.equal(
      result.breakdown.materials + result.breakdown.labor + result.breakdown.siteManagement,
      total,
    );
  });
}

for (const [areaSqFt, total, low, high] of [
  [100, 20000, 17000, 23000],
  [10000, 2000000, 1700000, 2300000],
]) {
  test(`accepts inclusive area boundary ${areaSqFt}`, () => {
    const result = estimateConstruction({ ...valid(), areaSqFt });
    assert.deepStrictEqual(
      { total: result.total, low: result.low, high: result.high },
      { total, low, high },
    );
  });
}

test('preserves fractional square feet and rounds total before range and breakdown', () => {
  const result = estimateConstruction({
    projectType: 'residential',
    areaSqFt: 123.45,
    finishTier: 'premium',
  });
  assert.deepStrictEqual(result, {
    ...expectedResidential(),
    total: 30863,
    low: 26234,
    high: 35492,
    breakdown: { materials: 15432, labor: 10802, siteManagement: 4629 },
  });
});

for (const [label, input] of [
  ['undefined', undefined],
  ['null', null],
  ['array', []],
  ['string', 'residential'],
  ['number', 1200],
  ['boolean', true],
]) {
  test(`rejects ${label} top-level input with a field-readable error`, () => {
    assert.throws(() => estimateConstruction(input), {
      name: 'TypeError',
      message: /input/,
    });
  });
}

for (const [label, areaSqFt] of [
  ['undefined', undefined],
  ['null', null],
  ['empty', ''],
  ['numeric string', '1200'],
  ['boolean', true],
  ['array', [1200]],
  ['object', {}],
  ['NaN', NaN],
  ['positive infinity', Infinity],
  ['negative infinity', -Infinity],
  ['negative', -100],
  ['zero', 0],
  ['negative zero', -0],
  ['below minimum', 99.99],
  ['above maximum', 10000.01],
  ['huge finite value', Number.MAX_VALUE],
]) {
  test(`rejects ${label} area rather than coercing or clamping`, () => {
    assert.throws(() => estimateConstruction({ ...valid(), areaSqFt }), {
      name: 'RangeError',
      message: /areaSqFt/,
    });
  });
}

for (const field of ['projectType', 'finishTier']) {
  for (const [label, value] of [
    ['undefined', undefined],
    ['null', null],
    ['empty', ''],
    ['unsupported', 'unsupported'],
    ['wrong case', field === 'projectType' ? 'Residential' : 'Standard'],
    ['whitespace padded', field === 'projectType' ? ' residential ' : ' standard '],
    ['number', 1],
    ['array', ['standard']],
    ['object', {}],
    ['prototype key', '__proto__'],
    ['constructor key', 'constructor'],
    ['inherited method key', 'toString'],
  ]) {
    test(`rejects ${label} ${field} with a field-readable error`, () => {
      assert.throws(() => estimateConstruction({ ...valid(), [field]: value }), {
        name: 'RangeError',
        message: new RegExp(field),
      });
    });
  }
}

for (const field of ['areaSqFt', 'projectType', 'finishTier']) {
  test(`rejects missing ${field} instead of supplying a hidden default`, () => {
    const input = valid();
    delete input[field];
    assert.throws(() => estimateConstruction(input), {
      name: 'RangeError',
      message: new RegExp(field),
    });
  });
}

test('ignores extra fields rather than allowing an unadvertised location multiplier', () => {
  assert.deepStrictEqual(
    estimateConstruction({ ...valid(), locationMultiplier: 99, unrelated: 'ignored' }),
    expectedResidential(),
  );
});

test('is deterministic and does not mutate a frozen input', () => {
  const input = Object.freeze(valid());
  assert.deepStrictEqual(estimateConstruction(input), expectedResidential());
  assert.deepStrictEqual(estimateConstruction(input), expectedResidential());
  assert.deepStrictEqual(input, valid());
});

test('changing selections does not leave stale coefficients on a later calculation', () => {
  assert.deepStrictEqual(estimateConstruction(valid()), expectedResidential());
  assert.equal(estimateConstruction({
    projectType: 'commercial', areaSqFt: 1000, finishTier: 'signature',
  }).total, 375000);
  assert.deepStrictEqual(estimateConstruction(valid()), expectedResidential());
});

test('mutating a returned result cannot corrupt subsequent results', () => {
  const previous = estimateConstruction(valid());
  previous.total = 0;
  previous.breakdown.materials = 0;
  previous.excludedCosts.push('Injected');
  assert.deepStrictEqual(estimateConstruction(valid()), expectedResidential());
});

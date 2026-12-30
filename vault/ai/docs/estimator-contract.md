# Illustrative estimator contract

## Scope and grounding

T-06 / SPEC.md require an interactive client-only estimator, deterministic math,
and the persistent label **Illustrative only — not a quote**. ADR-001 assigns
pure arithmetic to `src/features/` and coefficient data to `src/content/`.
This contract specifies arithmetic acceptance, not completed browser acceptance.
No market-price research or real quotes underpin these invented demo numbers.

## 1. Behavioral contract

**Unit:** named synchronous export `estimateConstruction` from
`src/features/estimator.ts`. Its imports must work in Node 24 as well as the
browser (explicit `.ts` extensions for local imports; no bundler-only aliases).

**Inputs:**

```ts
{
  projectType: 'residential' | 'commercial' | 'renovation';
  areaSqFt: number; // finite, inclusive 100–10000; decimals accepted
  finishTier: 'standard' | 'premium' | 'signature';
}
```

Accept only a non-null, non-array object. Missing required fields are invalid.
Reject numeric strings rather than coercing them. Unknown extra fields are
ignored, including `locationMultiplier`: no location control or adjustment exists.
No default selections inside this function; UI defaults belong to the UI.

**Coefficients (entirely fictional):**

| Project | USD per square foot |
| --- | ---: |
| residential | 200 |
| commercial | 250 |
| renovation | 125 |

| Finish | Multiplier |
| --- | ---: |
| standard | 1 |
| premium | 1.25 |
| signature | 1.5 |

**Math:** `total = Math.round(areaSqFt * rate * multiplier)` in whole USD.
First round total, then independently round `low = total * 0.85`,
`high = total * 1.15`, `materials = total * 0.50`, and `labor = total * 0.35`
using `Math.round`. `siteManagement = total - materials - labor`, so the
breakdown always sums exactly to total. Low/high are a fictional ±15% allowance,
not a confidence interval, real accuracy claim, tax provision or contingency fee.
No intermediate rounding of rate or area; do not round range endpoints to thousands.

**Expected outputs:** exactly this public result shape (example:
residential / 1200 square feet / standard):

```json
{
  "currency": "USD",
  "illustrative": true,
  "disclaimer": "Illustrative only — not a quote",
  "total": 240000,
  "low": 204000,
  "high": 276000,
  "breakdown": {
    "materials": 120000,
    "labor": 84000,
    "siteManagement": 36000
  },
  "excludedCosts": [
    "Land acquisition",
    "Design and engineering",
    "Permits and inspections",
    "Taxes and financing",
    "Demolition and unforeseen site conditions"
  ]
}
```

The ordered exclusion strings are display-ready labels, not priced line items.
Each call returns fresh mutable result/nested objects and exclusion array;
mutating a prior result must not affect later calls or coefficient data.

**Side effects:** none. Do not mutate inputs; do not store, fetch, send, use time,
generate randomness, require a DOM, or access browser storage.

**Error conditions:** throw `TypeError` with a message containing `input` for
invalid top-level input; throw `RangeError` containing the offending field name
(`areaSqFt`, `projectType`, `finishTier`) for missing/invalid field values.
Reject unsupported enum values (including inherited object keys), nonfinite area,
zero, negatives, and area outside the bounds. Validation order when several
fields are invalid is unspecified; tests isolate one invalid field at a time.

**Auth:** N/A; local, public pure calculation, no account or backend.

## 2. Layer decision

| Unit | Layer | Reason |
| --- | --- | --- |
| estimateConstruction | Unit | Pure input/output arithmetic needs no DOM, database or mocks. |
| HTTP API | N/A | No API exists or is authorized. |
| Estimator page interaction and disclosures | E2E, coordinator follow-up | Browser controls, accessible errors and desktop/mobile visuals cannot be proven by arithmetic tests; outside this worker's write scope. |

## 3. Edge-case enumeration

| Category | Required cases / rationale |
| --- | --- |
| Empty / null inputs | Reject absent/null/array/scalar input; missing fields, empty enums, null/string/undefined area. |
| Auth boundaries | N/A: public pure function has no identity or authorization. |
| Error states | Reject malformed values, NaN and infinities; no external dependencies to fail. |
| Boundary values | Accept 100 and 10000; reject zero/negative/99.99/10000.01; preserve fractional area and specified rounding; test every project/finish pair. |
| Concurrent operations | N/A: synchronous pure calculation has no shared mutable resource; output independence covered below. |
| Idempotency | Repeated calls produce identical values; frozen input remains unchanged. |
| State transitions | Alternate selections, then return to original; mutation of prior result/breakdown/exclusions does not leak into later results. |

## 4. Harness and handoff

No unit framework is installed. Per delegated scope, use Node 24 built-in
`node:test` / `node:assert/strict` and `.mjs` tests in `tests/unit/` instead
of adding Vitest or colocating tests under `src/`. Node 24 supports loading
erasable TypeScript directly. The test imports the planned module, not a stub.

Run from repository root:

```sh
node --test tests/unit/estimator.test.mjs
```

Check syntax without resolving the intentionally missing implementation:

```sh
node --check tests/unit/estimator.test.mjs
```

Before implementation the runner must exit 1 with `ERR_MODULE_NOT_FOUND` naming
`src/features/estimator.ts`; that is expected failing evidence, not a passing suite.
After implementation every numeric/error assertion must pass without changing
the tests. No package edit is necessary to run them. Coordinator may add
`"test:unit": "node --test tests/unit/estimator.test.mjs"` to package scripts
and wire it into the acceptance gate once implementation exists.

UI follow-up: retain disclosure and result disclaimer; visibly explain invented
USD/square-foot assumptions, multipliers, ±15% allowance and excluded costs.
Blank/invalid form values must display errors and never show NaN, infinity or a
stale valid result as the current estimate. Verify actual control changes and
results on desktop (1440×900) and mobile (390×844), including cold start.

## 5. Initial failing verification (2026-12-30)

- Base SHA: `d890bdb86f50f208c626b26dac946c6575826bfd`, branch `main`.
- Node: `v24.14.1`; no dependencies or shared configuration changed.
- `node --check tests/unit/estimator.test.mjs`: exit **0**.
- Independent harness smoke check (not feature acceptance): exit **0**, one
  passing test verifies assertions work and a deliberately unequal assertion
  throws `AssertionError`:

  ```sh
  node --input-type=module -e "import test from 'node:test'; import assert from 'node:assert/strict'; test('built-in harness accepts assertions and detects assertion failures', () => { assert.deepStrictEqual({value: 2}, {value: 2}); assert.throws(() => assert.equal(1, 2), {name: 'AssertionError'}); });"
  ```

- `node --test tests/unit/estimator.test.mjs`: exit **1**, expected:

  ```text
  Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/cmark/projects/piolo-portfolio/src/features/estimator.ts' imported from /home/cmark/projects/piolo-portfolio/tests/unit/estimator.test.mjs
  ```

  The runner reports one failed test file, zero passes: static import fails
  before the 66 behavior cases register. This proves absent implementation,
  not 66 independently executed failures. The file contains actual assertions,
  no snapshots, implementation mocks or placeholder failures.

Risk coverage: deterministic core flow (all nine selection combinations,
fractional rounding, inclusive bounds, exact metadata and exclusions);
invalid input and unsupported/inherited-key selections; repeated calls,
non-mutation and independent results. Auth, API, network and concurrency are
not applicable to this synchronous pure unit. Browser interaction/disclosure
acceptance remains explicitly outstanding with the coordinator.

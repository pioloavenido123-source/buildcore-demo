/** Invented portfolio-demo coefficients, not market prices. */
export const projectRates = Object.freeze({
  residential: 200,
  commercial: 250,
  renovation: 125,
})

export const finishMultipliers = Object.freeze({
  standard: 1,
  premium: 1.25,
  signature: 1.5,
})

export const excludedCosts = Object.freeze([
  'Land acquisition',
  'Design and engineering',
  'Permits and inspections',
  'Taxes and financing',
  'Demolition and unforeseen site conditions',
])

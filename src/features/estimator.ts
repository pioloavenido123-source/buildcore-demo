import { excludedCosts, finishMultipliers, projectRates } from '../content/estimator.ts'

export type ProjectType = keyof typeof projectRates
export type FinishTier = keyof typeof finishMultipliers

/** Validate at the boundary; never coerce, clamp, or supply hidden defaults. */
export function estimateConstruction(input: unknown) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('input must be an object')
  }
  const { projectType, areaSqFt, finishTier } = input as Record<string, unknown>
  if (typeof projectType !== 'string' || !Object.hasOwn(projectRates, projectType)) {
    throw new RangeError('projectType must be residential, commercial, or renovation')
  }
  if (typeof finishTier !== 'string' || !Object.hasOwn(finishMultipliers, finishTier)) {
    throw new RangeError('finishTier must be standard, premium, or signature')
  }
  if (typeof areaSqFt !== 'number' || !Number.isFinite(areaSqFt) || areaSqFt < 100 || areaSqFt > 10000) {
    throw new RangeError('areaSqFt must be a finite number from 100 to 10000')
  }
  const total = Math.round(areaSqFt * projectRates[projectType as ProjectType] * finishMultipliers[finishTier as FinishTier])
  const materials = Math.round(total * 0.5)
  const labor = Math.round(total * 0.35)
  return {
    currency: 'USD',
    illustrative: true,
    disclaimer: 'Illustrative only — not a quote',
    total,
    low: Math.round(total * 0.85),
    high: Math.round(total * 1.15),
    breakdown: { materials, labor, siteManagement: total - materials - labor },
    excludedCosts: [...excludedCosts],
  }
}

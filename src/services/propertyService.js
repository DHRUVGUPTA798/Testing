// A "service" is the only place the UI asks for data.
// TODAY: filters local mock data (with a fake delay so we can see loading states).
// LATER: replace the body with an Axios call, e.g.
//   const { data } = await api.get('/properties', { params: filters })
// Components won't need to change. That's the point of this layer.

import { properties, BUDGET_RANGES } from '../data/properties'

const FAKE_DELAY_MS = 600

export const EMPTY_FILTERS = { city: '', propertyType: '', budget: 'any' }

export function searchProperties(filters = EMPTY_FILTERS) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const range = BUDGET_RANGES.find((b) => b.value === filters.budget) ?? BUDGET_RANGES[0]

      const results = properties.filter((p) => {
        if (p.status !== 'available') return false
        if (filters.city && p.city !== filters.city) return false
        if (filters.propertyType && p.propertyType !== filters.propertyType) return false
        if (p.rent < range.min || p.rent > range.max) return false
        return true
      })

      resolve(results)
    }, FAKE_DELAY_MS)
  })
}

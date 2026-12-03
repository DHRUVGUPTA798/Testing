// Small helpers for showing values the Indian way.

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

// 22000 -> "₹22,000"   |   150000 -> "₹1,50,000" (Indian digit grouping)
export const formatINR = (amount) => inr.format(amount)

// "2026-11-15" -> "15 Nov"
export function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export const typeLabel = (type) => ({ room: 'Room', flat: 'Flat', house: 'House' })[type] ?? type

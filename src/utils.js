export function formatAmount(amount) {
  if (
    amount === null ||
    amount === undefined ||
    typeof amount !== 'number' ||
    Number.isNaN(amount)
  ) {
    return null
  }

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount)

  return formatted.replace(/\.0(?=\D*$)/, '')
}

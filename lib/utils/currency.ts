export const CURRENCY_CODES = {
  USD: "USD",
  INR: "INR",
  EUR: "EUR",
  GBP: "GBP",
} as const

export type CurrencyCode = (typeof CURRENCY_CODES)[keyof typeof CURRENCY_CODES]

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
  GBP: "£",
}

// Exchange rates (in production, fetch from API like exchangerate-api.com)
// 1 USD = ~83-84 INR (as of 2024)
export const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79,
}

export function convertCurrency(amount: number, fromCurrency: CurrencyCode, toCurrency: CurrencyCode): number {
  if (fromCurrency === toCurrency) return amount

  // Convert to USD first, then to target currency
  const amountInUSD = amount / EXCHANGE_RATES[fromCurrency]
  return Math.round(amountInUSD * EXCHANGE_RATES[toCurrency])
}

export function formatStipend(
  minAmount: number | null,
  maxAmount: number | null,
  currency: CurrencyCode = "USD",
  convertTo?: CurrencyCode,
): string {
  if (!minAmount && !maxAmount) return "Negotiable"

  let min = minAmount || 0
  let max = maxAmount || minAmount || 0

  // Convert if requested
  if (convertTo && convertTo !== currency) {
    min = convertCurrency(min, currency, convertTo)
    max = convertCurrency(max, currency, convertTo)
  }

  const symbol = CURRENCY_SYMBOLS[convertTo || currency]
  const displayCurrency = convertTo || currency

  if (min === max) {
    return `${symbol}${min.toLocaleString()} ${displayCurrency}/month`
  }

  return `${symbol}${min.toLocaleString()} - ${symbol}${max.toLocaleString()} ${displayCurrency}/month`
}

export function getCurrencyLabel(currency: CurrencyCode): string {
  const labels: Record<CurrencyCode, string> = {
    USD: "US Dollar",
    INR: "Indian Rupee",
    EUR: "Euro",
    GBP: "British Pound",
  }
  return labels[currency]
}

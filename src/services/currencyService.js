const FRANKFURTER_BASE_URL = 'https://api.frankfurter.app'
const EXCHANGE_RATE_BASE_URL = 'https://open.er-api.com/v6'

async function getFrankfurterRate(code) {
  const response = await fetch(`${FRANKFURTER_BASE_URL}/latest?from=USD&to=${code}`)

  if (!response.ok) {
    throw new Error(`Frankfurter failed with status ${response.status}.`)
  }

  const data = await response.json()
  const rate = data?.rates?.[code]

  if (rate == null) {
    throw new Error(`${code} is not available from Frankfurter.`)
  }

  return {
    from: data?.base || 'USD',
    to: code,
    rate,
    date: data?.date || null,
    skipped: false,
    unsupported: false,
    source: 'Frankfurter',
  }
}

async function getExchangeRateApiRate(code) {
  const response = await fetch(`${EXCHANGE_RATE_BASE_URL}/latest/USD`)

  if (!response.ok) {
    throw new Error(`Currency fallback failed with status ${response.status}.`)
  }

  const data = await response.json()
  const rate = data?.rates?.[code]

  if (data?.result !== 'success' || rate == null) {
    return {
      from: 'USD',
      to: code,
      rate: null,
      date: data?.time_last_update_utc || null,
      skipped: false,
      unsupported: true,
      source: 'ExchangeRate API',
    }
  }

  return {
    from: data?.base_code || 'USD',
    to: code,
    rate,
    date: data?.time_last_update_utc || null,
    skipped: false,
    unsupported: false,
    source: 'ExchangeRate API',
  }
}

export async function getUsdToCurrency(code) {
  if (!code) {
    throw new Error('No currency code provided.')
  }

  const normalizedCode = code.toUpperCase()

  if (normalizedCode === 'USD') {
    return {
      from: 'USD',
      to: 'USD',
      rate: 1,
      date: null,
      skipped: true,
      unsupported: false,
      source: 'Local',
    }
  }

  try {
    return await getFrankfurterRate(normalizedCode)
  } catch {
    return getExchangeRateApiRate(normalizedCode)
  }
}

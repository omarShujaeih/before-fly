export function getLatitude(country) {
  if (!country?.latlng || country.latlng.length < 2) {
    return null
  }
  return Number(country.latlng[0])
}

export function getLongitude(country) {
  if (!country?.latlng || country.latlng.length < 2) {
    return null
  }

  return Number(country.latlng[1])
}

export function getCurrencyCode(country) {
  if (!country?.currencies) {
    return null
  }

  const codes = Object.keys(country.currencies)
  return codes.length > 0 ? codes[0] : null
}

export function getCurrencyMeta(country, code) {
  if (!country?.currencies || !code || !country.currencies[code]) {
    return { name: 'Unknown currency', symbol: '' }
  }
  return {
    name: country.currencies[code].name || 'Unknown currency',
    symbol: country.currencies[code].symbol || '',
  }
}

export function getAirQualityLabel(pm25Value) {
  if (pm25Value == null || Number.isNaN(pm25Value)) {
    return { label: 'No data', tone: 'unknown' }
  }

  if (pm25Value <= 12) {
    return { label: 'Good', tone: 'good' }
  }

  if (pm25Value <= 35.4) {
    return { label: 'Moderate', tone: 'moderate' }
  }

  if (pm25Value <= 55.4) {
    return { label: 'Unhealthy', tone: 'unhealthy' }
  }

  return { label: 'Hazardous', tone: 'hazardous' }
}

export function getAirQualityPercent(pm25Value) {
  if (pm25Value == null || Number.isNaN(pm25Value)) {
    return 0
  }

  return Math.min(100, Math.max(0, (Number(pm25Value) / 75) * 100))
}

export function getWeatherLabel(weatherCode) {
  const code = Number(weatherCode)

  if ([0].includes(code)) return { label: 'Clear', icon: 'Sun' }
  if ([1, 2, 3].includes(code)) return { label: 'Clouds', icon: 'Cloud' }
  if ([45, 48].includes(code)) return { label: 'Fog', icon: 'Fog' }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { label: 'Rain', icon: 'Rain' }
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: 'Snow' }
  if ([95, 96, 99].includes(code)) return { label: 'Storm', icon: 'Storm' }

  return { label: 'Current', icon: 'Weather' }
}

export function formatLanguages(languages) {
  if (!languages) {
    return 'N/A'
  }

  const values = Array.isArray(languages) ? languages : Object.values(languages)
  return values.length > 0 ? values.join(', ') : 'N/A'
}


export function formatList(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return 'N/A'
  }

  return list.join(', ')
}

export function formatNumber(value, suffix = '') {
  if (value == null || Number.isNaN(value)) {
    return 'N/A'
  }

  return `${Number(value).toLocaleString()}${suffix}`
}

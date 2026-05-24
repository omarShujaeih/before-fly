const OPENAQ_BASE_URL = 'https://api.openaq.org/v3'
const OPENAQ_API_KEY = import.meta.env.VITE_OPENAQ_API_KEY
const OPEN_METEO_AIR_BASE_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'

function getOpenAqHeaders() {
  return OPENAQ_API_KEY ? { 'X-API-Key': OPENAQ_API_KEY } : {}
}

function getNearestHourlyValue(times = [], values = []) {
  const now = Date.now()
  let bestIndex = -1
  let bestDistance = Number.POSITIVE_INFINITY

  times.forEach((time, index) => {
    const value = values[index]
    if (value == null) return

    const distance = Math.abs(new Date(time).getTime() - now)
    if (distance < bestDistance) {
      bestDistance = distance
      bestIndex = index
    }
  })

  return bestIndex === -1
    ? null
    : {
        value: values[bestIndex],
        time: times[bestIndex],
      }
}

async function getOpenAqAirQuality(lat, lon) {
  if (!OPENAQ_API_KEY) {
    throw new Error('OpenAQ API key not configured.')
  }

  const url = new URL(`${OPENAQ_BASE_URL}/parameters/2/latest`)
  url.searchParams.set('coordinates', `${Number(lat).toFixed(4)},${Number(lon).toFixed(4)}`)
  url.searchParams.set('radius', '25000')
  url.searchParams.set('limit', '1')

  const response = await fetch(url, {
    headers: getOpenAqHeaders(),
  })

  if (!response.ok) {
    throw new Error(`OpenAQ failed with status ${response.status}.`)
  }

  const data = await response.json()
  const measurement = data?.results?.find((result) => result.value != null)

  if (!measurement) {
    return null
  }

  return {
    pm25: measurement.value,
    unit: measurement.parameter?.units || 'ug/m3',
    locationName: measurement.location?.name || `Station ${measurement.locationsId || ''}`.trim(),
    recordedAt: measurement.datetime?.local || measurement.datetime?.utc || null,
    source: 'OpenAQ',
  }
}

async function getOpenMeteoAirQuality(lat, lon) {
  const url = new URL(OPEN_METEO_AIR_BASE_URL)
  url.searchParams.set('latitude', lat)
  url.searchParams.set('longitude', lon)
  url.searchParams.set('hourly', 'pm2_5')
  url.searchParams.set('timezone', 'auto')
  url.searchParams.set('forecast_days', '1')

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Open-Meteo air quality failed with status ${response.status}.`)
  }

  const data = await response.json()
  const nearestReading = getNearestHourlyValue(data?.hourly?.time, data?.hourly?.pm2_5)

  if (!nearestReading) {
    return null
  }
  
  return {
    pm25: nearestReading.value,
    unit: data?.hourly_units?.pm2_5 || 'ug/m3',
    locationName: data?.timezone || 'Open-Meteo forecast grid',
    recordedAt: nearestReading.time,
    source: 'Open-Meteo',
  }
}

export async function getAirQualityByCoords(lat, lon) {
  if (lat == null || lon == null) {
    throw new Error('Missing latitude or longitude for air quality request.')
  }

  try {
    return await getOpenAqAirQuality(lat, lon)
  } catch {
    return getOpenMeteoAirQuality(lat, lon)
  }
}

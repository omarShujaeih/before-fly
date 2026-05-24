export async function getWeatherByCoords(lat, lon) {
  if (lat == null || lon == null) {
    throw new Error('Missing latitude or longitude for weather request.')
  }
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    '&current_weather=true' +
    '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum' +
    '&timezone=auto'
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API failed with status ${response.status}.`)
  }
  const data = await response.json()


  return {
    temperature: data?.current_weather?.temperature ?? null,
    windSpeed: data?.current_weather?.windspeed ?? null,
    weatherCode: data?.current_weather?.weathercode ?? null,
    highToday: data?.daily?.temperature_2m_max?.[0] ?? null,
    lowToday: data?.daily?.temperature_2m_min?.[0] ?? null,
    precipitation: data?.daily?.precipitation_sum?.[0] ?? null,
    timezone: data?.timezone ?? 'Unknown timezone',
  }
}

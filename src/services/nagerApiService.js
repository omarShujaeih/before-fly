function normalizeDate(value) {
  const date = new Date(value)
  date.setHours(0, 0, 0, 0)
  return date
}

export class NagerApiService {
  constructor(baseUrl = 'https://date.nager.at/api/v3') {
    this.baseUrl = baseUrl
  }

  async fetchHolidayYear(year, countryCode) {
    const response = await fetch(`${this.baseUrl}/PublicHolidays/${year}/${countryCode}`)

    if (response.status === 204 || response.status === 404) {
      return []
    }

    if (!response.ok) {
      throw new Error(`Nager.Date failed with status ${response.status}.`)
    }

    return response.json()
  }

  async fetchHolidays(countryCode) {
    if (!countryCode) {
      throw new Error('Country code is required for holidays.')
    }

    const today = normalizeDate(new Date())
    const currentYear = today.getFullYear()
    const thisYearHolidays = await this.fetchHolidayYear(currentYear, countryCode)
    let upcomingHolidays = thisYearHolidays.filter((holiday) => normalizeDate(holiday.date) >= today)

    if (upcomingHolidays.length === 0) {
      upcomingHolidays = await this.fetchHolidayYear(currentYear + 1, countryCode)
    }

    return upcomingHolidays
      .sort((a, b) => normalizeDate(a.date) - normalizeDate(b.date))
      .slice(0, 8)
      .map((holiday) => ({
        date: holiday.date,
        name: holiday.name,
        localName: holiday.localName,
        types: holiday.types || [],
      }))
  }
}


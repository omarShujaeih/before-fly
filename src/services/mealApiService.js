const AREA_MAP = {
  Australia: 'Australian',
  Canada: 'Canadian',
  China: 'Chinese',
  Croatia: 'Croatian',
  Egypt: 'Egyptian',
  France: 'French',
  Greece: 'Greek',
  India: 'Indian',
  Ireland: 'Irish',
  Italy: 'Italian',
  Jamaica: 'Jamaican',
  Japan: 'Japanese',
  Kenya: 'Kenyan',
  Malaysia: 'Malaysian',
  Mexico: 'Mexican',
  Morocco: 'Moroccan',
  Netherlands: 'Dutch',
  Poland: 'Polish',
  Portugal: 'Portuguese',
  Russia: 'Russian',
  Spain: 'Spanish',
  Thailand: 'Thai',
  Tunisia: 'Tunisian',
  Turkey: 'Turkish',
  Ukraine: 'Ukrainian',
  'United Kingdom': 'British',
  'United States': 'American',
  Vietnam: 'Vietnamese',
}

const MEAL_KEYWORD_FALLBACKS = {
  Jordan: 'mansaf',
  Lebanon: 'kibbeh',
  Palestine: 'makloubeh',
  Syria: 'shawarma',
}

function getMealArea(countryName) {
  if (!countryName) return null

  return AREA_MAP[countryName] || AREA_MAP[countryName.replace(/^The\s+/i, '')] || null
}

function normalizeMeal(mealDetails) {
  return {
    id: mealDetails.idMeal,
    name: mealDetails.strMeal,
    image: mealDetails.strMealThumb,
    category: mealDetails.strCategory,
    area: mealDetails.strArea,
    source: mealDetails.strSource || null,
    youtubeLink: mealDetails.strYoutube || null,
  }
}

export class MealApiService {
  constructor(baseUrl = 'https://www.themealdb.com/api/json/v1/1') {
    this.baseUrl = baseUrl
  }

  async fetchMealByArea(area) {
    const mealsResponse = await fetch(`${this.baseUrl}/filter.php?a=${encodeURIComponent(area)}`)

    if (!mealsResponse.ok) {
      throw new Error(`TheMealDB area search failed with status ${mealsResponse.status}.`)
    }

    const mealsData = await mealsResponse.json()
    const meals = mealsData?.meals || []

    if (meals.length === 0) {
      return null
    }

    const randomMeal = meals[Math.floor(Math.random() * meals.length)]
    const detailsResponse = await fetch(`${this.baseUrl}/lookup.php?i=${randomMeal.idMeal}`)

    if (!detailsResponse.ok) {
      throw new Error(`TheMealDB lookup failed with status ${detailsResponse.status}.`)
    }

    const detailsData = await detailsResponse.json()
    const mealDetails = detailsData?.meals?.[0]

    return mealDetails ? normalizeMeal(mealDetails) : null
  }

  async fetchMealByKeyword(countryName) {
    const response = await fetch(`${this.baseUrl}/search.php?s=${encodeURIComponent(countryName)}`)

    if (!response.ok) {
      throw new Error(`TheMealDB keyword search failed with status ${response.status}.`)
    }

    const data = await response.json()
    const mealDetails = data?.meals?.[0]

    return mealDetails ? normalizeMeal(mealDetails) : null
  }

  async fetchLocalMeal(countryName) {
    if (!countryName) {
      throw new Error('Country name is required for local meal.')
    }

    const area = getMealArea(countryName)
    const keyword = MEAL_KEYWORD_FALLBACKS[countryName] || countryName
    const meal = area
      ? (await this.fetchMealByArea(area)) || (await this.fetchMealByKeyword(keyword))
      : await this.fetchMealByKeyword(keyword)

    if (!meal) {
      throw new Error(`No local meal available for ${countryName}.`)
    }

    return meal
  }
}


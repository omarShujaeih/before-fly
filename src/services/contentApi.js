import { MealApiService } from './mealApiService'
import { NagerApiService } from './nagerApiService'

const nagerApiService = new NagerApiService()
const mealApiService = new MealApiService()

export function fetchHolidays(countryCode) {
  return nagerApiService.fetchHolidays(countryCode)
}

export function fetchLocalMeal(countryName) {
  return mealApiService.fetchLocalMeal(countryName)
}

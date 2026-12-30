import type { Meal } from '../data/types'

export function getMealByTime(date: Date): Meal {
  const minutes = date.getHours() * 60 + date.getMinutes()
  if (minutes < 5 * 60) return 'evening'
  if (minutes < 10 * 60 + 30) return 'morning'
  if (minutes < 14 * 60) return 'noon'
  if (minutes < 17 * 60 + 30) return 'afternoon'
  return 'evening'
}

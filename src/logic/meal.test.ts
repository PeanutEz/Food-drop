import { expect, it } from 'vitest'
import { getMealByTime } from './meal'

it.each([
  [0, 0, 'evening'],
  [4, 59, 'evening'],
  [5, 0, 'morning'],
  [10, 29, 'morning'],
  [10, 30, 'noon'],
  [13, 59, 'noon'],
  [14, 0, 'afternoon'],
  [17, 29, 'afternoon'],
  [17, 30, 'evening'],
  [23, 59, 'evening'],
] as const)('%i:%i là buổi %s', (hour, minute, meal) => {
  expect(getMealByTime(new Date(2026, 0, 1, hour, minute))).toBe(meal)
})

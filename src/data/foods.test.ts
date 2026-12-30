import { describe, expect, it } from 'vitest'
import { getPool } from '../logic/random'
import { COUNTRIES, COUNTRY_IDS, MEAL_IDS, RARITY_IDS } from './config'
import { FOODS } from './foods'

const combos = COUNTRY_IDS.flatMap((country) => MEAL_IDS.map((meal) => ({ country, meal })))

describe('FOODS', () => {
  it.each(combos)('$country/$meal có ít nhất 15 món và đủ 4 bậc', ({ country, meal }) => {
    const pool = getPool(FOODS, country, meal)
    expect(pool.length).toBeGreaterThanOrEqual(15)
    expect(new Set(pool.map((food) => food.rarity)).size).toBe(RARITY_IDS.length)
  })

  it('id không trùng', () => {
    expect(new Set(FOODS.map((food) => food.id)).size).toBe(FOODS.length)
  })

  it('tên món không trùng trong cùng một nước', () => {
    expect(new Set(FOODS.map((food) => `${food.country}/${food.name}`)).size).toBe(FOODS.length)
  })

  it('nước có ngôn ngữ riêng thì món nào cũng có localName', () => {
    const missing = FOODS.filter((food) => COUNTRIES[food.country].localLang && !food.localName)
    expect(missing).toEqual([])
  })

  it('món Đài Loan có localName toàn chữ Hán', () => {
    const wrong = FOODS.filter(
      (food) => food.country === 'tw' && !/^\p{Script=Han}+$/u.test(food.localName ?? ''),
    )
    expect(wrong).toEqual([])
  })
})

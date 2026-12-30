import { describe, expect, it } from 'vitest'
import { getPool } from '../logic/random'
import { COUNTRIES, COUNTRY_IDS, KIND_IDS, MEAL_IDS, RARITY_IDS } from './config'
import { FOODS } from './foods'

const MIN_ITEMS = { food: 15, drink: 8 }
const combos = COUNTRY_IDS.flatMap((country) =>
  MEAL_IDS.flatMap((meal) => KIND_IDS.map((kind) => ({ country, meal, kind }))),
)

describe('FOODS', () => {
  it.each(combos)('$country/$meal/$kind đủ món và đủ 4 bậc', ({ country, meal, kind }) => {
    const pool = getPool(FOODS, country, meal, kind)
    expect(pool.length).toBeGreaterThanOrEqual(MIN_ITEMS[kind])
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

describe('ảnh món', () => {
  const files = new Set(
    Object.keys(import.meta.glob('/public/foods/*.webp')).map((path) => path.replace('/public/', './')),
  )
  const credits = Object.values(
    import.meta.glob<string>('/public/nguon-anh.html', { query: '?raw', import: 'default', eager: true }),
  ).join('')

  it.each(FOODS.filter((food) => food.image))('$name có file ảnh và có ghi nguồn', (food) => {
    expect(files).toContain(food.image)
    expect(credits).toContain(`id="${food.id}"`)
  })
})

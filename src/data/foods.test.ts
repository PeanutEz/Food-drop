import { describe, expect, it } from 'vitest'
import { getPool } from '../logic/random'
import { COUNTRY_IDS, KIND_IDS, MEAL_IDS, RARITY_IDS } from './config'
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

  it('món nào cũng có enName không dấu tiếng Việt', () => {
    const wrong = FOODS.filter((food) => !/^[A-Za-z]+([ -][A-Za-z]+)*$/.test(food.enName))
    expect(wrong).toEqual([])
  })

  it('món nào cũng có zhName toàn chữ Hán', () => {
    const wrong = FOODS.filter((food) => !/^\p{Script=Han}+$/u.test(food.zhName))
    expect(wrong).toEqual([])
  })

  it('pinyin có đúng một âm tiết cho mỗi chữ Hán', () => {
    const wrong = FOODS.filter((food) => {
      const syllables = food.pinyin.split(' ')
      return (
        syllables.length !== [...food.zhName].length ||
        syllables.some((syllable) => !/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/.test(syllable))
      )
    })
    expect(wrong).toEqual([])
  })

  it('cùng tên tiếng Trung thì cùng phiên âm', () => {
    const readings = new Map(FOODS.map((food) => [food.zhName, food.pinyin]))
    expect(FOODS.filter((food) => readings.get(food.zhName) !== food.pinyin)).toEqual([])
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

import { describe, expect, it } from 'vitest'
import { getPool, normalizeWeights, pickFood } from './random'
import { makeFood, seededRng } from './testUtils'

const fullPool = [
  makeFood('c1', 'common'),
  makeFood('c2', 'common'),
  makeFood('g1', 'good'),
  makeFood('s1', 'special'),
  makeFood('l1', 'legendary'),
]

describe('getPool', () => {
  it('chỉ lấy món khớp cả nước, buổi và loại', () => {
    const foods = [
      makeFood('match', 'common', { meals: ['morning', 'noon'] }),
      makeFood('wrong-meal', 'common', { meals: ['evening'] }),
      makeFood('wrong-country', 'common', { country: 'tw' }),
      makeFood('wrong-kind', 'common', { kind: 'drink' }),
    ]
    expect(getPool(foods, 'vn', 'noon', 'food').map((food) => food.id)).toEqual(['match'])
  })
})

describe('normalizeWeights', () => {
  it('giữ nguyên tỉ lệ khi đủ bậc', () => {
    expect(normalizeWeights(fullPool)).toEqual({
      common: 0.6,
      good: 0.25,
      special: 0.12,
      legendary: 0.03,
    })
  })

  it('chia lại theo tỉ trọng khi thiếu bậc', () => {
    const weights = normalizeWeights([makeFood('c', 'common'), makeFood('s', 'special')])
    expect(Object.keys(weights)).toEqual(['common', 'special'])
    expect(weights.common).toBeCloseTo(60 / 72)
    expect(weights.special).toBeCloseTo(12 / 72)
  })
})

describe('pickFood', () => {
  it('ra đúng tỉ lệ 60/25/12/3 sau 20.000 lượt', () => {
    const rng = seededRng(42)
    const rolls = 20_000
    const counts = { common: 0, good: 0, special: 0, legendary: 0 }
    for (let i = 0; i < rolls; i++) counts[pickFood(fullPool, [], rng)!.rarity]++
    expect(Math.abs(counts.common / rolls - 0.6)).toBeLessThan(0.015)
    expect(Math.abs(counts.good / rolls - 0.25)).toBeLessThan(0.015)
    expect(Math.abs(counts.special / rolls - 0.12)).toBeLessThan(0.015)
    expect(Math.abs(counts.legendary / rolls - 0.03)).toBeLessThan(0.015)
  })

  it('không lặp lại món vừa trúng', () => {
    const rng = seededRng(7)
    let last = pickFood(fullPool, [], rng)!
    for (let i = 0; i < 2_000; i++) {
      const next = pickFood(fullPool, [last.id], rng)!
      expect(next.id).not.toBe(last.id)
      last = next
    }
  })

  it('cho phép lặp khi chỉ còn đúng một món', () => {
    const only = makeFood('only', 'good')
    expect(pickFood([only], ['only'], seededRng(1))).toBe(only)
  })

  it('trả null khi không có món', () => {
    expect(pickFood([], [], seededRng(1))).toBeNull()
  })

  it('không vượt biên ở hai đầu của rng', () => {
    expect(pickFood(fullPool, [], () => 0)!.id).toBe('c1')
    expect(pickFood(fullPool, [], () => 1 - Number.EPSILON)!.id).toBe('l1')
  })
})

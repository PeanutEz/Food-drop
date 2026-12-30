import { describe, expect, it } from 'vitest'
import { buildStrip, getSpinDuration, getStopRatio, STRIP_LENGTH, WINNER_INDEX } from './strip'
import { makeFood, seededRng } from './testUtils'

const pool = [
  makeFood('c1', 'common'),
  makeFood('c2', 'common'),
  makeFood('g1', 'good'),
  makeFood('l1', 'legendary'),
]

describe('buildStrip', () => {
  it('đặt món trúng đúng vị trí, thẻ kề nhau không trùng', () => {
    for (let seed = 0; seed < 200; seed++) {
      const winner = pool[seed % pool.length]
      const strip = buildStrip(pool, winner, seededRng(seed))
      expect(strip).toHaveLength(STRIP_LENGTH)
      expect(strip[WINNER_INDEX]).toBe(winner)
      for (let i = 1; i < strip.length; i++) expect(strip[i].id).not.toBe(strip[i - 1].id)
    }
  })

  it('vẫn dựng được khi pool chỉ có một món', () => {
    expect(buildStrip([pool[0]], pool[0], seededRng(1))).toHaveLength(STRIP_LENGTH)
  })
})

describe('getStopRatio', () => {
  it('luôn dừng bên trong thẻ', () => {
    expect(getStopRatio(() => 0)).toBeCloseTo(-0.4)
    expect(getStopRatio(() => 1)).toBeCloseTo(0.4)
  })
})

describe('getSpinDuration', () => {
  it('nằm trong 8-10 giây', () => {
    expect(getSpinDuration(() => 0)).toBe(8000)
    expect(getSpinDuration(() => 1)).toBe(10000)
  })
})

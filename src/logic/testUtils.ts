import type { Food, Rarity } from '../data/types'
import type { Rng } from './random'

/** Bộ sinh số có seed (mulberry32) để test cho kết quả lặp lại được. */
export function seededRng(seed: number): Rng {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makeFood(id: string, rarity: Rarity, extra: Partial<Food> = {}): Food {
  return { id, name: id, enName: id, zhName: '菜', pinyin: 'cài', country: 'vn', kind: 'food', meals: ['noon'], rarity, emoji: '🍜', ...extra }
}

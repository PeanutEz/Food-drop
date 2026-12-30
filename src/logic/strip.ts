import type { Food } from '../data/types'
import { pickFood, type Rng } from './random'

export const STRIP_LENGTH = 50
export const WINNER_INDEX = 43

/** Dựng dải thẻ quanh món đã trúng. Thẻ đệm bốc theo đúng tỉ lệ rơi thật. */
export function buildStrip(pool: readonly Food[], winner: Food, rng: Rng): Food[] {
  const strip: Food[] = []
  for (let index = 0; index < STRIP_LENGTH; index++) {
    if (index === WINNER_INDEX) {
      strip.push(winner)
      continue
    }
    const neighbors = index > 0 ? [strip[index - 1].id] : []
    if (index === WINNER_INDEX - 1) neighbors.push(winner.id)
    strip.push(pickFood(pool, neighbors, rng) ?? winner)
  }
  return strip
}

/** Độ lệch điểm dừng so với tâm thẻ, tính theo bề rộng thẻ (0.5 là mép thẻ). */
export function getStopRatio(rng: Rng): number {
  return (rng() - 0.5) * 0.8
}

export function getSpinDuration(rng: Rng): number {
  return 5000 + rng() * 1000
}

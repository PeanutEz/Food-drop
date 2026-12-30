import { RARITIES, RARITY_IDS } from '../data/config'
import type { Country, Food, Kind, Meal, Rarity } from '../data/types'

/** Trả về số trong khoảng [0, 1), giống Math.random. */
export type Rng = () => number

export function getPool(
  foods: readonly Food[],
  country: Country,
  meal: Meal,
  kind: Kind,
): Food[] {
  return foods.filter(
    (food) => food.country === country && food.kind === kind && food.meals.includes(meal),
  )
}

/** Xác suất từng bậc có món trong pool; bậc thiếu bị bỏ, các bậc còn lại chia lại theo tỉ trọng. */
export function normalizeWeights(pool: readonly Food[]): Partial<Record<Rarity, number>> {
  const available = RARITY_IDS.filter((rarity) => pool.some((food) => food.rarity === rarity))
  const total = available.reduce((sum, rarity) => sum + RARITIES[rarity].weight, 0)
  return Object.fromEntries(available.map((rarity) => [rarity, RARITIES[rarity].weight / total]))
}

function pickRarity(pool: readonly Food[], rng: Rng): Rarity {
  const entries = Object.entries(normalizeWeights(pool)) as [Rarity, number][]
  let roll = rng()
  for (const [rarity, chance] of entries) {
    roll -= chance
    if (roll < 0) return rarity
  }
  // Sai số dấu phẩy động có thể để sót một phần rất nhỏ ở cuối.
  return entries[entries.length - 1][0]
}

/**
 * Chọn bậc theo tỉ lệ, rồi chọn đều trong bậc đó.
 * Món trong `excludeIds` bị loại trước, trừ khi loại xong không còn món nào.
 */
export function pickFood(
  pool: readonly Food[],
  excludeIds: readonly string[],
  rng: Rng,
): Food | null {
  if (pool.length === 0) return null
  const remaining = pool.filter((food) => !excludeIds.includes(food.id))
  const candidates = remaining.length > 0 ? remaining : pool
  const rarity = pickRarity(candidates, rng)
  const tier = candidates.filter((food) => food.rarity === rarity)
  return tier[Math.floor(rng() * tier.length)]
}

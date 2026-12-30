import type { CSSProperties } from 'react'
import { COUNTRIES, RARITIES } from '../data/config'
import type { Food } from '../data/types'
import { FoodImage } from './FoodImage'

export function FoodCard({ food }: { food: Food }) {
  const rarity = RARITIES[food.rarity]
  return (
    <div
      className="food-card flex h-44 flex-col items-center px-2 py-3 text-center md:h-48"
      data-rarity={food.rarity}
      style={{ '--rarity': rarity.color } as CSSProperties}
    >
      <div className="text-4xl md:text-5xl">
        <FoodImage food={food} />
      </div>
      <p className="mt-2 text-sm leading-snug font-semibold">{food.name}</p>
      {food.localName ? (
        <p lang={COUNTRIES[food.country].localLang} className="font-han text-sm text-gold">
          {food.localName}
        </p>
      ) : null}
      <p className="mt-auto text-xs">{rarity.label}</p>
    </div>
  )
}

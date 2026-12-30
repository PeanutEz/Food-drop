import type { CSSProperties } from 'react'
import { COUNTRIES, RARITIES } from '../data/config'
import type { Food } from '../data/types'
import { FoodImage } from './FoodImage'

export function FoodCard({ food, winner }: { food: Food; winner: boolean }) {
  const rarity = RARITIES[food.rarity]
  return (
    <div
      className="food-card flex h-48 flex-col text-center big:h-58"
      data-rarity={food.rarity}
      data-winner={winner ? '' : undefined}
      style={{ '--rarity': rarity.color } as CSSProperties}
    >
      <div className="h-24 flex-none text-5xl big:h-30 big:text-7xl">
        <FoodImage food={food} />
      </div>
      <p className="mt-1.5 px-1.5 text-sm leading-tight font-semibold big:mt-2.5 big:text-lg">{food.name}</p>
      {food.localName ? (
        <p lang={COUNTRIES[food.country].localLang} className="font-han text-sm leading-snug big:text-lg">
          {food.localName}
        </p>
      ) : null}
      <p className="mt-auto pb-1 text-xs big:pb-2 big:text-base">{rarity.label}</p>
    </div>
  )
}

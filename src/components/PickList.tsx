import { useRef, type CSSProperties } from 'react'
import { COUNTRIES, KIND_IDS, KINDS, MEALS, RARITIES } from '../data/config'
import type { Food, Meal } from '../data/types'
import { FoodImage } from './FoodImage'

export interface PickItem {
  food: Food
  meal: Meal
}

interface Props {
  picks: PickItem[]
  disabled: boolean
  onDelete: (meal: Meal, food: Food) => void
}

/** Các món và nước uống đã chốt trong ngày, mới nhất ở trên. */
export function PickList({ picks, disabled, onDelete }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  if (picks.length === 0) return null
  return (
    <section aria-labelledby="picks-title" className="w-full border-t-2 border-gold pt-4">
      <h2 ref={titleRef} id="picks-title" tabIndex={-1} className="text-center outline-none font-title text-3xl font-bold big:text-4xl">
        Đã chốt hôm nay
      </h2>
      <div className="mt-3 grid gap-x-6 big:gap-x-12 big:text-lg gap-y-5 sm:grid-cols-2">
        {KIND_IDS.map((kind) => {
          const items = picks.filter((item) => item.food.kind === kind)
          return (
            <div key={kind}>
              <h3 className="font-semibold">
                {KINDS[kind].label} ({items.length})
              </h3>
              {items.length === 0 ? <p className="mt-2 text-sm">Chưa chốt món nào.</p> : null}
              <ul className="mt-2 max-h-80 overflow-y-auto">
                {items.map(({ food, meal }) => (
                  <li
                    key={`${meal}-${food.id}`}
                    className="pick"
                    style={{ '--rarity': RARITIES[food.rarity].color } as CSSProperties}
                  >
                    <span className="pick-photo text-3xl">
                      <FoodImage food={food} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block leading-snug font-semibold">
                        {food.name}
                        {food.localName ? (
                          <span lang={COUNTRIES[food.country].localLang} className="ml-1.5 inline-block font-han">
                            {food.localName}
                          </span>
                        ) : null}
                      </span>
                      <span className="block text-sm big:text-base">
                        Buổi {MEALS[meal].label.toLowerCase()}, {RARITIES[food.rarity].label}
                      </span>
                    </span>
                    <button
                      type="button"
                      disabled={disabled}
                      aria-label={`Xoá ${food.name}, buổi ${MEALS[meal].label.toLowerCase()}`}
                      title="Xoá"
                      className="pick-delete"
                      onClick={() => {
                        onDelete(meal, food)
                        // Nút vừa bấm biến mất, đưa focus về tiêu đề để bàn phím không mất chỗ.
                        titleRef.current?.focus({ preventScroll: true })
                      }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

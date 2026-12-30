import { MEAL_IDS, MEALS } from '../data/config'
import type { Food, Kind, Meal } from '../data/types'
import { FoodImage } from './FoodImage'

interface Props {
  value: Meal
  disabled: boolean
  getPick: (meal: Meal, kind: Kind) => Food | undefined
  onChange: (meal: Meal) => void
}

/** Chọn buổi, đồng thời là thực đơn hôm nay: buổi nào chốt rồi thì hiện ảnh món. */
export function MealPicker({ value, disabled, getPick, onChange }: Props) {
  return (
    <fieldset disabled={disabled} className="w-full">
      <legend className="sr-only">Chọn buổi</legend>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {MEAL_IDS.map((meal) => {
          const food = getPick(meal, 'food')
          const drink = getPick(meal, 'drink')
          return (
            <label key={meal} className="meal">
              <input
                type="radio"
                name="meal"
                value={meal}
                checked={meal === value}
                onChange={() => onChange(meal)}
                className="sr-only"
              />
              <span className="relative w-full max-w-24 big:max-w-30">
                <span className="meal-disc text-4xl big:text-6xl" style={food ? undefined : { background: MEALS[meal].sky }}>
                  {food ? (
                    <span key={food.id} className="arrive">
                      <FoodImage food={food} />
                    </span>
                  ) : null}
                </span>
                {drink ? (
                  <span className="meal-drink text-xl big:text-3xl">
                    <span key={drink.id} className="arrive">
                      <FoodImage food={drink} />
                    </span>
                  </span>
                ) : null}
              </span>
              <span className="meal-label">{MEALS[meal].label}</span>
              {food ? <span className="mt-1 text-xs leading-tight font-semibold sm:text-sm big:text-lg">{food.name}</span> : null}
              {drink ? <span className="mt-1 text-xs leading-tight sm:text-sm big:text-base">{drink.name}</span> : null}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

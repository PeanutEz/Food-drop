import { COUNTRIES, COUNTRY_IDS } from '../data/config'
import { FOODS } from '../data/foods'
import type { Country } from '../data/types'
import { FoodImage } from './FoodImage'
import { ScrollDialog } from './ScrollDialog'

interface Props {
  current: Country
  /** Lần đầu mở app thì phải chọn, không có nút X. */
  closable: boolean
  onSelect: (country: Country) => void
  onDismiss: () => void
}

const covers = new Map(
  COUNTRY_IDS.map((id) => [id, FOODS.find((food) => food.id === COUNTRIES[id].coverFoodId)]),
)

/** Popup chọn nước, hiện ở lần đầu mở app hoặc khi bấm đổi nước. */
export function CountryDialog({ current, closable, onSelect, onDismiss }: Props) {
  return (
    <ScrollDialog labelledBy="country-title" closable={closable} onDismiss={onDismiss}>
      {(close) => (
        <div className="px-5 pt-6 pb-7 text-center">
          <h2 id="country-title" className="font-title text-4xl leading-tight font-bold">
            Bạn đang ở đâu?
          </h2>
          <p className="mt-1">Món ăn sẽ lấy theo nước bạn chọn.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {COUNTRY_IDS.map((id) => {
              const cover = covers.get(id)
              return (
                <button
                  key={id}
                  type="button"
                  data-initial-focus={id === current ? '' : undefined}
                  onClick={() => close(() => onSelect(id))}
                  className="country-option"
                >
                  <span className="country-photo text-6xl">{cover ? <FoodImage food={cover} /> : null}</span>
                  <span className="block py-2.5 font-title text-2xl font-bold">{COUNTRIES[id].label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </ScrollDialog>
  )
}

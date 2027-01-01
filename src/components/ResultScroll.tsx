import type { CSSProperties } from 'react'
import { EN_LANG, PINYIN_LANG, RARITIES, ZH_LANG } from '../data/config'
import type { Food, Rarity } from '../data/types'
import { FoodImage } from './FoodImage'
import { ScrollDialog } from './ScrollDialog'

interface Props {
  food: Food
  onRespin: () => void
  onAccept: () => void
  onDismiss: () => void
}

/** Món càng hiếm càng nhiều cánh hoa và vàng bắn ra. */
const SPARKS: Record<Rarity, number> = { common: 10, good: 14, special: 20, legendary: 32 }

function Sparks({ count }: { count: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="spark"
          style={
            {
              '--angle': `${(index * 360) / count}deg`,
              '--reach': `${-9 - (index % 3) * 1.75}rem`,
              '--delay': `${420 + (index % 4) * 60}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/** Popup kết quả: ảnh món trong khung cửa nguyệt, tên món và hai nút. */
export function ResultScroll({ food, onRespin, onAccept, onDismiss }: Props) {
  const rarity = RARITIES[food.rarity]
  return (
    <ScrollDialog
      labelledBy="result-name"
      describedBy="result-en-name result-zh-name result-rarity"
      onDismiss={onDismiss}
    >
      {(close) => (
        <div
          className="flex flex-col items-center px-5 pt-6 pb-7 text-center"
          style={{ '--rarity': rarity.color } as CSSProperties}
        >
          <div className="moon-gate" data-rarity={food.rarity}>
            <Sparks count={SPARKS[food.rarity]} />
            <div className="moon-gate-photo text-8xl">
              <FoodImage food={food} />
            </div>
            <div
              aria-hidden="true"
              className="seal absolute right-0 bottom-0 grid size-14 place-items-center rounded-sm bg-vermilion font-han text-3xl font-bold text-silk outline-2 -outline-offset-5 outline-silk"
            >
              食
            </div>
          </div>
          <h2
            id="result-name"
            className="brush mt-5 font-title text-4xl leading-tight font-bold text-balance"
            style={{ '--delay': '550ms' } as CSSProperties}
          >
            {food.name}
          </h2>
          <p
            id="result-en-name"
            lang={EN_LANG}
            className="brush mt-1 text-xl leading-snug text-balance"
            style={{ '--delay': '680ms' } as CSSProperties}
          >
            {food.enName}
          </p>
          <p
            id="result-zh-name"
            lang={ZH_LANG}
            className="brush mt-1 font-han text-4xl leading-tight font-bold text-balance text-vermilion"
            style={{ '--delay': '800ms' } as CSSProperties}
          >
            {food.zhName}
          </p>
          <p
            lang={PINYIN_LANG}
            className="brush mt-1 font-han text-xl leading-snug text-balance"
            style={{ '--delay': '950ms' } as CSSProperties}
          >
            {food.pinyin}
          </p>
          <p id="result-rarity" className="rarity-tag mt-4 px-4 py-1 text-sm font-semibold">
            {rarity.label}
          </p>
          <div className="mt-6 grid w-full grid-cols-[2fr_3fr] gap-3">
            <button type="button" onClick={() => close(onRespin)} className="button px-2!">
              Quay lại
            </button>
            <button type="button" data-initial-focus onClick={() => close(onAccept)} className="button button-primary px-2!">
              Chốt món này
            </button>
          </div>
        </div>
      )}
    </ScrollDialog>
  )
}

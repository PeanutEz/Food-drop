import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { COUNTRIES, RARITIES } from '../data/config'
import type { Food } from '../data/types'
import { FoodImage } from './FoodImage'
import { ignoreEnterRepeat } from './ignoreEnterRepeat'

interface Props {
  food: Food
  onRespin: () => void
  onAccept: () => void
  onDismiss: () => void
}

/** Popup kết quả dạng cuộn thư. */
export function ResultScroll({ food, onRespin, onAccept, onDismiss }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const acceptRef = useRef<HTMLButtonElement>(null)
  const rarity = RARITIES[food.rarity]

  // Đóng trước khi React gỡ phần tử để trình duyệt trả focus về nút cũ.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    acceptRef.current?.focus({ preventScroll: true })
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="scroll-dialog"
      aria-labelledby="result-name"
      aria-describedby="result-local-name result-rarity"
      onKeyDown={ignoreEnterRepeat}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
    >
      <div className="scroll-rod" />
      <div
        className="scroll-paper"
        data-rarity={food.rarity}
        style={{ '--rarity': rarity.color } as CSSProperties}
      >
        <div className="min-h-0">
          <div className="relative flex flex-col items-center px-5 py-7 text-center">
            <div className="text-8xl">
              <FoodImage food={food} />
            </div>
            <h2 id="result-name" className="mt-3 font-title text-3xl leading-tight font-black text-balance">
              {food.name}
            </h2>
            {food.localName ? (
              <p id="result-local-name" lang={COUNTRIES[food.country].localLang} className="mt-2 font-han text-4xl leading-tight font-bold">
                {food.localName}
              </p>
            ) : null}
            <p
              id="result-rarity"
              className="mt-4 rounded-sm border-2 border-(--rarity) bg-lacquer px-3 py-1 text-sm font-semibold text-ivory"
            >
              {rarity.label}
            </p>

            <div
              aria-hidden="true"
              className="seal absolute top-6 right-4 grid size-14 place-items-center rounded-sm bg-vermilion font-han text-3xl font-bold text-ivory outline-2 -outline-offset-5 outline-ivory"
            >
              食
            </div>

            <div className="mt-7 grid w-full grid-cols-[2fr_3fr] gap-3">
              <button type="button" onClick={onRespin} className="button px-2">
                Quay lại
              </button>
              <button ref={acceptRef} type="button" onClick={onAccept} className="button button-primary px-2">
                Chốt món này
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-rod" />
    </dialog>
  )
}

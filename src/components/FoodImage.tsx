import { useState } from 'react'
import type { Food } from '../data/types'

/** Ảnh món phủ kín khung cha; không có hoặc tải lỗi thì hiện emoji theo cỡ chữ của khung. */
export function FoodImage({ food }: { food: Food }) {
  const [failedSrc, setFailedSrc] = useState<string>()
  if (!food.image || food.image === failedSrc) {
    return (
      <span aria-hidden="true" className="grid size-full place-items-center leading-none">
        {food.emoji}
      </span>
    )
  }
  return (
    <img src={food.image} alt="" onError={() => setFailedSrc(food.image)} className="size-full object-cover" />
  )
}

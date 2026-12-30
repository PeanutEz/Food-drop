import { useState } from 'react'
import type { Food } from '../data/types'

/** Ảnh món; không có hoặc tải lỗi thì hiện emoji. Cỡ chữ của phần tử cha quyết định kích thước. */
export function FoodImage({ food }: { food: Food }) {
  const [failed, setFailed] = useState(false)
  if (!food.image || failed) {
    return (
      <span aria-hidden="true" className="block leading-[1.25]">
        {food.emoji}
      </span>
    )
  }
  return (
    <img
      src={food.image}
      alt=""
      onError={() => setFailed(true)}
      className="mx-auto size-[1.25em] rounded object-cover"
    />
  )
}

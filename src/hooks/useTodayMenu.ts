import { useEffect, useState } from 'react'
import { FOODS } from '../data/foods'
import type { Food, Kind, Meal } from '../data/types'
import { addPick, emptyMenu, getDayKey, parseMenu, removePick } from '../logic/menu'

const STORAGE_KEY = 'fooddrop:menu'
const foodById = new Map(FOODS.map((food) => [food.id, food]))
const knownIds = new Set(foodById.keys())

function readMenu() {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    // localStorage bị chặn: coi như chưa chốt món nào.
  }
  return parseMenu(raw, getDayKey(new Date()), knownIds)
}

/** Các món đã chốt trong ngày, nhớ bằng localStorage. */
export function useTodayMenu() {
  const [menu, setMenu] = useState(readMenu)

  // Mở lại tab để từ hôm trước thì dọn thực đơn cũ.
  useEffect(() => {
    function refresh() {
      if (document.visibilityState !== 'visible') return
      const today = getDayKey(new Date())
      setMenu((current) => (current.day === today ? current : emptyMenu(today)))
    }
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(menu))
    } catch {
      // Không lưu được thì vẫn dùng trong phiên hiện tại.
    }
  }, [menu])

  // Tính từ bản mới nhất: xoá liên tiếp hai món thì lần sau không được khôi phục món trước.
  function pick(meal: Meal, food: Food) {
    setMenu((current) => addPick(current, getDayKey(new Date()), { meal, id: food.id }))
  }

  function unpick(meal: Meal, food: Food) {
    setMenu((current) => removePick(current, getDayKey(new Date()), { meal, id: food.id }))
  }

  const picks = menu.picks.flatMap(({ meal, id }) => {
    const food = foodById.get(id)
    return food ? [{ food, meal }] : []
  })

  /** Món chốt gần nhất của buổi. */
  function getPick(meal: Meal, kind: Kind): Food | undefined {
    return picks.find((item) => item.meal === meal && item.food.kind === kind)?.food
  }

  return { picks, getPick, pick, unpick }
}

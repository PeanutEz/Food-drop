import { MEAL_IDS } from '../data/config'
import type { Meal } from '../data/types'

/** Một món đã chốt cho một buổi, lưu bằng id món. */
export interface Pick {
  meal: Meal
  id: string
}

export interface TodayMenu {
  day: string
  /** Các món đã chốt trong ngày, mới nhất đứng đầu. */
  picks: Pick[]
}

/** Ngày mới bắt đầu lúc 5 giờ sáng, khớp với giờ hết buổi Tối trong getMealByTime. */
const DAY_START_HOUR = 5

export function getDayKey(date: Date): string {
  const shifted = new Date(date)
  shifted.setHours(shifted.getHours() - DAY_START_HOUR)
  const month = String(shifted.getMonth() + 1).padStart(2, '0')
  const day = String(shifted.getDate()).padStart(2, '0')
  return `${shifted.getFullYear()}-${month}-${day}`
}

export function emptyMenu(day: string): TodayMenu {
  return { day, picks: [] }
}

/** Đọc thực đơn đã lưu. Khác ngày, hỏng định dạng hoặc món không còn tồn tại thì bỏ. */
export function parseMenu(raw: string | null, day: string, knownIds: ReadonlySet<string>): TodayMenu {
  if (!raw) return emptyMenu(day)
  try {
    const stored = JSON.parse(raw) as Partial<TodayMenu> | null
    if (stored?.day !== day || !Array.isArray(stored.picks)) return emptyMenu(day)
    const picks = stored.picks
      .filter((pick) => pick && MEAL_IDS.includes(pick.meal) && knownIds.has(pick.id))
      .map(({ meal, id }) => ({ meal, id }))
    return { day, picks }
  } catch {
    return emptyMenu(day)
  }
}

function without(menu: TodayMenu, day: string, pick: Pick): Pick[] {
  if (menu.day !== day) return []
  return menu.picks.filter((item) => item.meal !== pick.meal || item.id !== pick.id)
}

/** Ghi món vừa chốt lên đầu. Chốt lại cùng món trong cùng buổi thì chỉ giữ một dòng. */
export function addPick(menu: TodayMenu, day: string, pick: Pick): TodayMenu {
  return { day, picks: [pick, ...without(menu, day, pick)] }
}

export function removePick(menu: TodayMenu, day: string, pick: Pick): TodayMenu {
  return { day, picks: without(menu, day, pick) }
}

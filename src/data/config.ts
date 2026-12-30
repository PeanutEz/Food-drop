import type { Country, Meal, Rarity } from './types'

interface CountryConfig {
  label: string
  /** Mã ngôn ngữ của `localName`, dùng cho font và trình đọc màn hình. */
  localLang?: string
}

interface RarityConfig {
  label: string
  /** Tỉ lệ rơi (%). */
  weight: number
  color: string
}

// Thứ tự khai báo cũng là thứ tự hiển thị.
export const COUNTRIES: Record<Country, CountryConfig> = {
  vn: { label: 'Việt Nam' },
  tw: { label: 'Đài Loan', localLang: 'zh-Hant' },
}

export const MEALS: Record<Meal, { label: string }> = {
  morning: { label: 'Sáng' },
  noon: { label: 'Trưa' },
  afternoon: { label: 'Chiều' },
  evening: { label: 'Tối' },
}

export const RARITIES: Record<Rarity, RarityConfig> = {
  common: { label: 'Thường', weight: 60, color: 'var(--color-jade)' },
  good: { label: 'Ngon', weight: 25, color: 'var(--color-porcelain)' },
  special: { label: 'Đặc sản', weight: 12, color: 'var(--color-violet)' },
  legendary: { label: 'Huyền thoại', weight: 3, color: 'var(--color-gold)' },
}

export const COUNTRY_IDS = Object.keys(COUNTRIES) as Country[]
export const MEAL_IDS = Object.keys(MEALS) as Meal[]
export const RARITY_IDS = Object.keys(RARITIES) as Rarity[]

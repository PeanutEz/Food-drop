import type { Country, Kind, Meal, Rarity } from './types'

interface CountryConfig {
  label: string
  /** Món dùng làm ảnh đại diện trong popup chọn nước. */
  coverFoodId: string
}

interface MealConfig {
  label: string
  /** Nền CSS vẽ bầu trời của buổi, hiện khi chưa chốt món. */
  sky: string
}

interface RarityConfig {
  label: string
  /** Tỉ lệ rơi (%). */
  weight: number
  color: string
}

/** Mã ngôn ngữ của `zhName` và `pinyin`, để trình đọc màn hình đọc đúng. */
export const ZH_LANG = 'zh-Hant'
export const PINYIN_LANG = 'zh-Latn-pinyin'
/** Mã ngôn ngữ của `enName`. */
export const EN_LANG = 'en'

// Thứ tự khai báo cũng là thứ tự hiển thị.
export const COUNTRIES: Record<Country, CountryConfig> = {
  vn: { label: 'Việt Nam', coverFoodId: 'vn-pho-bo' },
  tw: { label: 'Đài Loan', coverFoodId: 'tw-niu-rou-mian' },
}

export const KINDS: Record<Kind, { label: string }> = {
  food: { label: 'Món ăn' },
  drink: { label: 'Nước uống' },
}

export const MEALS: Record<Meal, MealConfig> = {
  morning: {
    label: 'Sáng',
    sky: 'radial-gradient(circle at 50% 78%, #fff3c4 0 24%, transparent 25%), linear-gradient(#8fd3ec, #ffc9c4 70%, #ffe2a8)',
  },
  noon: {
    label: 'Trưa',
    sky: 'radial-gradient(circle at 50% 36%, #ffe27a 0 22%, transparent 23%), linear-gradient(#3fa9dc, #c5edf5)',
  },
  afternoon: {
    label: 'Chiều',
    sky: 'radial-gradient(circle at 50% 66%, #ff8a4c 0 23%, transparent 24%), linear-gradient(#f7b267, #ffd9a0)',
  },
  evening: {
    label: 'Tối',
    sky: 'radial-gradient(circle at 57% 36%, #2b3f86 0 18%, transparent 19%), radial-gradient(circle at 48% 41%, #fff3c4 0 21%, transparent 22%), linear-gradient(#22346f, #6a6fb8)',
  },
}

export const RARITIES: Record<Rarity, RarityConfig> = {
  common: { label: 'Thường', weight: 60, color: 'var(--color-malachite)' },
  good: { label: 'Ngon', weight: 25, color: 'var(--color-azurite)' },
  special: { label: 'Đặc sản', weight: 12, color: 'var(--color-violet)' },
  legendary: { label: 'Huyền thoại', weight: 3, color: 'var(--color-gold)' },
}

export const COUNTRY_IDS = Object.keys(COUNTRIES) as Country[]
export const KIND_IDS = Object.keys(KINDS) as Kind[]
export const MEAL_IDS = Object.keys(MEALS) as Meal[]
export const RARITY_IDS = Object.keys(RARITIES) as Rarity[]

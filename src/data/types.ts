export type Country = 'vn' | 'tw'
export type Meal = 'morning' | 'noon' | 'afternoon' | 'evening'
export type Kind = 'food' | 'drink'
export type Rarity = 'common' | 'good' | 'special' | 'legendary'

export interface Food {
  id: string
  name: string
  /** Tên bản địa để gọi món, ví dụ chữ Hán phồn thể. */
  localName?: string
  country: Country
  kind: Kind
  meals: Meal[]
  rarity: Rarity
  emoji: string
  /** Đường dẫn ảnh; thiếu hoặc tải lỗi thì hiện emoji. */
  image?: string
}

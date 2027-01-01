export type Country = 'vn' | 'tw'
export type Meal = 'morning' | 'noon' | 'afternoon' | 'evening'
export type Kind = 'food' | 'drink'
export type Rarity = 'common' | 'good' | 'special' | 'legendary'

export interface Food {
  id: string
  name: string
  /** Tên tiếng Anh. */
  enName: string
  /** Tên tiếng Trung, chữ Hán phồn thể. */
  zhName: string
  /** Phiên âm của `zhName`: mỗi chữ Hán một âm tiết có dấu thanh, cách nhau bằng dấu cách. */
  pinyin: string
  country: Country
  kind: Kind
  meals: Meal[]
  rarity: Rarity
  emoji: string
  /** Đường dẫn ảnh; thiếu hoặc tải lỗi thì hiện emoji. */
  image?: string
}

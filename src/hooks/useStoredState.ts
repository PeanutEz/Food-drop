import { useState } from 'react'

/** State nhớ bằng localStorage. Giá trị lạ hoặc localStorage bị chặn thì dùng `fallback`. */
export function useStoredState<T extends string, F extends T | null>(
  key: string,
  allowed: readonly T[],
  fallback: F,
) {
  const [value, setValue] = useState<T | F>(() => {
    try {
      const stored = localStorage.getItem(key)
      return allowed.find((item) => item === stored) ?? fallback
    } catch {
      return fallback
    }
  })

  function update(next: T) {
    setValue(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // Không lưu được thì vẫn dùng trong phiên hiện tại.
    }
  }

  return [value, update] as const
}

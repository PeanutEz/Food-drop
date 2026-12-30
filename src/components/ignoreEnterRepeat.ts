import type { KeyboardEvent } from 'react'

/** Giữ Enter làm nút bị bấm liên tục: vừa mở hòm đã tự bỏ qua rồi tự chốt món. */
export function ignoreEnterRepeat(event: KeyboardEvent) {
  if (event.key === 'Enter' && event.repeat) event.preventDefault()
}

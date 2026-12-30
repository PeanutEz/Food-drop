import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { afterExit } from './afterExit'
import { ignoreEnterRepeat } from './ignoreEnterRepeat'

/** Khớp với animation `roll-up` trong motion.css. */
const ROLL_UP_MS = 260

/** Cuộn thư lại rồi mới chạy `then`. Bấm lần nữa trong lúc đang cuộn thì bỏ qua. */
export type CloseScroll = (then: () => void) => void

interface Props {
  labelledBy: string
  describedBy?: string
  /** Hiện nút X ở góc. Tắt khi người dùng bắt buộc phải chọn. */
  closable?: boolean
  /** Gọi khi người dùng bấm nút X, phím Esc hoặc nút Back. */
  onDismiss: () => void
  children: (close: CloseScroll) => ReactNode
}

/** Popup dạng cuộn thư. Phần tử có `data-initial-focus` nhận focus khi mở. */
export function ScrollDialog({ labelledBy, describedBy, closable = true, onDismiss, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)

  function close(then: () => void) {
    if (closing) return
    setClosing(true)
    afterExit(ROLL_UP_MS, then)
  }

  // Đóng trước khi React gỡ phần tử để trình duyệt trả focus về nút cũ.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    dialog?.querySelector<HTMLElement>('[data-initial-focus]')?.focus({ preventScroll: true })
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="scroll-dialog"
      data-closing={closing || undefined}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onKeyDown={ignoreEnterRepeat}
      onCancel={(event) => {
        event.preventDefault()
        close(onDismiss)
      }}
    >
      <div className="scroll-rod" />
      <div className="scroll-paper">
        <div className="relative min-h-0">
          {children(close)}
          {closable ? (
            <button type="button" aria-label="Đóng" title="Đóng" onClick={() => close(onDismiss)} className="scroll-close">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
      <div className="scroll-rod" />
    </dialog>
  )
}

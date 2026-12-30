import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { ignoreEnterRepeat } from './ignoreEnterRepeat'

interface Props {
  labelledBy: string
  describedBy?: string
  /** Hiện nút X ở góc. Tắt khi người dùng bắt buộc phải chọn. */
  closable?: boolean
  /** Gọi khi người dùng bấm nút X, phím Esc hoặc nút Back. */
  onDismiss: () => void
  children: ReactNode
}

/** Popup dạng cuộn thư. Phần tử có `data-initial-focus` nhận focus khi mở. */
export function ScrollDialog({ labelledBy, describedBy, closable = true, onDismiss, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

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
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onKeyDown={ignoreEnterRepeat}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
    >
      <div className="scroll-rod" />
      <div className="scroll-paper">
        <div className="relative min-h-0">
          {children}
          {closable ? (
            <button type="button" aria-label="Đóng" title="Đóng" onClick={onDismiss} className="scroll-close">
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

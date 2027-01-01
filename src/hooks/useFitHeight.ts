import { useLayoutEffect, useRef } from 'react'

/** Nhỏ hơn mức này thì chữ khó đọc, nút khó bấm: thà cho cuộn. */
const MIN_SCALE = 0.6

/**
 * Thu nhỏ trang vừa đủ để màn chính nằm gọn trong chiều cao cửa sổ.
 * Phần có `data-scrollable` (danh sách đã chốt) không tính, vì nó dài ra theo số món.
 */
export function useFitHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const page = ref.current
    if (!page) return
    const fit = () => {
      const style = getComputedStyle(page)
      let height = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
      for (const child of page.children as HTMLCollectionOf<HTMLElement>) {
        if (getComputedStyle(child).position === 'fixed') continue
        const margin = child.tagName === 'MAIN' ? 0 : parseFloat(getComputedStyle(child).marginTop)
        height += child.offsetHeight + margin
      }
      // Ở màn ngang danh sách nằm trong ô riêng (absolute), không cộng vào chiều cao trang.
      const list = page.querySelector<HTMLElement>('[data-scrollable]')
      if (list && getComputedStyle(list).position !== 'absolute') height -= list.offsetHeight
      const scale = Math.max(MIN_SCALE, Math.min(1, window.innerHeight / (height + 2)))
      page.style.zoom = String(scale)
      page.style.minHeight = `${100 / scale}dvh`
    }
    const observer = new ResizeObserver(fit)
    for (const child of page.children) observer.observe(child)
    window.addEventListener('resize', fit)
    fit()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [])

  return ref
}

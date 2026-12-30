import { memo, useEffect, useRef, type CSSProperties } from 'react'
import { playTick } from '../audio/tick'
import type { Spin } from '../hooks/useSpin'
import { WINNER_INDEX } from '../logic/strip'
import { FoodCard } from './FoodCard'

/** Lúc dải chạy nhanh nhất có nhiều thẻ lướt qua mỗi khung hình; giãn ra để không thành tiếng rè. */
const MIN_TICK_GAP_MS = 40

interface Props {
  spin: Spin
  spinning: boolean
}

export const SpinStrip = memo(function SpinStrip({ spin, spinning }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)

  // Đọc vị trí thật của dải nên nhịp tick tự chậm dần theo animation.
  useEffect(() => {
    const track = trackRef.current
    if (!spinning || !track) return
    let frame = 0
    let lastCard = -1
    let lastTickAt = 0
    const step = (now: number) => {
      const [first, second] = track.children as HTMLCollectionOf<HTMLElement>
      const cardStep = second.offsetLeft - first.offsetLeft
      const offset = -new DOMMatrixReadOnly(getComputedStyle(track).transform).m41
      const card = Math.floor(offset / cardStep)
      if (card !== lastCard && now - lastTickAt >= MIN_TICK_GAP_MS) {
        playTick()
        lastCard = card
        lastTickAt = now
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [spinning, spin.id])

  return (
    <div className="strip-frame relative w-full" aria-hidden="true">
      <div className="strip-window">
        <div
          key={spin.id}
          ref={trackRef}
          className="strip-track"
          data-spinning={spinning}
          style={
            {
              '--stop-index': WINNER_INDEX,
              '--stop-ratio': spin.stopRatio,
              '--spin-duration': `${spin.durationMs}ms`,
            } as CSSProperties
          }
        >
          {spin.strip.map((food, index) => (
            <FoodCard key={index} food={food} winner={index === WINNER_INDEX} />
          ))}
        </div>
      </div>
      {/* Vạch chỉ kết quả */}
      <svg
        viewBox="0 0 20 200"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-1/2 h-full w-5 -translate-x-1/2"
      >
        <path d="M10 0v200" stroke="var(--color-ink)" strokeWidth="6" />
        <path d="M10 0v200" stroke="var(--color-gold)" strokeWidth="3" />
        <path d="M1 0h18l-9 13zM1 200h18l-9-13z" fill="var(--color-gold)" stroke="var(--color-ink)" />
      </svg>
    </div>
  )
})

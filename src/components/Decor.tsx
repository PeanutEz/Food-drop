import type { CSSProperties } from 'react'

/** Các lớp cảnh dùng chung khung để khớp vị trí với nhau. */
const SCENE = { viewBox: '0 0 1440 900', preserveAspectRatio: 'xMidYMax slice' }
const CLOUD = 'M0 60h210a24 24 0 1 0-20-37 38 38 0 0 0-72-8 27 27 0 0 0-44 10A20 20 0 1 0 40 60'
const CLOUD_CURLS = 'M96 40a14 14 0 1 1 14 14M172 40a12 12 0 1 0-12 12M58 46a8 8 0 1 0-8 8'

function Cloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke="var(--color-sky-deep)"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d={CLOUD} fill="#fff" />
      <path d={CLOUD_CURLS} />
    </g>
  )
}

function Blossom({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle key={angle} cy="-0.62" r="0.52" transform={`rotate(${angle})`} fill="var(--color-blossom)" />
      ))}
      <circle r="0.3" fill="var(--color-gold)" />
    </g>
  )
}

/** Vị trí ngang (%), cỡ (rem), thời gian rơi và lệch pha (giây) của từng cánh đào. */
const PETALS = [
  [2, 0.9, 17, 3], [8, 0.65, 21, 14], [13, 1.1, 15, 8], [19, 0.7, 24, 20], [27, 0.85, 18, 11],
  [38, 0.7, 22, 5], [49, 1, 19, 16], [60, 0.75, 23, 9], [70, 0.9, 16, 1], [76, 0.65, 25, 18],
  [82, 1.05, 17, 12], [87, 0.75, 20, 4], [92, 0.95, 22, 15], [96, 0.7, 18, 7],
] as const

function Petals() {
  return PETALS.map(([x, size, fall, offset]) => (
    <span
      key={x}
      className="petal"
      style={{ '--x': `${x}%`, '--size': `${size}rem`, '--fall': `${fall}s`, '--delay': `${-offset}s` } as CSSProperties}
    />
  ))
}

const WING = 'M46 46C38 30 28 14 10 4c4 8 5 13 6 18-5-2-8-2-12-1 12 6 20 20 40 28z'

function Crane({ x, y, scale, delay }: { x: number; y: number; scale: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 48 6 54M34 50 8 58" stroke="var(--color-ink)" strokeWidth="2" />
      <path d="M30 48c10-9 26-10 38-4 10 2 16-4 24-10-4 12-14 20-28 20-14 2-26 0-34-6z" fill="#fff" stroke="var(--color-sky-deep)" />
      <path d="M84 40c5-4 7-8 12-8" fill="none" stroke="var(--color-ink)" strokeWidth="3.5" />
      <path d="M97 32l13 2-13 1.5z" fill="var(--color-gold-deep)" />
      <circle cx="96" cy="30" r="2.6" fill="var(--color-vermilion)" />
      <g className="crane-wing" style={{ '--delay': `${delay}s` } as CSSProperties}>
        <path d={WING} transform="translate(12 0)" fill="#fff" stroke="var(--color-sky-deep)" />
        <path d="M22 4c4 8 5 13 6 18-5-2-8-2-12-1 6 3 11 8 16 13l4-14c-4-6-8-11-14-16z" fill="var(--color-ink)" />
      </g>
    </g>
  )
}

/** Cảnh nền: núi thanh lục viền vàng, mây lành, hạc bay, cành đào và cánh hoa rơi. Không nhận thao tác. */
export function Decor() {
  return (
    <div aria-hidden="true" className="scene pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg {...SCENE} className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fcbe0" />
            <stop offset="1" stopColor="#e4f6f3" />
          </linearGradient>
          <linearGradient id="azurite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f86c9" />
            <stop offset="0.45" stopColor="#4db7b0" />
            <stop offset="1" stopColor="#d8f0d8" />
          </linearGradient>
          <linearGradient id="malachite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f9a86" />
            <stop offset="0.6" stopColor="#7ccf9f" />
            <stop offset="1" stopColor="#f3e9b8" />
          </linearGradient>
        </defs>
        <circle cx="1130" cy="190" r="74" fill="#fff6cf" />
        <path
          fill="url(#far)"
          d="M0 620c60-20 90-130 140-150 40-10 60 60 100 70 50-10 70-160 130-180 50 0 70 130 130 150 60 0 90-90 150-100 70 0 100 110 160 110 60-10 80-170 140-190 60 0 90 160 150 180 50 0 80-90 130-90 60 10 80 110 210 130v350H0z"
        />
        <g stroke="var(--color-gold)" strokeWidth="2.5" strokeLinejoin="round">
          <path fill="url(#azurite)" d="M-20 900V640c30-20 40-110 80-160 14-18 34-16 46 4 22 38 28 90 60 110 26-8 34-66 66-70 40 8 48 110 110 150 40 26 60 90 90 226z" />
          <path fill="url(#azurite)" d="M1460 900V600c-40-20-50-120-92-170-14-16-34-14-46 6-24 40-26 104-62 128-28-4-40-60-72-60-44 12-50 130-116 176-36 26-50 90-72 220z" />
          <path fill="url(#malachite)" d="M-20 900V770c50-10 70-70 120-80 60 0 80 70 140 84 60 0 90-40 150-36 70 10 100 70 160 162z" />
          <path fill="url(#malachite)" d="M1460 900V750c-50 0-70-60-124-66-60 4-80 76-146 86-54 0-80-36-136-30-70 12-96 74-160 160z" />
        </g>
      </svg>
      <svg viewBox="0 0 240 110" className="cranes">
        <Crane x={120} y={8} scale={1} delay={0} />
        <Crane x={52} y={40} scale={0.8} delay={-0.4} />
        <Crane x={0} y={0} scale={0.65} delay={-0.8} />
      </svg>
      <svg {...SCENE} className="clouds-far absolute inset-0 size-full overflow-visible">
        <Cloud x={40} y={250} scale={0.9} />
        <Cloud x={1180} y={300} scale={1} />
      </svg>
      <svg {...SCENE} className="clouds-near absolute inset-0 size-full overflow-visible">
        <Cloud x={-40} y={800} scale={1.5} />
        <Cloud x={420} y={835} scale={1.1} />
        <Cloud x={830} y={820} scale={1.2} />
        <Cloud x={1160} y={790} scale={1.6} />
      </svg>
      <svg viewBox="0 0 320 240" className="branch absolute top-0 left-0 hidden w-72 md:block lg:w-80">
        <path
          d="M-10 30c60 8 90 40 140 44 50 6 84 30 130 66M90 60c14 30 10 60 34 96M170 82c30-14 50-14 82-34"
          fill="none"
          stroke="#7a4a35"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <Blossom x={62} y={48} r={19} />
        <Blossom x={104} y={96} r={15} />
        <Blossom x={124} y={152} r={20} />
        <Blossom x={150} y={76} r={22} />
        <Blossom x={210} y={66} r={16} />
        <Blossom x={250} y={48} r={19} />
        <Blossom x={214} y={106} r={18} />
        <Blossom x={260} y={140} r={22} />
        <Blossom x={20} y={26} r={15} />
      </svg>
      <Petals />
    </div>
  )
}

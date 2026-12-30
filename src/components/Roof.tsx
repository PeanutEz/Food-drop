/** Chuông gió treo ở đầu đao. */
function WindBell({ x }: { x: number }) {
  return (
    <g className="wind-bell" style={{ transformOrigin: `${x}px 126px` }} stroke="var(--color-gold-deep)" strokeWidth="2">
      <path d={`M${x} 126v20M${x} 176v22`} />
      <path d={`M${x - 13} 176c4-8 2-30 13-30s9 22 13 30z`} fill="var(--color-gold)" />
      <path d={`M${x - 6} 198h12l-3 22h-6z`} fill="var(--color-vermilion)" stroke="none" />
    </g>
  )
}

/** Mái lầu lợp ngói lưu ly, đầu đao cong. */
export function Roof() {
  return (
    <svg viewBox="0 0 1000 172" aria-hidden="true" className="roof block w-full overflow-visible">
      <path
        d="M250 36h500c44 62 122 88 226 80l24-26c0 40-30 60-72 60H72C30 150 0 130 0 90l24 26c104 8 182-18 226-80z"
        fill="var(--color-malachite)"
      />
      <path d="M273 40Q228 104 67 139M295 40Q255 104 111 141M318 40Q282 104 154 142M341 40Q309 104 197 143M364 40Q337 104 240 145M386 40Q364 104 284 146M409 40Q391 104 327 146M432 40Q418 104 370 147M455 40Q446 104 413 148M477 40Q473 104 457 148M500 40Q500 104 500 148M523 40Q527 104 543 148M545 40Q554 104 587 148M568 40Q582 104 630 147M591 40Q609 104 673 146M614 40Q636 104 716 146M636 40Q663 104 760 145M659 40Q691 104 803 143M682 40Q718 104 846 142M705 40Q745 104 889 141M727 40Q772 104 933 139" fill="none" stroke="var(--color-malachite-deep)" strokeWidth="5" />
      <path
        d="M250 36c-44 62-122 88-226 80M750 36c44 62 122 88 226 80"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d="M0 90c0 40 30 60 72 60h856c42 0 72-20 72-60" fill="none" stroke="var(--color-gold)" strokeWidth="7" strokeLinecap="round" />
      <path d="M46 159h908" stroke="var(--color-gold-deep)" strokeWidth="15" strokeLinecap="round" strokeDasharray="0 27.5" />
      <path d="M46 159h908" stroke="var(--color-gold)" strokeWidth="10" strokeLinecap="round" strokeDasharray="0 27.5" />
      <path d="M232 24h536v15H232z" fill="var(--color-gold)" />
      <path d="M232 31h536" stroke="var(--color-gold-deep)" strokeWidth="2" />
      <path
        d="M262 26c-34 4-46-10-38-26 4 10 12 12 20 8 12-6 24 4 18 18zM738 26c34 4 46-10 38-26-4 10-12 12-20 8-12-6-24 4-18 18z"
        fill="var(--color-gold)"
      />
      <circle cx="500" cy="14" r="11" fill="var(--color-vermilion)" stroke="var(--color-gold)" strokeWidth="4" />
      <WindBell x={14} />
      <WindBell x={986} />
    </svg>
  )
}

function Lantern({ className }: { className: string }) {
  return (
    <div className={`lantern absolute top-0 w-9 sm:w-14 lg:w-20 ${className}`}>
      <svg viewBox="0 0 80 170">
        <path d="M40 0v34" stroke="var(--color-gold-deep)" strokeWidth="2" />
        <ellipse cx="40" cy="74" rx="36" ry="32" fill="var(--color-vermilion)" />
        <path
          d="M40 42v64M22 46c-10 17-10 39 0 56M58 46c10 17 10 39 0 56"
          fill="none"
          stroke="var(--color-vermilion-deep)"
          strokeWidth="2"
        />
        <path
          d="M24 40h32M24 108h32"
          stroke="var(--color-gold)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M40 112v14M34 130v32M40 130v38M46 130v32" stroke="var(--color-gold)" strokeWidth="2" />
        <circle cx="40" cy="127" r="4" fill="var(--color-gold)" />
      </svg>
    </div>
  )
}

/** Trang trí nền và viền, không nhận thao tác và không đọc bởi trình đọc màn hình. */
export function Decor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="clouds absolute inset-0 hidden sm:block" />
      <div className="fret absolute inset-x-0 top-0" />
      <div className="fret absolute inset-x-0 bottom-0 hidden sm:block" />
      <Lantern className="left-2 sm:left-8 lg:left-16" />
      <Lantern className="right-2 sm:right-8 lg:right-16" />
    </div>
  )
}

/** Rương gỗ sơn mài đỏ, góc bọc đồng, ổ khoá tròn. `hop`: nảy tại chỗ thay vì rơi từ trên xuống. */
export function Chest({ hop }: { hop: boolean }) {
  return (
    <svg viewBox="0 0 280 200" aria-hidden="true" data-hop={hop} className="chest h-full max-w-full">
      <defs>
        <linearGradient id="chest-lacquer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-vermilion)" />
          <stop offset="1" stopColor="var(--color-vermilion-deep)" />
        </linearGradient>
        <linearGradient id="chest-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-silk)" />
          <stop offset="0.3" stopColor="var(--color-gold)" />
          <stop offset="0.7" stopColor="var(--color-gold-deep)" />
          <stop offset="1" stopColor="var(--color-gold)" />
        </linearGradient>
        {/* Khối trụ: hai hông tối, giữa bắt sáng. */}
        <linearGradient id="chest-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="black" stopOpacity="0.4" />
          <stop offset="0.25" stopColor="black" stopOpacity="0" />
          <stop offset="0.5" stopColor="white" stopOpacity="0.1" />
          <stop offset="0.75" stopColor="black" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="chest-floor">
          <stop offset="0" stopColor="black" stopOpacity="0.55" />
          <stop offset="1" stopColor="black" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="140" cy="188" rx="138" ry="11" fill="url(#chest-floor)" />

      <path className="chest-light" d="M28 84h224v22H28z" fill="var(--color-gold)" />

      <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
        <path d="M22 98h236v82a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="var(--color-vermilion-deep)" />
        <path d="M34 110h212v64H34z" fill="url(#chest-lacquer)" />
        <path d="M40 124c40-6 70 6 110 0s60-4 90 2M40 142c30 5 72-5 104 0s66 5 96-3M40 160c44-5 60 4 100 1s70-6 100 1" fill="none" stroke="black" strokeOpacity="0.16" />
        <path d="M22 98h236v82a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="url(#chest-shade)" stroke="none" />
        <g fill="url(#chest-brass)">
          <path d="M22 98h30L22 128zM258 98h-30l30 30z" />
          <path d="M22 156l30 30H28a6 6 0 0 1-6-6zM258 156l-30 30h24a6 6 0 0 0 6-6z" />
        </g>
        <path d="M30 106h.1M250 106h.1M30 178h.1M250 178h.1M46 104h.1M234 104h.1" stroke="var(--color-gold-deep)" strokeWidth="5" strokeLinecap="round" />
      </g>

      <g className="chest-lid">
        <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
          <path d="M22 98V62c0-26 20-42 46-42h144c26 0 46 16 46 42v36z" fill="var(--color-vermilion-deep)" />
          <path d="M36 88V64c0-18 14-30 34-30h140c20 0 34 12 34 30v24z" fill="url(#chest-lacquer)" />
          <path d="M22 98V62c0-26 20-42 46-42h144c26 0 46 16 46 42v36z" fill="url(#chest-shade)" stroke="none" />
          <path d="M22 86h236v12H22z" fill="url(#chest-brass)" />
          <path d="M22 86V62c0-26 20-42 46-42h8c-22 6-34 20-36 42v24zM258 86V62c0-26-20-42-46-42h-8c22 6 34 20 36 42v24z" fill="url(#chest-brass)" />
        </g>
        {/* Vệt bóng trên mặt sơn mài. */}
        <path d="M76 44c30-12 98-12 128 0" fill="none" stroke="white" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M92 70h34a8 8 0 1 0-7-12 12 12 0 0 0-23-2 8 8 0 1 0-4 14M188 70h-34a8 8 0 1 1 7-12 12 12 0 0 1 23-2 8 8 0 1 1 4 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
        <circle cx="140" cy="118" r="29" fill="black" opacity="0.3" stroke="none" />
        <circle cx="140" cy="116" r="28" fill="url(#chest-brass)" />
        <circle cx="140" cy="116" r="21" fill="none" />
        <path d="M140 105a6 6 0 0 1 3 11l3 14h-12l3-14a6 6 0 0 1 3-11z" fill="var(--color-ink)" />
      </g>
    </svg>
  )
}

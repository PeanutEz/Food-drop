/** Rương gỗ sơn mài đỏ, góc bọc đồng, ổ khoá tròn. `hop`: nảy tại chỗ thay vì rơi từ trên xuống. */
export function Chest({ hop }: { hop: boolean }) {
  return (
    <svg viewBox="0 0 280 200" aria-hidden="true" data-hop={hop} className="chest h-full max-w-full">
      <ellipse cx="140" cy="190" rx="122" ry="8" fill="#000" opacity="0.4" />

      <path className="chest-light" d="M28 84h224v22H28z" fill="var(--color-gold)" />

      <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
        <path d="M22 98h236v82a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="var(--color-vermilion-deep)" />
        <path d="M34 110h212v64H34z" fill="var(--color-vermilion)" />
        <g fill="var(--color-gold)">
          <path d="M22 98h30L22 128zM258 98h-30l30 30z" />
          <path d="M22 156l30 30H28a6 6 0 0 1-6-6zM258 156l-30 30h24a6 6 0 0 0 6-6z" />
        </g>
      </g>

      <g className="chest-lid">
        <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
          <path d="M16 98V62c0-26 20-42 46-42h156c26 0 46 16 46 42v36z" fill="var(--color-vermilion-deep)" />
          <path d="M30 88V64c0-18 14-30 34-30h152c20 0 34 12 34 30v24z" fill="var(--color-vermilion)" />
          <path d="M16 86h248v12H16z" fill="var(--color-gold)" />
          <path d="M16 62c0-26 20-42 46-42h8c-22 6-34 20-36 42zM264 62c0-26-20-42-46-42h-8c22 6 34 20 36 42z" fill="var(--color-gold)" />
        </g>
        <path
          d="M92 70h34a8 8 0 1 0-7-12 12 12 0 0 0-23-2 8 8 0 1 0-4 14M188 70h-34a8 8 0 1 1 7-12 12 12 0 0 1 23-2 8 8 0 1 1 4 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <g stroke="var(--color-gold-deep)" strokeWidth="1.5">
        <circle cx="140" cy="116" r="28" fill="var(--color-gold)" />
        <circle cx="140" cy="116" r="21" fill="none" />
        <path d="M140 105a6 6 0 0 1 3 11l3 14h-12l3-14a6 6 0 0 1 3-11z" fill="var(--color-ink)" />
      </g>
    </svg>
  )
}

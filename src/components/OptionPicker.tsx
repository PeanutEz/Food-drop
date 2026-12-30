interface Props<T extends string> {
  legend: string
  name: string
  options: readonly T[]
  labels: Record<T, { label: string }>
  value: T
  disabled: boolean
  onChange: (value: T) => void
}

/** Nhóm lựa chọn dạng thẻ gỗ treo trên một thanh ngang. */
export function OptionPicker<T extends string>(props: Props<T>) {
  const { legend, name, options, labels, value, disabled, onChange } = props
  return (
    <fieldset disabled={disabled} className="w-full">
      <legend className="sr-only">{legend}</legend>
      <div className="flex gap-2 border-t-2 border-gold-deep pt-3 sm:gap-3">
        {options.map((option) => (
          <label key={option} className="plaque flex-1">
            <input
              type="radio"
              name={name}
              value={option}
              checked={option === value}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {labels[option].label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

import { KIND_IDS, KINDS } from '../data/config'
import type { Kind } from '../data/types'

interface Props {
  value: Kind
  disabled: boolean
  onChange: (kind: Kind) => void
}

/** Chọn quay món ăn hay nước uống. */
export function KindPicker({ value, disabled, onChange }: Props) {
  return (
    <fieldset disabled={disabled} className="kinds">
      <legend className="sr-only">Chọn loại</legend>
      {KIND_IDS.map((kind) => (
        <label key={kind} className="kind">
          <input
            type="radio"
            name="kind"
            value={kind}
            checked={kind === value}
            onChange={() => onChange(kind)}
            className="sr-only"
          />
          {KINDS[kind].label}
        </label>
      ))}
    </fieldset>
  )
}

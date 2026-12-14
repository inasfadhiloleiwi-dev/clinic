import { opt } from '../../i18n/translate'
type PortalSelectOption = {
  label: string
  value: string
}

type PortalSelectProps = {
  options: PortalSelectOption[]
  value: string
  onChange: (value: string) => void
  triggerClassName?: string
}

export default function PortalSelect({
  options,
  value,
  onChange,
  triggerClassName,
}: PortalSelectProps) {
  return (
    <select
      className={triggerClassName}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {opt(option.label)}
        </option>
      ))}
    </select>
  )
}

interface IconCalendarProps {
  size?: number
  color?: string
}

export function IconCalendar({ size = 14, color = 'currentColor' }: IconCalendarProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.375 2.188H2.625a.437.437 0 0 0-.438.437v8.75c0 .242.196.438.438.438h8.75a.438.438 0 0 0 .438-.438v-8.75a.438.438 0 0 0-.438-.438ZM9.625 1.313v1.75M4.375 1.313v1.75M2.188 4.813h9.625M5.25 7h.875M6.563 7v1.75"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

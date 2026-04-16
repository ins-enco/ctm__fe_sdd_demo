interface IconChevronLeftProps {
  size?: number
  color?: string
}

export function IconChevronLeft({ size = 18, color = 'currentColor' }: IconChevronLeftProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.25 4.5 6.75 9l4.5 4.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

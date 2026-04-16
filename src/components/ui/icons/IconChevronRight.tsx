interface IconChevronRightProps {
  size?: number
  color?: string
}

export function IconChevronRight({ size = 18, color = 'currentColor' }: IconChevronRightProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M6.75 4.5 11.25 9l-4.5 4.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

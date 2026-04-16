interface IconSortProps {
  size?: number
  direction?: 'asc' | 'desc' | null
}

export function IconSort({ size = 14, direction = null }: IconSortProps) {
  const activeColor = '#e4f1fe'
  const inactiveColor = '#6e809b'

  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 5.5 7 3l3 2.5"
        stroke={direction === 'asc' ? activeColor : inactiveColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 8.5 7 11 4 8.5"
        stroke={direction === 'desc' ? activeColor : inactiveColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

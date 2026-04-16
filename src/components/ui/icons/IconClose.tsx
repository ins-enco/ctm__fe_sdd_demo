interface IconCloseProps {
  size?: number
  color?: string
}

export function IconClose({ size = 12, color = 'currentColor' }: IconCloseProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 3 3 9M3 3l6 6"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

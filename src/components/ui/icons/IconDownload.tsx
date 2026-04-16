interface IconDownloadProps {
  size?: number
  color?: string
}

export function IconDownload({ size = 14, color = 'currentColor' }: IconDownloadProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4.813 6.125 7 8.313l2.188-2.188M7 1.75v6.535M12.25 8.313v3.062a.437.437 0 0 1-.438.438H2.188a.437.437 0 0 1-.437-.438V8.312"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

import { useState, useEffect } from 'react'
import { IconSearch } from '@/components/ui/icons/IconSearch'
import { useDebounce } from '@/features/subscription-history/utils/useDebounce'
import styles from './SearchInput.module.css'

interface SearchInputProps {
  onSearch: (query: string) => void
  value?: string
  placeholder?: string
}

export function SearchInput({ onSearch, value = '', placeholder = 'Search ' }: SearchInputProps) {
  const [input, setInput] = useState(value)
  const debounced = useDebounce(input)

  useEffect(() => {
    setInput(value)
  }, [value])

  useEffect(() => {
    onSearch(debounced)
  }, [debounced, onSearch])

  return (
    <div className={styles.wrapper}>
      <IconSearch size={14} color="var(--color-text-60)" />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Search subscriptions"
      />
    </div>
  )
}

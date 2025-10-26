import React, { useEffect, useState } from 'react'
import { Input } from 'antd'

type Props = {
  /** Giá trị hiện tại */
  value?: string
  /** Callback khi text thay đổi (sau debounce) */
  onChange?: (text: string) => void
  /** Placeholder */
  placeholder?: string
  /** Độ rộng input */
  width?: number
  /** Thời gian debounce ms (mặc định 300) */
  debounceMs?: number
}

const SearchBar: React.FC<Props> = ({
  value = '',
  onChange,
  placeholder = 'Search...',
  width = 260,
  debounceMs = 300,
}) => {
  const [inner, setInner] = useState(value)

  useEffect(() => setInner(value), [value])

  useEffect(() => {
    const id = setTimeout(() => onChange?.(inner.trim()), debounceMs)
    return () => clearTimeout(id)
  }, [inner, debounceMs, onChange])

  return (
    <Input.Search
      allowClear
      placeholder={placeholder}
      style={{ width }}
      value={inner}
      onChange={(e) => setInner(e.target.value)}
    />
  )
}

export default SearchBar

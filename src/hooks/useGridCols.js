import { useState, useEffect } from 'react'

export function useGridCols() {
  const get = () => {
    if (typeof window === 'undefined') return 12
    if (window.innerWidth >= 1024) return 12
    if (window.innerWidth >= 640)  return 8
    return 4
  }
  const [cols, setCols] = useState(get)
  useEffect(() => {
    const handler = () => setCols(get())
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return cols
}

'use client'

import { useEffect, useState } from 'react'

/**
 * Renders the current calendar year. Pages are prerendered, so the server
 * value is only the build-time year — it is re-read from the client clock on
 * mount so a cached page never shows a stale year.
 */
export function CurrentYear({ initialYear }: { initialYear: number }) {
  const [year, setYear] = useState(initialYear)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <>{year}</>
}

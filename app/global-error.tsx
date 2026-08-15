'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[app] unhandled root error', error)
  }, [error])

  return (
    <html lang="ru">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '3rem 1.25rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Сайт временно недоступен</h1>
        <p style={{ marginTop: '0.75rem', color: '#555' }}>
          Произошла критическая ошибка. Попробуйте обновить страницу или позвоните: 8 800 555-35-35.
        </p>
        {error.digest && (
          <p style={{ marginTop: '0.5rem', fontFamily: 'monospace', fontSize: '0.75rem', color: '#888' }}>
            Код ошибки: {error.digest}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: '2rem',
            padding: '0.85rem 1.5rem',
            borderRadius: '0.75rem',
            border: 'none',
            background: '#e8412f',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Повторить
        </button>
      </body>
    </html>
  )
}

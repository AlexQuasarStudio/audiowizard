'use client'

import { useEffect } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[app] unhandled render error', error)
  }, [error])

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center px-5 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
        <AlertTriangle className="size-8" />
      </span>
      <h1 className="mt-6 text-balance text-2xl font-bold sm:text-3xl">
        Что-то пошло не так
      </h1>
      <p className="mt-3 text-pretty text-sm text-muted-foreground">
        Страница не загрузилась полностью. Попробуйте ещё раз или позвоните нам: 8 800 555-35-35.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-muted-foreground/70">Код ошибки: {error.digest}</p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
      >
        <RotateCcw className="size-4" />
        Повторить
      </button>
    </main>
  )
}

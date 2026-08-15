const rubFormatter = new Intl.NumberFormat('ru-RU')

export function formatRub(amount: number) {
  return `${rubFormatter.format(Math.round(amount))} ₽`
}

export function formatDuration(minutes: number) {
  return `${Math.floor(minutes / 60)} ч ${minutes % 60} мин`
}

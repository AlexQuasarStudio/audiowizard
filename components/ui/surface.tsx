import { cva } from 'class-variance-authority'

/** Bordered card surface shared by the feature, service, step and review grids. */
export const surfaceCard = cva('rounded-2xl border border-border bg-card p-6', {
  variants: {
    interactive: {
      true: 'group transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5',
      false: '',
    },
  },
  defaultVariants: {
    interactive: false,
  },
})

/** Selectable option button used by the calculator controls. */
export function optionButton(selected: boolean) {
  return selected
    ? 'border-brand bg-brand/5 font-semibold text-brand'
    : 'border-border hover:border-brand/40'
}

import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import RootLayout, { metadata, viewport } from '@/app/layout'

vi.mock('next/font/google', () => ({
  Inter: () => ({ variable: 'font-inter-var' }),
  Space_Grotesk: () => ({ variable: 'font-space-grotesk-var' }),
}))

vi.mock('@vercel/analytics/next', () => ({
  Analytics: () => <span data-testid="analytics" />,
}))

describe('RootLayout', () => {
  it('renders a Russian html document with the font variables applied', () => {
    const html = renderToStaticMarkup(<RootLayout>page</RootLayout>)

    expect(html).toContain('lang="ru"')
    expect(html).toContain('font-inter-var')
    expect(html).toContain('font-space-grotesk-var')
    expect(html).toContain('bg-background')
  })

  it('renders its children inside the body', () => {
    const html = renderToStaticMarkup(<RootLayout>page</RootLayout>)

    expect(html).toContain('<body class="font-sans antialiased">page')
  })

  it('only mounts analytics in production', () => {
    expect(renderToStaticMarkup(<RootLayout>page</RootLayout>)).not.toContain('analytics')

    vi.stubEnv('NODE_ENV', 'production')
    expect(renderToStaticMarkup(<RootLayout>page</RootLayout>)).toContain('analytics')
    vi.unstubAllEnvs()
  })

  it('exports page metadata and viewport', () => {
    expect(metadata.title).toContain('AudioWizard')
    expect(metadata.description).toContain('расшифровка аудио и видео в текст')
    expect(viewport).toEqual({ colorScheme: 'light', themeColor: '#ffffff' })
  })
})

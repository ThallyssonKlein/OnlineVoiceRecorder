/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from 'react-dom/server'
import RootLayout from './layout'

jest.mock('@components/AnalyticsConsent', () => ({ AnalyticsConsent: () => <aside>consent</aside> }))

describe('RootLayout', () => {
  it('should render an English document with the page content followed by the consent controls', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <main>content</main>
      </RootLayout>,
    )

    expect(html).toMatch(/^<html lang="en"/)
    expect(html).toContain('<main>content</main><aside>consent</aside>')
  })
})

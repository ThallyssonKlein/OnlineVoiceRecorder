/**
 * @jest-environment node
 */
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { useAnalyticsConsent } from '@hooks/useAnalyticsConsent'

function ConsentStatus() {
  return createElement('span', null, useAnalyticsConsent().status)
}

describe('useAnalyticsConsent during the static prerender', () => {
  it('should report loading because the visitor choice is unknown on the server', () => {
    const html = renderToString(createElement(ConsentStatus))

    expect(html).toBe('<span>loading</span>')
  })
})

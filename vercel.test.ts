/**
 * @jest-environment node
 */
import vercelConfig from './vercel.json'

function readHeader(name: string): string {
  const header = vercelConfig.headers.flatMap(rule => rule.headers).find(({ key }) => key === name)
  if (!header) throw new Error(`[readHeader] vercel.json does not send ${name}`)

  return header.value
}

function readDirectives(): Record<string, string[]> {
  const directives = readHeader('Content-Security-Policy').split(';')

  return Object.fromEntries(
    directives.map(directive => {
      const [name, ...sources] = directive.trim().split(/\s+/)

      return [name, sources]
    }),
  )
}

describe('security headers', () => {
  it('should let this site, and only this site, use the microphone', () => {
    const policy = readHeader('Permissions-Policy')

    expect(policy).toContain('microphone=(self)')
    expect(policy).toContain('camera=()')
    expect(policy).toContain('geolocation=()')
  })

  it('should let the page play and convert a recording held in memory', () => {
    const directives = readDirectives()

    expect(directives['media-src']).toContain('blob:')
    expect(directives['connect-src']).toContain('blob:')
  })

  it('should let Google Analytics load and report', () => {
    const directives = readDirectives()

    expect(directives['script-src']).toContain('https://www.googletagmanager.com')
    expect(directives['connect-src']).toContain('https://*.google-analytics.com')
    expect(directives['img-src']).toContain('https://*.google-analytics.com')
  })

  it('should block framing, plugins, base tag changes and unlisted origins', () => {
    const directives = readDirectives()

    expect(directives['default-src']).toEqual(["'self'"])
    expect(directives['frame-ancestors']).toEqual(["'none'"])
    expect(directives['object-src']).toEqual(["'none'"])
    expect(directives['base-uri']).toEqual(["'none'"])
    expect(directives['form-action']).toEqual(["'self'"])
    expect(directives['script-src']).not.toContain("'unsafe-eval'")
  })

  it('should require HTTPS on subdomains too', () => {
    expect(readHeader('Strict-Transport-Security')).toBe('max-age=63072000; includeSubDomains')
  })
})

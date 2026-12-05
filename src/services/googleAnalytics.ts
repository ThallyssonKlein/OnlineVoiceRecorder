export const GA_MEASUREMENT_ID = 'G-9VXF5DVQHV'

// Official gtag.js opt-out switch: while true, nothing is sent for this measurement ID.
const GA_DISABLE_FLAG = `ga-disable-${GA_MEASUREMENT_ID}`
const GA_COOKIE_NAME = '_ga'
const GA_PROPERTY_COOKIE_PREFIX = '_ga_'

export function allowGoogleAnalytics(): void {
  Reflect.set(window, GA_DISABLE_FLAG, false)
}

// Does not reload the page: that would discard a recording that was not downloaded yet.
export function blockGoogleAnalytics(): void {
  Reflect.set(window, GA_DISABLE_FLAG, true)
  expireGoogleAnalyticsCookies()
}

function expireGoogleAnalyticsCookies(): void {
  const cookieNames = document.cookie.split(';').map(cookie => cookie.split('=')[0].trim())
  const analyticsCookieNames = cookieNames.filter(isGoogleAnalyticsCookie)
  const domainAttributes = listDomainAttributes(window.location.hostname)

  analyticsCookieNames.forEach(name => {
    domainAttributes.forEach(domainAttribute => {
      document.cookie = `${name}=; Max-Age=0; Path=/${domainAttribute}`
    })
  })
}

function isGoogleAnalyticsCookie(name: string): boolean {
  return name === GA_COOKIE_NAME || name.startsWith(GA_PROPERTY_COOKIE_PREFIX)
}

// gtag.js may set its cookies on any parent domain, and each one must be expired explicitly.
function listDomainAttributes(hostname: string): string[] {
  const labels = hostname.split('.')
  const parentDomains = labels.map((_, index) => `; Domain=.${labels.slice(index).join('.')}`)

  return ['', ...parentDomains]
}

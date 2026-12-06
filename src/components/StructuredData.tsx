import { SITE_DESCRIPTION, SITE_DOMAIN, SITE_NAME, SITE_ORIGIN, SITE_URL } from '@constants/site'

const WEB_APPLICATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript and microphone access',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

// Search engines read this to pick the site name; the domain tells it apart from sites with the same name.
const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: SITE_DOMAIN,
  url: SITE_URL,
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_ORIGIN}/apple-icon.png`,
}

export function StructuredData() {
  return (
    <>
      <JsonLdScript schema={WEB_APPLICATION_SCHEMA} />
      <JsonLdScript schema={WEBSITE_SCHEMA} />
      <JsonLdScript schema={ORGANIZATION_SCHEMA} />
    </>
  )
}

function JsonLdScript({ schema }: { schema: object }) {
  // Escaping "<" keeps a string value from closing the script tag early.
  const serializedSchema = JSON.stringify(schema).replace(/</g, '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedSchema }} />
}

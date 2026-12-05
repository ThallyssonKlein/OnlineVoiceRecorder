import { render, screen } from '@testing-library/react'
import { PrivacyArticle } from '@components/PrivacyArticle'
import type { PrivacyNotice } from '@constants/privacyNotice'

function makeNotice(overrides?: Partial<PrivacyNotice>): PrivacyNotice {
  return {
    id: 'english',
    language: 'en',
    title: 'Notice title',
    updatedAt: 'Version 1.0',
    sections: [{ heading: 'Section heading', paragraphs: ['A paragraph.'] }],
    ...overrides,
  }
}

describe('PrivacyArticle', () => {
  it('should render the title, version and sections in the notice language', () => {
    render(<PrivacyArticle notice={makeNotice({ language: 'pt-BR' })} />)

    const article = screen.getByRole('article', { name: 'Notice title' })
    expect(article).toHaveAttribute('lang', 'pt-BR')
    expect(screen.getByRole('heading', { name: 'Section heading' })).toBeInTheDocument()
    expect(screen.getByText('A paragraph.')).toBeInTheDocument()
    expect(screen.getByText('Version 1.0')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('should render list items and links when a section has them', () => {
    const sections = [
      {
        heading: 'Rights',
        paragraphs: [],
        items: ['Access your data'],
        links: [{ label: 'Authority', href: 'https://www.gov.br/anpd' }],
      },
    ]

    render(<PrivacyArticle notice={makeNotice({ sections })} />)

    expect(screen.getByText('Access your data')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Authority' })).toHaveAttribute('href', 'https://www.gov.br/anpd')
  })
})

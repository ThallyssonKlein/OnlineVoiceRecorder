import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AnalyticsConsent } from '@components/AnalyticsConsent'
import { useAnalyticsConsent } from '@hooks/useAnalyticsConsent'

jest.mock('@hooks/useAnalyticsConsent', () => ({ useAnalyticsConsent: jest.fn() }))
jest.mock('@next/third-parties/google', () => ({
  GoogleAnalytics: () => <div data-testid="google-analytics" />,
}))

describe('AnalyticsConsent', () => {
  afterEach(() => {
    jest.resetAllMocks()
  })

  it('should offer only the privacy notice link before the stored choice is known', () => {
    jest.mocked(useAnalyticsConsent).mockReturnValue({ status: 'loading', chooseConsent: jest.fn() })

    render(<AnalyticsConsent />)

    expect(screen.getByRole('link', { name: /Privacy notice/ })).toHaveAttribute('href', '/privacy')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByTestId('google-analytics')).not.toBeInTheDocument()
  })

  it('should ask for consent without loading analytics when undecided', () => {
    jest.mocked(useAnalyticsConsent).mockReturnValue({ status: 'undecided', chooseConsent: jest.fn() })

    render(<AnalyticsConsent />)

    expect(screen.getByRole('region', { name: 'Analytics cookies' })).toBeInTheDocument()
    expect(screen.queryByTestId('google-analytics')).not.toBeInTheDocument()
  })

  it('should load analytics only when consent is granted', () => {
    jest.mocked(useAnalyticsConsent).mockReturnValue({ status: 'granted', chooseConsent: jest.fn() })

    render(<AnalyticsConsent />)

    expect(screen.getByTestId('google-analytics')).toBeInTheDocument()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
  })

  it('should not load analytics when consent is denied', () => {
    jest.mocked(useAnalyticsConsent).mockReturnValue({ status: 'denied', chooseConsent: jest.fn() })

    render(<AnalyticsConsent />)

    expect(screen.queryByTestId('google-analytics')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cookie settings' })).toBeInTheDocument()
  })

  it.each(['undecided', 'granted', 'denied'] as const)(
    'should offer exactly one link to the privacy notice when consent is %s',
    status => {
      jest.mocked(useAnalyticsConsent).mockReturnValue({ status, chooseConsent: jest.fn() })

      render(<AnalyticsConsent />)

      expect(screen.getAllByRole('link', { name: /Privacy notice/ })).toHaveLength(1)
    },
  )

  it('should reopen the banner from the settings button and close it after a new choice', async () => {
    const chooseConsent = jest.fn()
    jest.mocked(useAnalyticsConsent).mockReturnValue({ status: 'granted', chooseConsent })
    const user = userEvent.setup()
    render(<AnalyticsConsent />)

    await user.click(screen.getByRole('button', { name: 'Cookie settings' }))
    await user.click(screen.getByRole('button', { name: 'Reject' }))

    expect(chooseConsent).toHaveBeenCalledWith('denied')
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cookie settings' })).toHaveFocus()
  })
})

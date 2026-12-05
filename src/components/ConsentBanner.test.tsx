import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConsentBanner } from '@components/ConsentBanner'

describe('ConsentBanner', () => {
  it.each([
    ['Accept', 'granted'],
    ['Reject', 'denied'],
  ])('should report the choice when %s is clicked', async (buttonName, consent) => {
    const onChoose = jest.fn()
    const user = userEvent.setup()
    render(<ConsentBanner shouldFocus={false} onChoose={onChoose} />)

    await user.click(screen.getByRole('button', { name: buttonName }))

    expect(onChoose).toHaveBeenCalledWith(consent)
  })

  it('should give both choices the same visual weight', () => {
    render(<ConsentBanner shouldFocus={false} onChoose={jest.fn()} />)

    const reject = screen.getByRole('button', { name: 'Reject' })

    expect(screen.getByRole('button', { name: 'Accept' }).className).toBe(reject.className)
  })

  it('should link to the privacy notice before a choice is made', () => {
    render(<ConsentBanner shouldFocus={false} onChoose={jest.fn()} />)

    expect(screen.getByRole('link', { name: 'Privacy notice (opens in a new tab)' })).toHaveAttribute('href', '/privacy')
  })

  it('should take focus only when asked to', () => {
    render(<ConsentBanner shouldFocus onChoose={jest.fn()} />)

    expect(screen.getByRole('region', { name: 'Analytics cookies' })).toHaveFocus()
  })
})

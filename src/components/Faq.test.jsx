import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Faq from './Faq'
import { faq } from '../data/faq'

test('renders a question button for every FAQ entry', () => {
  render(<Faq />)
  expect(screen.getAllByRole('button')).toHaveLength(faq.length)
})

test('first question opens by default, others stay closed', () => {
  render(<Faq />)
  const buttons = screen.getAllByRole('button')
  expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
  expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
})

test('clicking a question opens it and closes the previous one', async () => {
  const user = userEvent.setup()
  render(<Faq />)
  const buttons = screen.getAllByRole('button')

  await user.click(buttons[2])

  expect(buttons[2]).toHaveAttribute('aria-expanded', 'true')
  expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
})

test('includes FAQPage structured data for SEO', () => {
  const { container } = render(<Faq />)
  const script = container.querySelector('script[type="application/ld+json"]')
  expect(script).not.toBeNull()
  const data = JSON.parse(script.textContent)
  expect(data['@type']).toBe('FAQPage')
  expect(data.mainEntity).toHaveLength(faq.length)
})

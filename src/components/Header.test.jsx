import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header'

const renderHeader = () =>
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  )

test('shows the salon name', () => {
  renderHeader()
  expect(screen.getByRole('link', { name: /walaa beauty corner/i })).toBeInTheDocument()
})

test('burger opens and closes the mobile menu', async () => {
  const user = userEvent.setup()
  renderHeader()

  const burger = screen.getByRole('button', { name: /open menu/i })
  expect(burger).toHaveAttribute('aria-expanded', 'false')

  await user.click(burger)
  expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute('aria-expanded', 'true')

  await user.click(screen.getByRole('button', { name: /close menu/i }))
  expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false')
})

test('booking links point at the salon WhatsApp number', () => {
  renderHeader()
  const links = screen.getAllByRole('link', { name: /whatsapp/i })
  links.forEach((l) => expect(l).toHaveAttribute('href', expect.stringContaining('wa.me/96178732206')))
})

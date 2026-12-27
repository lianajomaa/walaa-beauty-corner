import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Hero from './Hero'

const renderHero = () => render(<MemoryRouter><Hero /></MemoryRouter>)

test('has exactly one h1 with the headline', () => {
  renderHero()
  const h1 = screen.getByRole('heading', { level: 1 })
  expect(h1).toHaveTextContent(/your beauty/i)
  expect(h1).toHaveTextContent(/elevated/i)
})

test('mentions the city for local SEO', () => {
  renderHero()
  expect(screen.getAllByText(/Tyre/i).length).toBeGreaterThan(0)
})

test('the main call to action opens WhatsApp', () => {
  renderHero()
  const cta = screen.getByRole('link', { name: /book on whatsapp/i })
  expect(cta).toHaveAttribute('href', expect.stringContaining('wa.me/96178732206'))
})

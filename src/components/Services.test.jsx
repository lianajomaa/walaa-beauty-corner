import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Services from './Services'
import { serviceGroups } from '../data/services'

test('renders a tab for every category', () => {
  render(<Services />)
  expect(screen.getAllByRole('tab')).toHaveLength(serviceGroups.length)
})

test('opens on Nails and shows its prices', () => {
  render(<Services />)
  expect(screen.getByRole('tab', { name: /nails/i })).toHaveAttribute('aria-selected', 'true')
  expect(screen.getByText('Nail Extensions')).toBeInTheDocument()
  expect(screen.getByText('$35')).toBeInTheDocument()
})

test('switching to Makeup shows the bridal price and hides nail services', async () => {
  const user = userEvent.setup()
  render(<Services />)

  await user.click(screen.getByRole('tab', { name: /makeup/i }))

  expect(screen.getByText('Bridal')).toBeInTheDocument()
  expect(screen.getByText('$200')).toBeInTheDocument()
  expect(screen.queryByText('Nail Extensions')).not.toBeInTheDocument()
})

test('every service has a price above zero', () => {
  serviceGroups.forEach((g) =>
    g.items.forEach((i) => {
      expect(typeof i.price).toBe('number')
      expect(i.price).toBeGreaterThan(0)
    }),
  )
})

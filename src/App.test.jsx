import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('home shows the hero headline', () => {
  renderAt('/')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/your beauty/i)
})

test('each route renders its own single h1', () => {
  const routes = {
    '/services': /services & pricing/i,
    '/gallery': /portfolio/i,
    '/about': /created by walaa/i,
    '/visit': /visit us/i,
  }
  for (const [path, text] of Object.entries(routes)) {
    const { unmount } = renderAt(path)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(text)
    unmount()
  }
})

test('an unknown url shows the not found page', () => {
  renderAt('/nope')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/doesn't exist/i)
})

test('home links through to the services page', async () => {
  const user = userEvent.setup()
  renderAt('/')
  await user.click(screen.getByRole('link', { name: /view services/i }))
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/services & pricing/i)
})

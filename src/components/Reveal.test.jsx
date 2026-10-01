import { render, screen } from '@testing-library/react'
import Reveal from './Reveal'

test('renders its children regardless of intersection state', () => {
  render(
    <Reveal>
      <p>Studio content</p>
    </Reveal>,
  )
  expect(screen.getByText('Studio content')).toBeInTheDocument()
})

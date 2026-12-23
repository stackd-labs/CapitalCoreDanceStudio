import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Recital from './Recital'

function renderPage() {
  return render(<MemoryRouter initialEntries={['/recital']}><Recital /></MemoryRouter>)
}

test('announces the Spring Recital coming May 2027', () => {
  renderPage()
  expect(screen.getByRole('heading', { level: 1, name: /Spring Recital/i })).toBeInTheDocument()
  expect(document.body.textContent).toMatch(/May 2027/)
  expect(screen.getByTestId('recital-coming-soon')).toBeInTheDocument()
})

test('register button goes to the portal class registration', () => {
  renderPage()
  expect(screen.getByTestId('recital-register')).toHaveAttribute('href', 'https://studio.capitalcoredance.com/register/classes')
})

test('nothing from the Holiday Remix 2026 show is left on the page', () => {
  renderPage()
  const text = document.body.textContent
  expect(text).not.toMatch(/Holiday Remix|December 19|Powhatan|show order/i)
  expect(screen.queryByTestId('recital-buy-tickets')).not.toBeInTheDocument()
})

test('keeps the recital fees off the public page', () => {
  renderPage()
  expect(document.body.textContent).not.toMatch(/recital fee/i)
})

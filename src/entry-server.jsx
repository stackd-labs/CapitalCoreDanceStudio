import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

export { ROUTES } from './lib/routes'

// eslint-disable-next-line react-refresh/only-export-components -- build-time only, never hot reloaded
export function render(path) {
  return renderToString(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
}

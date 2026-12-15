import { useEffect, useState, type MouseEvent } from 'react'
import './App.css'

import NotFound from './NotFound'


type Route = '/' | '/about' | '/contact' | 'not-found'
type PageRoute = Exclude<Route, 'not-found'>

const pages: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Welcome home',
    description: 'Explore the Copilot Agent project.',
  },
  '/about': {
    title: 'About us',
    description: 'Learn more about the people and ideas behind this project.',
  },
  '/contact': {
    title: 'Contact',
    description: 'We would love to hear from you. Get in touch with our team.',
  },
}

function getRoute(pathname: string): Route {
  if (pathname === '/about' || pathname === '/contact') {
    return pathname
  }
  return pathname === '/' ? '/' : 'not-found'
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [route, setRoute] = useState<Route>(() => getRoute(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>, nextRoute: Route) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState({}, '', nextRoute)
    setRoute(nextRoute)
  }

  return (
    <div className="app" data-theme={theme}>
      <header className="site-header topbar">
        <a className="brand" href="/" onClick={(event) => navigate(event, '/')}>
          Copilot Agent
        </a>
        <nav className="navbar" aria-label="Main navigation">
          <a
            href="/"
            aria-current={route === '/' ? 'page' : undefined}
            onClick={(event) => navigate(event, '/')}
          >
            Home
          </a>
          <a
            href="/about"
            aria-current={route === '/about' ? 'page' : undefined}
            onClick={(event) => navigate(event, '/about')}
          >
            About us
          </a>
          <a
            href="/contact"
            aria-current={route === '/contact' ? 'page' : undefined}
            onClick={(event) => navigate(event, '/contact')}
          >
            Contact
          </a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-pressed={theme === 'dark'}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
        >
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
      </header>
      {route === 'not-found' ? (
        <NotFound />
      ) : (
        <main>
          <section className="page-content" aria-labelledby="page-title">
            <h1 id="page-title">{pages[route].title}</h1>
            <p>{pages[route].description}</p>
          </section>
        </main>
      )}
    </div>
  )
}

export default App

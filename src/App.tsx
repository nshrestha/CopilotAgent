import { useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  return (
    <main data-theme={theme}>
      <h1>Copilot Agent</h1>
      <button
        type="button"
        aria-pressed={theme === 'dark'}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        Switch to {theme === 'light' ? 'dark' : 'light'} theme
      </button>
    </main>
  )
}

export default App

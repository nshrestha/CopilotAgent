import { useState } from 'react'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <main className={isDark ? 'dark' : 'light'}>
      <button
        className="theme-switcher"
        type="button"
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
        aria-pressed={isDark}
        onClick={() => setIsDark((current) => !current)}
      >
        {isDark ? '☀️ Light mode' : '🌙 Dark mode'}
      </button>
      <h1>Copilot Agent</h1>
    </main>
  )
}

export default App

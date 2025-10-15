import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'theme' // 'light' | 'dark' | 'system'

function getSystemPrefersDark() {
  return typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyTheme(mode) {
  const root = document.documentElement
  if (mode === 'dark') {
    root.setAttribute('data-theme', 'dark')
  } else if (mode === 'light') {
    root.removeAttribute('data-theme')
  } else {
    // system
    getSystemPrefersDark() ? root.setAttribute('data-theme', 'dark') : root.removeAttribute('data-theme')
  }
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved || 'system'
  })

  // Apply theme on load and whenever mode or system changes (if system selected)
  useEffect(() => {
    applyTheme(mode)
    if (mode === 'system' && typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('system')
      mq.addEventListener?.('change', handler)
      return () => mq.removeEventListener?.('change', handler)
    }
  }, [mode])

  const value = useMemo(() => ({
    mode,
    setMode: (m) => {
      localStorage.setItem(STORAGE_KEY, m)
      setMode(m)
    }
  }), [mode])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}

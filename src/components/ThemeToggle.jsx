import React from 'react'
import { useTheme } from '../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const { mode, setMode } = useTheme()

  return (
    <div className="small" style={{ display: 'inline-flex', alignItems: 'center', gap: '.25rem' }}>
      <label htmlFor="theme" className="small" style={{ marginRight: '.25rem' }}>Theme</label>
      <select
        id="theme"
        className="btn"
        value={mode}
        onChange={(e) => setMode(e.target.value)}
        aria-label="Theme mode"
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  )
}

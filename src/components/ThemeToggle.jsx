
// ThemeToggle.jsx
// Selector de tema con iconos SVG (sol/luna)

import React from 'react'
import { IconThemeMoon, IconThemeSun } from './Icons.jsx'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="btn toggle icon-btn"
      aria-label={`Cambiar a tema ${isDark ? 'claro' : 'oscuro'}`}
      title={`Tema: ${isDark ? 'Oscuro' : 'Claro'}`}
      onClick={onToggle}
      type="button"
    >
      <span className="btn__icon">{isDark ? <IconThemeMoon /> : <IconThemeSun />}</span>
      <span className="btn__text">{isDark ? 'Oscuro' : 'Claro'}</span>
    </button>
  )
}

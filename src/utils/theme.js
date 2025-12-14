// utils/theme.js
// Persistencia del tema y utilidades simples

export const THEME_KEY = 'gasiste_theme'

export const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  // Preferencia del sistema
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme)
}

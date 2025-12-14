
// IconButton.jsx
// Botón con icono SVG y etiqueta; accesible y reutilizable

import React from 'react'

export default function IconButton({
  onClick,
  children,       // texto opcional
  icon,           // componente SVG
  ariaLabel,      // descripción accesible
  title,          // tooltip
  variant = 'ghost', // 'primary' | 'danger' | 'ghost'
  size = 'md',       // 'sm' | 'md'
  disabled = false,
}) {
  return (
    <button
      className={`btn icon-btn ${variant} ${size}`}
      onClick={onClick}
      aria-label={ariaLabel || title}
      title={title || ariaLabel}
      disabled={disabled}
      type="button"
    >
      {icon && <span className="btn__icon">{icon}</span>}
      {children && <span className="btn__text">{children}</span>}
    </button>
  )
}


// Icons.jsx
// Colección de iconos SVG reutilizables (accesibles y con currentColor)
// Comentarios en español

import React from 'react'

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: false,
}

export const IconEdit = (props) => (
  <svg {...base} {...props}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="currentColor" strokeWidth="1.6" />
    <path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor" />
  </svg>
)

export const IconDelete = (props) => (
  <svg {...base} {...props}>
    <path d="M5 7h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M10 3h4l1 2h4v2H5V5h4l1-2z" fill="currentColor" />
    <path d="M7 9v10a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const IconSave = (props) => (
  <svg {...base} {...props}>
    <path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.6" />
    <path d="M7 3h8v6H7V3z" fill="currentColor" />
    <path d="M7 13h10v6H7v-6z" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const IconCancel = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" fill="none" />
    <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const IconDuplicate = (props) => (
  <svg {...base} {...props}>
    <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <rect x="4" y="4" width="10" height="10" rx="2" fill="currentColor" opacity="0.2" />
  </svg>
)

export const IconThemeMoon = (props) => (
  <svg {...base} {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" stroke="currentColor" strokeWidth="1.6" fill="none" />
  </svg>
)

export const IconThemeSun = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const IconLogoFlame = (props) => (
  <svg {...base} {...props} viewBox="0 0 32 32">
    <path d="M16 3c2 4 7 6 7 12a7 7 0 1 1-14 0c0-6 5-8 7-12z" fill="url(#grad)" />
    <defs>
      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7b68ee" />
        <stop offset="100%" stopColor="#4bd6ff" />
      </linearGradient>
    </defs>
  </svg>
)

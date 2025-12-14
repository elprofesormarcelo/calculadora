
// ResultCard.jsx
// Muestra el Caudal Máximo Total (QMT) en m³/h

import React from 'react'

export default function ResultCard({ totalFlow }) {
  return (
    <section className="card emphasis">
      <h2>Caudal Máximo Total (QMT)</h2>
      <div className="qmt">
        <span className="qmt__label">QMT</span>
        <span className="qmt__value">{totalFlow.toLocaleString('es-AR')}</span>
        <span className="qmt__unit">m³/h</span>
      </div>
      <p className="muted">
        ✅ Este valor es el que suele consignarse en el plano para dimensionar la instalación.
      </p>
    </section>
  )
}
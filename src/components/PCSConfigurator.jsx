
// PCSConfigurator.jsx
// Componente para editar el PCS (kcal/m³) con validaciones básicas

import React, { useState } from 'react'

export default function PCSConfigurator({ pcs, onChange }) {
  const [localPCS, setLocalPCS] = useState(pcs)

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = Number(localPCS)
    if (!Number.isFinite(value) || value <= 0) {
      alert('Ingrese un PCS válido (número mayor a 0).')
      return
    }
    onChange(value)
  }

  return (
    <section className="card">
      <h2>PCS del Gas (kcal/m³)</h2>
      <form className="form pcs-form" onSubmit={handleSubmit}>
        <label className="form__field">
          <span>PCS (kcal/m³)</span>
          <input
            type="number"
            step="1"
            min="1000"
            max="15000"
            value={localPCS}
            onChange={(e) => setLocalPCS(e.target.value)}
            placeholder="Ej.: 9300"
          />
        </label>
        <button type="submit" className="btn primary">Actualizar PCS</button>
      </form>
      <p className="muted">
        💡 Ajusta según la distribuidora/localidad y ensayos. El PCS real puede variar.
      </p>
    </section>
  )
}

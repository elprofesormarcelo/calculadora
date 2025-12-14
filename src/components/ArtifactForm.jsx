
// ArtifactForm.jsx
// Formulario para agregar artefactos con potencia en kcal/h o kW

import React, { useState } from 'react'

const initial = { name: '', powerValue: '', unit: 'kcal/h' }

export default function ArtifactForm({ onAdd }) {
  const [form, setForm] = useState(initial)

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const value = Number(form.powerValue)

    if (!name) {
      alert('Ingrese un nombre para el artefacto (ej.: Cocina, Caldera, Termotanque).')
      return
    }
    if (!Number.isFinite(value) || value <= 0) {
      alert('Ingrese una potencia válida mayor a 0.')
      return
    }

    onAdd({ name, powerValue: value, unit: form.unit })
    setForm(initial)
  }

  return (
    <section className="card">
      <h2>Agregar Artefacto</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label className="form__field">
          <span>Nombre del artefacto</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ej.: Cocina, Calefactor, Caldera"
            maxLength={60}
          />
        </label>

        <div className="form__row">
          <label className="form__field">
            <span>Potencia</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.powerValue}
              onChange={(e) => setForm({ ...form, powerValue: e.target.value })}
              placeholder="Ej.: 7000"
            />
          </label>
          <label className="form__field">
            <span>Unidad</span>
            <select
              value={form.unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
            >
              <option value="kcal/h">kcal/h</option>
              <option value="kW">kW</option>
            </select>
          </label>
        </div>

        <button type="submit" className="btn primary">Añadir</button>
      </form>

      <p className="muted">
        📏 Si ingresas en <strong>kW</strong>, se convierte automáticamente a <strong>kcal/h</strong> con 1 kW = 860 kcal/h.
      </p>
    </section>
  )
}

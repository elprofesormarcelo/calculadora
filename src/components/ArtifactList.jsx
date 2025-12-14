
// ArtifactList.jsx
// Lista con edición inline y acciones con iconos SVG

import React, { useState } from 'react'
import { caudalFromKcal } from '../utils/conversions.js'
import IconButton from './IconButton.jsx'
import { IconEdit, IconDelete, IconSave, IconCancel, IconDuplicate } from './Icons.jsx'

export default function ArtifactList({ artifacts, pcs, onUpdate, onDelete, onClearAll, onDuplicate }) {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', powerValue: '', unit: 'kcal/h' })

  const startEditing = (artifact) => {
    setEditingId(artifact.id)
    setEditForm({
      name: artifact.name || '',
      powerValue: artifact.original_input?.value ?? artifact.power_kcal_h,
      unit: artifact.original_input?.unit ?? artifact.unit ?? 'kcal/h',
    })
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditForm({ name: '', powerValue: '', unit: 'kcal/h' })
  }

  const saveEditing = () => {
    const value = Number(editForm.powerValue)
    if (!editForm.name.trim()) {
      alert('Ingrese un nombre válido para el artefacto.')
      return
    }
    if (!Number.isFinite(value) || value <= 0) {
      alert('Ingrese una potencia válida mayor a 0.')
      return
    }
    onUpdate(editingId, {
      name: editForm.name,
      powerValue: value,
      unit: editForm.unit,
    })
    cancelEditing()
  }

  const handleDuplicate = (artifact) => {
    if (typeof onDuplicate === 'function') {
      onDuplicate(artifact)
    }
  }

  if (!artifacts.length) {
    return (
      <section className="card">
        <h2>Artefactos</h2>
        <p className="muted">Aún no agregaste artefactos. Usa el formulario para comenzar.</p>
      </section>
    )
  }

  return (
    <section className="card">
      <div className="card__header">
        <h2>Artefactos</h2>
        <IconButton
          variant="ghost"
          icon={<IconDelete />}
          ariaLabel="Vaciar lista"
          title="Vaciar lista"
          onClick={onClearAll}
        >
          Vaciar
        </IconButton>
      </div>

      <div className="table">
        <div className="table__head">
          <div>Nombre</div>
          <div>Entrada</div>
          <div>Potencia (kcal/h)</div>
          <div>PCS (kcal/m³)</div>
          <div>Caudal (m³/h)</div>
          <div>Acciones</div>
        </div>

        {artifacts.map((a) => {
          const flow = caudalFromKcal(a.power_kcal_h, pcs)
          const isEditing = editingId === a.id

          return (
            <div className={`table__row ${isEditing ? 'editing' : ''}`} key={a.id}>
              {/* Nombre */}
              <div className="nowrap">
                {isEditing ? (
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    placeholder="Nombre del artefacto"
                    maxLength={60}
                  />
                ) : (
                  a.name
                )}
              </div>

              {/* Entrada original */}
              <div className="nowrap">
                {isEditing ? (
                  <div className="row-edit">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={editForm.powerValue}
                      onChange={(e) => setEditForm({ ...editForm, powerValue: e.target.value })}
                      placeholder="Potencia"
                    />
                    <select
                      value={editForm.unit}
                      onChange={(e) => setEditForm({ ...editForm, unit: e.target.value })}
                    >
                      <option value="kcal/h">kcal/h</option>
                      <option value="kW">kW</option>
                    </select>
                  </div>
                ) : (
                  <>
                    {a.original_input?.value?.toLocaleString('es-AR') ?? '-'}{' '}
                    {a.original_input?.unit ?? a.unit ?? ''}
                  </>
                )}
              </div>

              {/* Potencia en kcal/h */}
              <div>{a.power_kcal_h.toLocaleString('es-AR')}</div>

              {/* PCS actual */}
              <div>{pcs.toLocaleString('es-AR')}</div>

              {/* Caudal dinámico */}
              <div className="highlight">{flow.toLocaleString('es-AR')}</div>

              {/* Acciones con iconos */}
              <div className="actions">
                {isEditing ? (
                  <>
                    <IconButton
                      variant="primary"
                      icon={<IconSave />}
                      ariaLabel="Guardar cambios"
                      title="Guardar"
                      onClick={saveEditing}
                    />
                    <IconButton
                      variant="ghost"
                      icon={<IconCancel />}
                      ariaLabel="Cancelar edición"
                      title="Cancelar"
                      onClick={cancelEditing}
                    />
                  </>
                ) : (
                  <>
                    <IconButton
                      variant="primary"
                      icon={<IconEdit />}
                      ariaLabel="Editar artefacto"
                      title="Editar"
                      onClick={() => startEditing(a)}
                    />
                    <IconButton
                      variant="ghost"
                      icon={<IconDuplicate />}
                      ariaLabel="Duplicar artefacto"
                      title="Duplicar"
                      onClick={() => handleDuplicate(a)}
                    />
                    <IconButton
                      variant="danger"
                      icon={<IconDelete />}
                      ariaLabel="Eliminar artefacto"
                      title="Eliminar"
                      onClick={() => onDelete(a.id)}
                    />
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="muted">
        ✏️ Edita nombre, potencia y unidad. El caudal se recalcula automáticamente según el PCS actual.
      </p>
    </section>
  )
}

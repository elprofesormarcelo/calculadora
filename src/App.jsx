
// App.jsx
// Integra el selector de tema y mejora la estructura visual

import React, { useEffect, useMemo, useState } from 'react'
import PCSConfigurator from './components/PCSConfigurator.jsx'
import ArtifactForm from './components/ArtifactForm.jsx'
import ArtifactList from './components/ArtifactList.jsx'
import ResultCard from './components/ResultCard.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { getInitialTheme, saveTheme } from './utils/theme.js'
import { DEFAULT_PCS_KCAL_PER_M3, caudalFromKcal, kcalFromKw } from './utils/conversions.js'
import './styles.css'

export default function App() {
  // 🎨 Tema (oscuro/claro)
  const [theme, setTheme] = useState(getInitialTheme())
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    saveTheme(theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  // ⚙️ PCS y artefactos
  const [pcs, setPcs] = useState(() => {
    const saved = localStorage.getItem('pcs_kcal_m3')
    return saved ? Number(saved) : DEFAULT_PCS_KCAL_PER_M3
  })

  const [artifacts, setArtifacts] = useState(() => {
    const saved = localStorage.getItem('artifacts')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('pcs_kcal_m3', String(pcs))
  }, [pcs])

  useEffect(() => {
    localStorage.setItem('artifacts', JSON.stringify(artifacts))
  }, [artifacts])

  const totalFlow = useMemo(() => {
    return artifacts.reduce((acc, art) => acc + caudalFromKcal(art.power_kcal_h, pcs), 0)
  }, [artifacts, pcs])

  const handleAddArtifact = (data) => {
    let kcalPerHour = data.powerValue
    if (data.unit === 'kW') {
      kcalPerHour = kcalFromKw(data.powerValue)
    }
    const newArtifact = {
      id: crypto.randomUUID(),
      name: data.name.trim() || 'Artefacto sin nombre',
      unit: data.unit,
      power_kcal_h: Number(kcalPerHour),
      original_input: { value: Number(data.powerValue), unit: data.unit },
    }
    setArtifacts((prev) => [...prev, newArtifact])
  }

  const handleUpdateArtifact = (id, update) => {
    setArtifacts((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a
        const newKcalPerHour =
          update.unit === 'kW' ? kcalFromKw(update.powerValue) : Number(update.powerValue)
        return {
          ...a,
          name: update.name.trim() || a.name,
          unit: update.unit,
          power_kcal_h: Number(newKcalPerHour),
          original_input: { value: Number(update.powerValue), unit: update.unit },
        }
      })
    )
  }

  const handleDelete = (id) => setArtifacts((prev) => prev.filter((a) => a.id !== id))

  const handleClearAll = () => {
    if (confirm('¿Eliminar todos los artefactos? Esta acción no se puede deshacer.')) {
      setArtifacts([])
    }
  }

  return (
    <div className="app">
      <header className="app__header hero">
        <div className="hero__content">
          <div className="app__title">
            <span className="logo">🔥</span>
            <h1>Gasiste — Calculadora de Caudal</h1>
          </div>
          <p className="app__subtitle">
            Convierte potencia térmica (<strong>kcal/h</strong> o <strong>kW</strong>) a caudal de gas (<strong>m³/h</strong>) usando el <strong>PCS</strong>.
          </p>
        </div>
        <div className="hero__actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="app__main container grid-2">
        <div className="stack">
          <PCSConfigurator pcs={pcs} onChange={setPcs} />
          <section className="card info">
            <h2>Concepto y Fórmula</h2>
            <p>
              Los artefactos indican su consumo en <strong>kilocalorías por hora (kcal/h)</strong>, pero el gas circula en
              <strong> metros cúbicos por hora (m³/h)</strong>. Para el cálculo se usa el <em>Poder Calorífico Superior (PCS)</em>.
            </p>
            <p className="formula">
              <code>Caudal (m³/h) = Potencia (kcal/h) ÷ PCS (kcal/m³)</code>
            </p>
            <p>
              Por defecto PCS = <strong>{pcs.toLocaleString('es-AR')}</strong> kcal/m³ (editable).
            </p>
          </section>
          <ArtifactForm onAdd={handleAddArtifact} />
        </div>

        <div className="stack">
          <ArtifactList
            artifacts={artifacts}
            pcs={pcs}
            onUpdate={handleUpdateArtifact}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
          <ResultCard totalFlow={totalFlow} />
        </div>
      </main>

      <footer className="app__footer">
        <small>
          ⚠️ Esta herramienta es orientativa. Verifica siempre según norma aplicable y condiciones reales de suministro.
        </small>
      </footer>
    </div>
  )
}

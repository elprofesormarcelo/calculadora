
// utils/conversions.js
// Funciones de conversión y constantes

// PCS por defecto para gas natural (Argentina, valor típico orientativo)
export const DEFAULT_PCS_KCAL_PER_M3 = 9300

// Conversión de kW a kcal/h
export const kcalFromKw = (kw) => {
  // 1 kW = 860 kcal/h
  return Number(kw) * 860
}

// Caudal (m³/h) desde potencia en kcal/h y PCS
export const caudalFromKcal = (kcalPerHour, pcsKcalPerM3) => {
  const flow = Number(kcalPerHour) / Number(pcsKcalPerM3)
  // Redondeo a 3 decimales para presentación
  return Number.isFinite(flow) ? Number(flow.toFixed(3)) : 0
}

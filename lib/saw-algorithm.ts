// SAW (Simple Additive Weighting) Algorithm Implementation

export interface Criteria {
  id: string
  name: string
  weight: number
  type: "benefit" | "cost" // benefit = semakin tinggi semakin baik, cost = semakin rendah semakin baik
}

export interface Alternative {
  id: string
  name: string
  description: string
  values: Record<string, number> // criteriaId -> value
}

export interface SAWResult {
  alternativeId: string
  alternativeName: string
  normalizedValues: Record<string, number>
  preferenceValue: number
  rank: number
}

export const criteriaWeights = {
  technology: 0.25,
  logic: 0.2,
  creativity: 0.2,
  communication: 0.15,
  business: 0.2,
}

/**
 * Normalisasi matriks keputusan
 * Untuk kriteria benefit: r_ij = x_ij / max(x_ij)
 * Untuk kriteria cost: r_ij = min(x_ij) / x_ij
 */
function normalizeMatrix(alternatives: Alternative[], criteria: Criteria[]): Record<string, Record<string, number>> {
  const normalized: Record<string, Record<string, number>> = {}

  criteria.forEach((criterion) => {
    const values = alternatives.map((alt) => alt.values[criterion.id])
    const maxValue = Math.max(...values)
    const minValue = Math.min(...values)

    alternatives.forEach((alternative) => {
      if (!normalized[alternative.id]) {
        normalized[alternative.id] = {}
      }

      const value = alternative.values[criterion.id]

      if (criterion.type === "benefit") {
        // Untuk benefit: semakin tinggi semakin baik
        normalized[alternative.id][criterion.id] = value / maxValue
      } else {
        // Untuk cost: semakin rendah semakin baik
        normalized[alternative.id][criterion.id] = minValue / value
      }
    })
  })

  return normalized
}

/**
 * Hitung nilai preferensi untuk setiap alternatif
 * V_i = Σ(w_j * r_ij)
 */
function calculatePreferenceValues(
  normalizedMatrix: Record<string, Record<string, number>>,
  criteria: Criteria[],
): Record<string, number> {
  const preferenceValues: Record<string, number> = {}

  Object.keys(normalizedMatrix).forEach((alternativeId) => {
    let sum = 0
    criteria.forEach((criterion) => {
      sum += criterion.weight * normalizedMatrix[alternativeId][criterion.id]
    })
    preferenceValues[alternativeId] = sum
  })

  return preferenceValues
}

/**
 * Implementasi lengkap algoritma SAW
 */
export function calculateSAW(alternatives: Alternative[], criteria: Criteria[]): SAWResult[] {
  // Validasi bobot kriteria (harus total = 1 atau 100%)
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0)
  if (Math.abs(totalWeight - 1) > 0.001) {
    throw new Error("Total bobot kriteria harus sama dengan 1 (100%)")
  }

  // Normalisasi matriks
  const normalizedMatrix = normalizeMatrix(alternatives, criteria)

  // Hitung nilai preferensi
  const preferenceValues = calculatePreferenceValues(normalizedMatrix, criteria)

  // Buat hasil dengan ranking
  const results: SAWResult[] = alternatives.map((alt) => ({
    alternativeId: alt.id,
    alternativeName: alt.name,
    normalizedValues: normalizedMatrix[alt.id],
    preferenceValue: preferenceValues[alt.id],
    rank: 0, // akan diisi setelah sorting
  }))

  // Sort berdasarkan nilai preferensi (descending)
  results.sort((a, b) => b.preferenceValue - a.preferenceValue)

  // Assign ranking
  results.forEach((result, index) => {
    result.rank = index + 1
  })

  return results
}

/**
 * Format nilai preferensi menjadi persentase
 */
export function formatPreferenceValue(value: number): string {
  return `${(value * 100).toFixed(2)}%`
}

/**
 * Get top N recommendations
 */
export function getTopRecommendations(results: SAWResult[], n = 3): SAWResult[] {
  return results.slice(0, n)
}

/**
 * Convert between Bikram Sambat (BS) and Common Era (CE/AD)
 * BS 2000 = CE 1943-1944 (midpoint)
 * For historical period (1700s-1800s): BS = CE + 56.7 years approximately
 * More precise: BS 1779 = CE 1723 (Prithvi Narayan Shah's birth)
 */

export function bsToCE(bsYear: number): number {
  // BS 2000 = CE 1943-1944 (midpoint 1943.5)
  // Difference = 2000 - 1943.5 = 56.5 years
  // For 1700s: BS = CE + 56.5 (approximately)
  // More precise conversion: BS 1779 = CE 1723
  return Math.round(bsYear - 56.5)
}

export function ceToBS(ceYear: number): number {
  return Math.round(ceYear + 56.5)
}

export function formatBSYear(year: number, lang: 'ne' | 'en' = 'en'): string {
  return lang === 'ne' ? `${year} बि.सं.` : `${year} B.S.`
}

export function formatCEYear(year: number, lang: 'ne' | 'en' = 'en'): string {
  return lang === 'ne' ? `${year} ई.सं.` : `${year} A.D.`
}

export function formatYear(year: number, useBS: boolean, lang: 'ne' | 'en' = 'en'): string {
  if (useBS) {
    return formatBSYear(year, lang)
  } else {
    return formatCEYear(bsToCE(year), lang)
  }
}

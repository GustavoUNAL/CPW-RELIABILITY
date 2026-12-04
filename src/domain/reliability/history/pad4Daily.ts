/**
 * Acceso unificado al reporte diario ACR Pad 4 según el mes activo.
 * Noviembre quedó cerrado por presentación GTE (N+1 01–30); el pack
 * novemberDailyPad4.json queda como detalle histórico. Cuando exista
 * decemberDailyPad4.ts, importarlo aquí como en putnDailyGte.ts.
 */
import {
  novemberDailyPad4Field,
  novemberDailyPad4HasData,
  novemberDailyPad4Meta,
  type Pad4DailySnap,
} from "./novemberDailyPad4";

export type { Pad4DailySnap, Pad4DailyUnit, Pad4DailyDay } from "./novemberDailyPad4";

export function pad4DailyHasData(month: string): boolean {
  return novemberDailyPad4HasData(month);
}

export function pad4DailyMeta(month: string) {
  void month;
  return novemberDailyPad4Meta();
}

export function pad4DailyField(month: string): Pad4DailySnap {
  void month;
  return novemberDailyPad4Field();
}

/** Mes con corte Pad 4 más reciente disponible. */
export function pad4OpenMonthHint(): "Dic" | "Nov" {
  return "Nov";
}

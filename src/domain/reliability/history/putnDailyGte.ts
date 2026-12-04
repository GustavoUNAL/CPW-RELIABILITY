/**
 * Acceso unificado al reporte diario GTE PutNorte (Costayaco + Vonú)
 * según el mes activo: Nov → novemberDailyGte · Dic → decemberDailyGte.
 */
import {
  novemberDailyField,
  novemberDailyHasData,
  novemberDailyMeta,
  novemberDailyObsRecent,
  type NovemberDailyField,
  type NovemberDailyFieldSnap,
} from "./novemberDailyGte";
import {
  decemberDailyField,
  decemberDailyHasData,
  decemberDailyMeta,
  decemberDailyObsRecent,
} from "./decemberDailyGte";

export type PutnDailyField = NovemberDailyField;
export type PutnDailyFieldSnap = NovemberDailyFieldSnap;

export function putnDailyHasData(month: string): boolean {
  return novemberDailyHasData(month) || decemberDailyHasData(month);
}

export function putnDailyMeta(month: string) {
  if (decemberDailyHasData(month)) return decemberDailyMeta();
  return novemberDailyMeta();
}

export function putnDailyField(month: string, field: PutnDailyField): PutnDailyFieldSnap {
  if (decemberDailyHasData(month)) return decemberDailyField(field);
  return novemberDailyField(field);
}

export function putnDailyObsRecent(month: string, field: PutnDailyField, limit = 12) {
  if (decemberDailyHasData(month)) return decemberDailyObsRecent(field, limit);
  return novemberDailyObsRecent(field, limit);
}

/** Mes abierto preferido cuando hay corte en curso (Dic si existe pack). */
export function putnOpenMonthHint(): "Dic" | "Nov" {
  if (decemberDailyHasData("Dic")) return "Dic";
  return "Nov";
}

import pack from "./data/decemberDailyGte.json";

export type {
  NovemberDailyField as DecemberDailyField,
  NovemberDailyUnit as DecemberDailyUnit,
  NovemberDailyObs as DecemberDailyObs,
  NovemberDailyDay as DecemberDailyDay,
  NovemberDailyFieldSnap as DecemberDailyFieldSnap,
  NovemberDailyRecord as DecemberDailyRecord,
} from "./novemberDailyGte";

import type {
  NovemberDailyField,
  NovemberDailyFieldSnap,
  NovemberDailyObs,
  NovemberDailyRecord,
} from "./novemberDailyGte";

type Pack = {
  generatedAt: string;
  sourceFile: string;
  month: string;
  corte: string;
  corteLabel: string;
  dateRange: { min: string; max: string };
  columns?: string[];
  fields: Record<NovemberDailyField, NovemberDailyFieldSnap>;
  records: NovemberDailyRecord[];
};

const DATA = pack as Pack;

function emptySnap(campo: NovemberDailyField): NovemberDailyFieldSnap {
  return {
    campo,
    days: 0,
    units: 0,
    hOp: 0,
    hSb: 0,
    hMtoP: 0,
    hMtoC: 0,
    hExt: 0,
    hTot: 0,
    kwh: 0,
    mwh: 0,
    fallas: 0,
    consumoPrimario: 0,
    obsCount: 0,
    disp: null,
    conf: null,
    unitsDetail: [],
    daily: [],
    observaciones: [],
  };
}

export function decemberDailyMeta() {
  return {
    corte: DATA.corte,
    corteLabel: DATA.corteLabel,
    corteDay: Number(DATA.corte.slice(8, 10)),
    sourceFile: DATA.sourceFile,
    generatedAt: DATA.generatedAt,
    dateRange: DATA.dateRange,
    columns: DATA.columns ?? [],
    recordCount: DATA.records?.length ?? 0,
  };
}

export function decemberDailyField(field: NovemberDailyField): NovemberDailyFieldSnap {
  const snap = DATA.fields[field];
  if (!snap) return emptySnap(field);
  return {
    ...snap,
    consumoPrimario: snap.consumoPrimario ?? 0,
    obsCount: snap.obsCount ?? snap.observaciones?.length ?? 0,
    observaciones: snap.observaciones ?? [],
    unitsDetail: (snap.unitsDetail ?? []).map((u) => ({
      ...u,
      consumoPrimario: u.consumoPrimario ?? 0,
      capInstKw: u.capInstKw ?? 0,
      horometroFinal: u.horometroFinal ?? null,
    })),
  };
}

export function decemberDailyHasData(month: string): boolean {
  return month === "Dic" || month === DATA.month;
}

export function decemberDailyRecords(field?: NovemberDailyField): NovemberDailyRecord[] {
  const rows = DATA.records ?? [];
  return field ? rows.filter((r) => r.campo === field) : rows;
}

export function decemberDailyObsRecent(field: NovemberDailyField, limit = 12): NovemberDailyObs[] {
  return decemberDailyField(field).observaciones.slice(0, limit);
}

export { fmtPctDaily } from "./novemberDailyGte";

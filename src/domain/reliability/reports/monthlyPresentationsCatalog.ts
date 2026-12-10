/** Catálogo de presentaciones HTML/PDF por mes (Costayaco PUTN y Pad 4). */

export type PresentationField = "costayaco" | "acordionero";

export type MonthlyPresentationPack = {
  monthKey: string;
  isoMonth: string;
  label: string;
  field: PresentationField;
  /** HTML principal servido bajo /presentaciones/... */
  htmlHref: string;
  /** PDF de cierre servido bajo /presentaciones/... (descarga). */
  pdfHref?: string;
  /** Nombre de archivo sugerido al descargar el PDF. */
  pdfFileName?: string;
  status: "cierre" | "preliminar" | "modelo";
  note?: string;
};

const MONTH_ISO: Record<string, string> = {
  Ene: "2026-01",
  Feb: "2026-02",
  Mar: "2026-03",
  Abr: "2026-04",
  May: "2026-05",
  Jun: "2026-06",
  Jul: "2026-07",
  Ago: "2026-08",
  Sep: "2026-09",
  Oct: "2026-10",
  Nov: "2026-11",
  Dic: "2026-12",
};

const MONTH_LABEL: Record<string, string> = {
  Ene: "Enero",
  Feb: "Febrero",
  Mar: "Marzo",
  Abr: "Abril",
  May: "Mayo",
  Jun: "Junio",
  Jul: "Julio",
  Ago: "Agosto",
  Sep: "Septiembre",
  Oct: "Octubre",
  Nov: "Noviembre",
  Dic: "Diciembre",
};

function href(field: PresentationField, iso: string, file: string) {
  return `/presentaciones/${field}/${iso}/${encodeURIComponent(file)}`;
}

function pack(
  partial: Omit<MonthlyPresentationPack, "htmlHref" | "pdfHref" | "pdfFileName"> & {
    htmlFile: string;
    pdfFile?: string;
  },
): MonthlyPresentationPack {
  const { htmlFile, pdfFile, ...rest } = partial;
  return {
    ...rest,
    htmlHref: href(rest.field, rest.isoMonth, htmlFile),
    ...(pdfFile
      ? {
          pdfHref: href(rest.field, rest.isoMonth, pdfFile),
          pdfFileName: pdfFile,
        }
      : {}),
  };
}

/**
 * HTML tal cual en data/{Campo}/informes/{AAAA-MM}/.
 * Preferir *-GTE.html cuando exista; si no, indicadores-{mes}-*.html del mes.
 */
export const COSTAYACO_MONTHLY_PRESENTATIONS: MonthlyPresentationPack[] = [
  pack({
    monthKey: "Jun",
    isoMonth: "2026-06",
    label: "Junio",
    field: "costayaco",
    htmlFile: "indicadores-junio-2026-GTE.html",
    pdfFile: "indicadores-junio-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Jul",
    isoMonth: "2026-07",
    label: "Julio",
    field: "costayaco",
    htmlFile: "indicadores-julio-2026-GTE.html",
    pdfFile: "indicadores-julio-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Ago",
    isoMonth: "2026-08",
    label: "Agosto",
    field: "costayaco",
    htmlFile: "indicadores-agosto-2026-GTE.html",
    pdfFile: "indicadores-agosto-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Sep",
    isoMonth: "2026-09",
    label: "Septiembre",
    field: "costayaco",
    htmlFile: "indicadores-septiembre-2026.html",
    pdfFile: "indicadores-septiembre-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Oct",
    isoMonth: "2026-10",
    label: "Octubre",
    field: "costayaco",
    htmlFile: "indicadores-octubre-2026-GTE.html",
    pdfFile: "indicadores-octubre-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Nov",
    isoMonth: "2026-11",
    label: "Noviembre",
    field: "costayaco",
    htmlFile: "indicadores-noviembre-2026-GTE.html",
    pdfFile: "indicadores-noviembre-2026-GTE.pdf",
    status: "cierre",
    note: "Mismo deck del PDF de cierre; valores alineados al análisis GTE (Data Soporte + dashboard).",
  }),
  pack({
    monthKey: "Dic",
    isoMonth: "2026-12",
    label: "Diciembre",
    field: "costayaco",
    // El *-GTE.html de dic aún replica el cierre de octubre; el deck vive con el corte diario.
    htmlFile: "indicadores-diciembre-2026-deck.html",
    status: "preliminar",
    note: "Preliminar · corte 1 dic 2026 (reporte diario GTE). Sin días 2–4 en el Excel fuente.",
  }),
];

/** Presentaciones Acordionero Pad 4 — mismo criterio: HTML de data/Acordionero/informes. */
export const PAD4_MONTHLY_PRESENTATIONS: MonthlyPresentationPack[] = [
  pack({
    monthKey: "Ago",
    isoMonth: "2026-08",
    label: "Agosto",
    field: "acordionero",
    htmlFile: "indicadores-agosto-PAD4-2026.html",
    pdfFile: "Indicadores Agosto pad 4.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Sep",
    isoMonth: "2026-09",
    label: "Septiembre",
    field: "acordionero",
    htmlFile: "indicadores-septiembre-2026.html",
    pdfFile: "indicadores-septiembre-PAD4-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Oct",
    isoMonth: "2026-10",
    label: "Octubre",
    field: "acordionero",
    htmlFile: "indicadores-octubre-PAD4-2026.html",
    pdfFile: "indicadores-octubre-PAD4-2026.pdf",
    status: "cierre",
  }),
  pack({
    monthKey: "Nov",
    isoMonth: "2026-11",
    label: "Noviembre",
    field: "acordionero",
    htmlFile: "Indicadores COPOWER ACRD · Noviembre 2026 GTE.html",
    pdfFile: "Indicadores COPOWER ACRD · Noviembre 2026 GTE.pdf",
    status: "cierre",
  }),
];

export function monthIso(monthKey: string): string | null {
  return MONTH_ISO[monthKey] ?? null;
}

export function monthLabelOf(monthKey: string): string {
  return MONTH_LABEL[monthKey] ?? monthKey;
}

export function presentationForMonth(
  monthKey: string,
  field: PresentationField = "costayaco",
): MonthlyPresentationPack | null {
  const list = field === "acordionero" ? PAD4_MONTHLY_PRESENTATIONS : COSTAYACO_MONTHLY_PRESENTATIONS;
  return list.find((p) => p.monthKey === monthKey) ?? null;
}

export function presentationsForField(field: PresentationField): MonthlyPresentationPack[] {
  return field === "acordionero" ? PAD4_MONTHLY_PRESENTATIONS : COSTAYACO_MONTHLY_PRESENTATIONS;
}

/** URL de descarga forzada (Content-Disposition: attachment en el servidor). */
export function presentationDownloadHref(pdfHref: string): string {
  const join = pdfHref.includes("?") ? "&" : "?";
  return `${pdfHref}${join}download=1`;
}

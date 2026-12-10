/** Catálogo de planeación de mantenimiento · Costayaco (PUTN). */

export type MtoField = "costayaco";

export type MtoFile = {
  name: string;
  kind: "pdf" | "xlsx" | "html" | "other";
  href?: string;
  dataPath: string;
};

export type MtoPackage = {
  id: string;
  field: MtoField;
  month: string;
  date: string;
  title: string;
  subtitle: string;
  tags: string[];
  files: MtoFile[];
  detail: "sabana-nov-live" | "files";
};

const SAB = "Costayaco/Mantenimiento/sabana";
const PUB = "/costayaco/mto";

export const COSTAYACO_MTO_PACKAGES: MtoPackage[] = [
  {
    id: "cyc-mto-2026-11-semana-30nov-6dic",
    field: "costayaco",
    month: "2026-11",
    date: "2026-11-30",
    title: "Planeación semanal · 30 nov – 6 dic",
    subtitle: "PDF semanal · PUTN Costayaco",
    tags: ["Semanal", "Nov–Dic"],
    detail: "files",
    files: [
      {
        name: "PLANEACION MANTENIMIENTOS SEMANA 30 Nov - 6 dic.pdf",
        kind: "pdf",
        href: `${PUB}/Planeacion-semana-30nov-6dic-2026.pdf`,
        dataPath: `${SAB}/2026-11/PLANEACION MANTENIMIENTOS SEMANA 30 Nov - 6 dic.pdf`,
      },
    ],
  },
  {
    id: "nov-week-16-22",
    field: "costayaco",
    month: "2026-11",
    date: "2026-11-16",
    title: "Semana 16–22 nov · planeación y sábana",
    subtitle: "Vista interactiva noviembre + PDF semanal",
    tags: ["Semanal", "Sábana"],
    detail: "sabana-nov-live",
    files: [
      {
        name: "Planeación semanal Costayaco 16–22 Nov 2026.pdf",
        kind: "pdf",
        href: `${PUB}/Planeacion-semana-16-22-nov-2026.pdf`,
        dataPath: `${SAB}/2026-11/vite.config.pdf`,
      },
    ],
  },
  {
    id: "sabana-nov-live",
    field: "costayaco",
    month: "2026-11",
    date: "2026-11-01",
    title: "Sábana noviembre 2026 · programa mensual",
    subtitle: "Excel mensual + calendario en app",
    tags: ["Mensual", "Sábana"],
    detail: "sabana-nov-live",
    files: [
      {
        name: "SABANA MMTOS GEN PUTUMAYO 1 - final.xlsx",
        kind: "xlsx",
        href: `${PUB}/sabana-2026-11.xlsx`,
        dataPath: `${SAB}/2026-11/SABANA MMTOS GEN PUTUMAYO 1 - final.xlsx`,
      },
    ],
  },
  {
    id: "cyc-mto-2026-10-semana-26oct-1nov",
    field: "costayaco",
    month: "2026-10",
    date: "2026-10-26",
    title: "Planeación semanal · 26 oct – 1 nov",
    subtitle: "PDF desde reunión de avances · inbox",
    tags: ["Semanal"],
    detail: "files",
    files: [
      {
        name: "PLANEACION MANTENIMIENTOS SEMANA 26 OCT AL 1 NOV 2026.pdf",
        kind: "pdf",
        href: `${PUB}/Planeacion-semana-26oct-1nov-2026.pdf`,
        dataPath:
          "inbox/Costayaco/reunion-avances-2026-10/data/mantenimiento/PLANEACION MANTENIMIENTOS SEMANA 26 OCT AL 1 NOV 2026.pdf",
      },
    ],
  },
  {
    id: "cyc-mto-2026-10-sabana",
    field: "costayaco",
    month: "2026-10",
    date: "2026-10-01",
    title: "Sábana octubre 2026",
    subtitle: "Programa mensual de mantenimientos",
    tags: ["Mensual", "Sábana"],
    detail: "files",
    files: [
      {
        name: "SABANA MMTOS GEN PUTUMAYO 1 (1).xlsx",
        kind: "xlsx",
        href: `${PUB}/sabana-2026-10.xlsx`,
        dataPath: `${SAB}/2026-10/SABANA MMTOS GEN PUTUMAYO 1 (1).xlsx`,
      },
    ],
  },
  {
    id: "cyc-mto-2026-09-semana-31ago-6sep",
    field: "costayaco",
    month: "2026-09",
    date: "2026-08-31",
    title: "Planeación semanal · 31 ago – 6 sep",
    subtitle: "PDF semanal · PUTN Costayaco",
    tags: ["Semanal"],
    detail: "files",
    files: [
      {
        name: "PLANEACION MANTENIMIENTOS SEMANA DEL 31 AL 6 SEP 2026.pdf",
        kind: "pdf",
        href: `${PUB}/Planeacion-semana-31ago-6sep-2026.pdf`,
        dataPath: `${SAB}/2026-09/PLANEACION MANTENIMIENTOS SEMANA DEL 31 AL 6 SEP 2026.pdf`,
      },
    ],
  },
  {
    id: "cyc-mto-2026-09-sabana",
    field: "costayaco",
    month: "2026-09",
    date: "2026-09-01",
    title: "Sábana septiembre 2026",
    subtitle: "Programa mensual de mantenimientos",
    tags: ["Mensual", "Sábana"],
    detail: "files",
    files: [
      {
        name: "SABANA MMTOS GEN PUTUMAYO 1 (1).xlsx",
        kind: "xlsx",
        href: `${PUB}/sabana-2026-09.xlsx`,
        dataPath: `${SAB}/2026-09/SABANA MMTOS GEN PUTUMAYO 1 (1).xlsx`,
      },
    ],
  },
  {
    id: "cyc-mto-2026-08-sabana",
    field: "costayaco",
    month: "2026-08",
    date: "2026-08-01",
    title: "Sábana agosto 2026",
    subtitle: "Programa mensual de mantenimientos",
    tags: ["Mensual", "Sábana"],
    detail: "files",
    files: [
      {
        name: "SABANA MMTOS GEN PUTUMAYO Agosto 2026.xlsx",
        kind: "xlsx",
        href: `${PUB}/sabana-2026-08.xlsx`,
        dataPath: `${SAB}/2026-08/SABANA MMTOS GEN PUTUMAYO Agosto 2026.xlsx`,
      },
    ],
  },
  {
    id: "cyc-mto-2026-07-sabana",
    field: "costayaco",
    month: "2026-07",
    date: "2026-07-01",
    title: "Sábana julio 2026",
    subtitle: "Programa mensual de mantenimientos",
    tags: ["Mensual", "Sábana"],
    detail: "files",
    files: [
      {
        name: "SABANA MMTOS GEN PUTUMAYO Julio 2026 Mes de Julio.xlsx",
        kind: "xlsx",
        href: `${PUB}/sabana-2026-07.xlsx`,
        dataPath: `${SAB}/2026-07/SABANA MMTOS GEN PUTUMAYO Julio 2026 Mes de Julio.xlsx`,
      },
    ],
  },
];

export function mtoForField(field: MtoField): MtoPackage[] {
  return COSTAYACO_MTO_PACKAGES.filter((p) => p.field === field).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function formatMtoDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${months[m - 1]} ${y}`;
}
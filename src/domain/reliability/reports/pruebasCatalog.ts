/** Catálogo de historial de pruebas · Costayaco (PUTN) y Acordionero (Pad 4). */

export type PruebasField = "costayaco" | "pad4";

export type PruebaFile = {
  name: string;
  kind: "pdf" | "xlsx" | "xls" | "html" | "png" | "other";
  /** Ruta pública servida por Vite (si existe). */
  href?: string;
  /** Ruta relativa bajo data/ (referencia de carpeta). */
  dataPath: string;
};

export type PruebaPackage = {
  id: string;
  field: PruebasField;
  month: string;
  date: string;
  title: string;
  subtitle: string;
  units: string[];
  files: PruebaFile[];
  /** Vista de detalle editable asociada. */
  detail: "cyc-batch" | "g801" | "files";
};

const PAD4_OP = "Acordionero/operacion/pruebas";
const PAD4_OP_NOV = `${PAD4_OP}/2026-11`;

export const PRUEBAS_PACKAGES: PruebaPackage[] = [
  {
    id: "pad4-2026-11-g801",
    field: "pad4",
    month: "2026-11",
    date: "2026-11-25",
    title: "Prueba con carga · G-801",
    subtitle: "ACR-PAD-4 · 09:20–10:20 · 1.250 kW · sin alarmas",
    units: ["G-801"],
    detail: "g801",
    files: [
      {
        name: "Prueba con carga G-801 – ACR-PAD-4 – 25 11 2026.pdf",
        kind: "pdf",
        href: "/pad4/pruebas-2026-11/Prueba-carga-G801-ACR-PAD4-25-11-2026.pdf",
        dataPath: `${PAD4_OP}/2026-11/Prueba con carga G-801 – ACR-PAD-4 – 25 11 2026.pdf`,
      },
      {
        name: "Prueba con carga G-801 – ACR-PAD-4 – 25 11 2026.html",
        kind: "html",
        href: "/pad4/pruebas-2026-11/Prueba-carga-G801-ACR-PAD4-25-11-2026.html",
        dataPath: `${PAD4_OP_NOV}/G-801/Prueba con carga G-801 – ACR-PAD-4 – 25 11 2026.html`,
      },
      {
        name: "G-801 Tendencias HT y LT.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-801-Tendencias-HT-LT.png",
        dataPath: `${PAD4_OP_NOV}/G-801/G-801 Tendencias HT y LT.png`,
      },
      {
        name: "G-801 Tendencias carga.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-801-Tendencias-carga.png",
        dataPath: `${PAD4_OP_NOV}/G-801/G-801 Tendencias carga.png`,
      },
      {
        name: "G-801 Tendencias entrada Gas.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-801-Tendencias-entrada-gas.png",
        dataPath: `${PAD4_OP_NOV}/G-801/G-801 Tendencias entrada Gas.png`,
      },
      {
        name: "G-801 Tendencias temperatura cilindros.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-801-Tendencias-temperatura-cilindros.png",
        dataPath: `${PAD4_OP_NOV}/G-801/G-801 Tendencias temperatura cilindros.png`,
      },
      {
        name: "G-801 Tendencias vibraciones cilindros.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-801-Tendencias-vibraciones-cilindros.png",
        dataPath: `${PAD4_OP_NOV}/G-801/G-801 Tendencias vibraciones cilindros.png`,
      },
      {
        name: "Condiciones de gas 9 am.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/Condiciones-gas-09am.png",
        dataPath: `${PAD4_OP_NOV}/G-801/Condiciones de gas 9 am.png`,
      },
      {
        name: "Condiciones de gas 10 am.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/Condiciones-gas-10am.png",
        dataPath: `${PAD4_OP_NOV}/G-801/Condiciones de gas 10 am.png`,
      },
      {
        name: "Event Log G-801.xls",
        kind: "xls",
        href: "/pad4/pruebas-2026-11/Event-Log-G-801.xls",
        dataPath: `${PAD4_OP_NOV}/G-801/Event Log G-801.xls`,
      },
      {
        name: "Alarm Log G-801.xls",
        kind: "xls",
        href: "/pad4/pruebas-2026-11/Alarm-Log-G-801.xls",
        dataPath: `${PAD4_OP_NOV}/G-801/Alarm Log G-801.xls`,
      },
    ],
  },
  {
    id: "pad4-2026-11-g803",
    field: "pad4",
    month: "2026-11",
    date: "2026-11-25",
    title: "Prueba con carga · G-803",
    subtitle: "ACR-PAD-4 · 25/11/2026 · informe HTML/PDF + tendencias y logs",
    units: ["G-803"],
    detail: "files",
    files: [
      {
        name: "Prueba con carga G-803 – ACR-PAD-4 – 25 11 2026.pdf",
        kind: "pdf",
        href: "/pad4/pruebas-2026-11/Prueba-carga-G803-ACR-PAD4-25-11-2026.pdf",
        dataPath: `${PAD4_OP_NOV}/G-803/Prueba con carga G-803 – ACR-PAD-4 – 25 11 2026.pdf`,
      },
      {
        name: "Prueba con carga G-803 – ACR-PAD-4 – 25 11 2026.html",
        kind: "html",
        href: "/pad4/pruebas-2026-11/Prueba-carga-G803-ACR-PAD4-25-11-2026.html",
        dataPath: `${PAD4_OP_NOV}/G-803/Prueba con carga G-803 – ACR-PAD-4 – 25 11 2026.html`,
      },
      {
        name: "G-803 Tendencias HT y LT.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Tendencias-HT-LT.png",
        dataPath: `${PAD4_OP_NOV}/G-803/G-803 Tendencias HT y LT.png`,
      },
      {
        name: "G-803 Tendencias carga.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Tendencias-carga.png",
        dataPath: `${PAD4_OP_NOV}/G-803/G-803 Tendencias carga.png`,
      },
      {
        name: "G-803 Tendencias entrada Gas.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Tendencias-entrada-gas.png",
        dataPath: `${PAD4_OP_NOV}/G-803/G-803 Tendencias entrada Gas.png`,
      },
      {
        name: "G-803 Tendencias temperatura cilindros.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Tendencias-temperatura-cilindros.png",
        dataPath: `${PAD4_OP_NOV}/G-803/G-803 Tendencias temperatura cilindros.png`,
      },
      {
        name: "G-803 Tendencias vibraciones cilindros.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Tendencias-vibraciones-cilindros.png",
        dataPath: `${PAD4_OP_NOV}/G-803/G-803 Tendencias vibraciones cilindros.png`,
      },
      {
        name: "Condiciones de gas 9 am.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Condiciones-gas-09am.png",
        dataPath: `${PAD4_OP_NOV}/G-803/Condiciones de gas 9 am.png`,
      },
      {
        name: "Condiciones de gas 10 am.png",
        kind: "png",
        href: "/pad4/pruebas-2026-11/G-803-Condiciones-gas-10am.png",
        dataPath: `${PAD4_OP_NOV}/G-803/Condiciones de gas 10 am.png`,
      },
      {
        name: "Evento Log G-803.xls",
        kind: "xls",
        href: "/pad4/pruebas-2026-11/Event-Log-G-803.xls",
        dataPath: `${PAD4_OP_NOV}/G-803/Evento Log G-803.xls`,
      },
      {
        name: "Alarm Log G-803.xls",
        kind: "xls",
        href: "/pad4/pruebas-2026-11/Alarm-Log-G-803.xls",
        dataPath: `${PAD4_OP_NOV}/G-803/Alarm Log G-803.xls`,
      },
    ],
  },
  {
    id: "pad4-2026-11-g807",
    field: "pad4",
    month: "2026-11",
    date: "2026-11-06",
    title: "Prueba con carga · G-807",
    subtitle: "ACR-PAD-4 · informe 6 nov · operacion/pruebas",
    units: ["G-807"],
    detail: "files",
    files: [
      {
        name: "Prueba con carga G-807 – ACR-PAD-4 – 06 11 2026.pdf",
        kind: "pdf",
        href: "/pad4/pruebas-2026-11/Prueba-carga-G807-ACR-PAD4-06-11-2026.pdf",
        dataPath: `${PAD4_OP_NOV}/Prueba con carga G-807 – ACR-PAD-4 – 06 11 2026.pdf`,
      },
    ],
  },
  {
    id: "pad4-2026-10-formato",
    field: "pad4",
    month: "2026-10",
    date: "2026-10-01",
    title: "Formato variables · pruebas de carga",
    subtitle: "ACR-PAD-4 · octubre 2026 · registro KW",
    units: ["Pad 4"],
    detail: "files",
    files: [
      {
        name: "FORMATO VARIABLES PRUEBAS DE CARGA  KW ACR PAD 4.xlsx",
        kind: "xlsx",
        href: "/pad4/pruebas-2026-10/Formato-variables-pruebas-carga-KW-ACR-PAD4.xlsx",
        dataPath: `${PAD4_OP}/2026-10/FORMATO VARIABLES PRUEBAS DE CARGA  KW ACR PAD 4.xlsx`,
      },
    ],
  },
  {
    id: "pad4-2026-09-formato",
    field: "pad4",
    month: "2026-09",
    date: "2026-09-01",
    title: "Formato variables · pruebas de carga",
    subtitle: "ACR-PAD-4 · septiembre 2026 · registro KW",
    units: ["Pad 4"],
    detail: "files",
    files: [
      {
        name: "FORMATO VARIABLES PRUEBAS DE CARGA  KW ACR PAD 4.xlsx",
        kind: "xlsx",
        href: "/pad4/pruebas-2026-09/Formato-variables-pruebas-carga-KW-ACR-PAD4.xlsx",
        dataPath: `${PAD4_OP}/2026-09/FORMATO VARIABLES PRUEBAS DE CARGA  KW ACR PAD 4.xlsx`,
      },
    ],
  },
  {
    id: "cyc-2026-11-planeacion",
    field: "costayaco",
    month: "2026-11",
    date: "2026-11-01",
    title: "Planeación pruebas máxima carga · noviembre",
    subtitle: "HTML de planeación mensual · PUTN Costayaco",
    units: ["PUTN", "Máxima carga"],
    detail: "files",
    files: [
      {
        name: "planeacion PRUEBAS DE MÁXIMA CARGA MES DE NOVIEMBRE 2026.html",
        kind: "html",
        href: "/costayaco/pruebas/Planeacion-pruebas-maxima-carga-noviembre-2026.html",
        dataPath:
          "Costayaco/Mantenimiento/sabana/2026-11/planeacion PRUEBAS DE MÁXIMA CARGA MES DE NOVIEMBRE 2026.html",
      },
    ],
  },
  {
    id: "cyc-2026-07-windrock-cpw10",
    field: "costayaco",
    month: "2026-07",
    date: "2026-07-15",
    title: "Windrock · CPW-10",
    subtitle: "INF-PM · análisis Windrock · julio 2026",
    units: ["CPW-10"],
    detail: "files",
    files: [
      {
        name: "INF-PM Windrock CPW10 julio 2026.pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Windrock-CPW10-julio-2026.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/windrock/INF-PM-INF-GA202600148 PROYECTO COSTAYACO MOTOGENERADOR CPW10  JULIO 2026.pdf",
      },
    ],
  },
  {
    id: "cyc-2026-07-windrock-cpw11",
    field: "costayaco",
    month: "2026-07",
    date: "2026-07-15",
    title: "Windrock · CPW-11",
    subtitle: "INF-PM · análisis Windrock · julio 2026",
    units: ["CPW-11"],
    detail: "files",
    files: [
      {
        name: "INF-PM Windrock CPW11 julio 2026.pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Windrock-CPW11-julio-2026.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/windrock/INF-PM-INF-GA202600148 PROYECTO COSTAYACO MOTOGENERADOR CPW11  JULIO 2026.pdf",
      },
    ],
  },
  {
    id: "cyc-2026-10-cromatografia",
    field: "costayaco",
    month: "2026-10",
    date: "2026-10-21",
    title: "Cromatografía de gases · PutNorte",
    subtitle: "INFR 26-975 a 26-980 · GTE · oct 2026",
    units: ["PUTN", "MQT", "Vonú", "GLP"],
    detail: "files",
    files: [
      {
        name: "INFR 26-976 · Gases PutNorte (21 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-976-PutNorte-21-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR 26-976_GASES_PUT NORTE_GTE (21-OCT-26).pdf",
      },
      {
        name: "INFR 26-979 · Gases PutNorte (20 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-979-PutNorte-20-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR 26-979_GASES_PUT NORTE_GTE (20-OCT-26).pdf",
      },
      {
        name: "INFR 26-980 · Gases MQT (16 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-980-MQT-16-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR 26-980_GASES_PUT NORTE_GTE MQT (16-OCT-26).pdf",
      },
      {
        name: "INFR 26-978 · Gases MQT (15 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-978-MQT-15-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR 26-978_GASES_PUT NORTE_GTE MQT (15-OCT-26).pdf",
      },
      {
        name: "INFR 26-977 · Gases Vonú (15 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-977-Vonu-15-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR 26-977_GASES_PUT NORTE_GTE VONU (15-OCT-26).pdf",
      },
      {
        name: "INFR 26-975 · GLP PutNorte (15 oct).pdf",
        kind: "pdf",
        href: "/costayaco/pruebas/Cromatografia-26-975-GLP-15-oct.pdf",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/cromatografia/INFR-26-975_GLP PUT NORTE_GTE (15-OCT-26).pdf",
      },
    ],
  },
  {
    id: "cyc-2026-11",
    field: "costayaco",
    month: "2026-11",
    date: "2026-11-28",
    title: "Máxima carga · noviembre 2026",
    subtitle: "Formato FO · 8 Costayaco + Jinan-01 Vonú",
    units: [
      "JINAN-10",
      "JINAN-11",
      "JINAN-12",
      "JINAN-01",
      "CPW-01",
      "CPW-02",
      "CPW-04",
      "CPW-03",
      "CPW-05",
    ],
    detail: "cyc-batch",
    files: [
      {
        name: "Formato pruebas de máxima carga NOVIEMBRE 2026.xlsx",
        kind: "xlsx",
        href: "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-11.xlsx",
        dataPath:
          "Costayaco/operacion/pruebas/2026-11/maxima carga/Formato pruebas de máxima carga NOVIEMBRE 2026.xlsx",
      },
    ],
  },
  {
    id: "cyc-2026-10",
    field: "costayaco",
    month: "2026-10",
    date: "2026-10-29",
    title: "Máxima carga · octubre 2026",
    subtitle: "Formato FO · CPW-01/02/03/04 + Jinan Vonú",
    units: ["CPW-01", "CPW-02", "CPW-03", "CPW-04", "JINAN-02", "JINAN-01"],
    detail: "cyc-batch",
    files: [
      {
        name: "Formato pruebas de máxima carga Octubre 2026.xlsx",
        kind: "xlsx",
        href: "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-10.xlsx",
        dataPath: "Costayaco/operacion/pruebas/2026-10/Formato pruebas de máxima carga Octubre 2026.xlsx",
      },
    ],
  },
  {
    id: "cyc-2026-09",
    field: "costayaco",
    month: "2026-09",
    date: "2026-09-21",
    title: "Máxima carga · septiembre 2026",
    subtitle: "Formato FO · 9 equipos Costayaco",
    units: [
      "CPW-01",
      "CPW-02",
      "CPW-03",
      "CPW-04",
      "CPW-06",
      "CPW-07",
      "JINAN-10",
      "JINAN-11",
      "JINAN-12",
    ],
    detail: "cyc-batch",
    files: [
      {
        name: "Formato pruebas de máxima carga SEPTIEMBRE.xlsx",
        kind: "xlsx",
        href: "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-09.xlsx",
        dataPath: "Costayaco/operacion/pruebas/2026-09/Formato pruebas de máxima carga SEPTIEMBRE._.xlsx",
      },
    ],
  },
];

export function pruebasForField(field: PruebasField): PruebaPackage[] {
  return PRUEBAS_PACKAGES.filter((p) => p.field === field).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function formatPruebaDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${months[m - 1]} ${y}`;
}

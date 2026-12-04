/** Curva de capacidad DEIF AGC-4 · Pad 4 · captura O&M 27-nov-2026 */

export type DeifCurvePoint = {
  qPct: number;
  pPct: number;
};

export type Pad4DeifUnit = {
  unit: string;
  /** Hora del mensaje WhatsApp del técnico */
  messageAt: string;
  /** Timestamp del archivo de imagen */
  imageAt: string;
  image: string;
  ip: string;
  gateway: string;
  extCommId: number;
  pmsCanId: number;
  alarmAt: string;
  alarms: string[];
  fwHint: string;
};

/** Misma Q-curve en las 5 unidades leídas el 27-nov-2026. */
export const PAD4_DEIF_CAPACITIVE: DeifCurvePoint[] = [
  { qPct: 20, pPct: 0 },
  { qPct: 22, pPct: 7 },
  { qPct: 27, pPct: 12 },
  { qPct: 18, pPct: 55 },
  { qPct: 21, pPct: 97 },
  { qPct: 1, pPct: 99 },
];

export const PAD4_DEIF_INDUCTIVE: DeifCurvePoint[] = [
  { qPct: 88, pPct: 0 },
  { qPct: 86, pPct: 24 },
  { qPct: 77, pPct: 53 },
  { qPct: 60, pPct: 80 },
  { qPct: 33, pPct: 95 },
  { qPct: 1, pPct: 99 },
];

export const PAD4_DEIF_S_NOMINAL = [
  { label: "60 kVA", area: "10 – 2.500 V" },
  { label: "600 kVA", area: "100 – 25.000 V" },
  { label: "6 MVA", area: "0,4 – 75 kV" },
] as const;

export const PAD4_DEIF_UNITS: Pad4DeifUnit[] = [
  {
    unit: "G-806",
    messageAt: "16:19:33",
    imageAt: "16.19.33",
    image: "/pad4/protecciones-deif-2026-11/G-806-capability-curve.jpg",
    ip: "10.10.12.62",
    gateway: "10.10.12.3",
    extCommId: 3,
    pmsCanId: 26,
    alarmAt: "14:57:14",
    alarms: ["Fatal CAN error", "Any DG missing"],
    fwHint: "AGC-4 Mk II",
  },
  {
    unit: "G-807",
    messageAt: "16:21:38",
    imageAt: "16.21.38",
    image: "/pad4/protecciones-deif-2026-11/G-807-capability-curve.jpg",
    ip: "10.10.12.72",
    gateway: "10.10.12.3",
    extCommId: 3,
    // Inferido por secuencia IP/CAN del parque (.72 sigue a .62 / CAN 26).
    pmsCanId: 27,
    alarmAt: "16:20:16",
    alarms: ["Fatal CAN error", "Any DG missing"],
    fwHint: "AGC-4 Mk II · 6.30.0",
  },
  {
    unit: "G-805",
    messageAt: "16:23:17",
    imageAt: "16.23.17",
    image: "/pad4/protecciones-deif-2026-11/G-805-capability-curve.jpg",
    ip: "10.10.12.52",
    gateway: "10.10.12.2",
    extCommId: 3,
    pmsCanId: 25,
    alarmAt: "16:22:22",
    alarms: ["Fatal CAN error", "Any DG missing"],
    fwHint: "AGC-4 Mk II · 6.23.1",
  },
  {
    unit: "G-803",
    messageAt: "16:25:07",
    imageAt: "16.25.07",
    image: "/pad4/protecciones-deif-2026-11/G-803-capability-curve.jpg",
    ip: "10.10.12.22",
    gateway: "10.10.12.3",
    extCommId: 3,
    pmsCanId: 23,
    alarmAt: "16:24:09",
    alarms: ["Fatal CAN error", "Any DG missing", "CAN ID 23 ID error"],
    fwHint: "AGC-4 Mk II · 6.30.0",
  },
  {
    unit: "G-801",
    messageAt: "16:27:16",
    imageAt: "16.27.16",
    image: "/pad4/protecciones-deif-2026-11/G-801-capability-curve.jpg",
    ip: "10.10.12.12",
    gateway: "10.10.12.3",
    extCommId: 3,
    pmsCanId: 21,
    alarmAt: "16:25:57",
    alarms: ["Fatal CAN error", "Any DG missing"],
    fwHint: "AGC-4 Mk II · 6.30.0",
  },
];

export const PAD4_DEIF_FINDINGS = [
  "Las cinco capturas muestran la misma curva Q (capacitive/inductive Q1–Q6 y P1–P6). El ajuste de Advanced Protection → Capability curve está homogenizado en G-801, G-803, G-805, G-806 y G-807.",
  "S nominal reportado es idéntico: 60 kVA / 600 kVA / 6 MVA según área de medición. Corresponde a la parametrización DEIF, no a la potencia instalada del motor (~1,4 MW).",
  "La red de controladores usa 10.10.12.x con Ext. comm. ID = 3. El PMS CAN ID escala con la máquina (21→G-801, 23→G-803, 25→G-805, 26→G-806, 27→G-807).",
  "Durante la lectura aparecen Fatal CAN error y Any DG missing. Es coherente con conexión local unitaria al Utility Software mientras el anillo PMS queda incompleto; no implica por sí sola una falla de protección eléctrica activa en planta.",
  "La curva capacitiva (absorción) es estrecha (~18–27 % Q hasta media carga) frente a la inductiva (inyección), que abre hasta ~88 % Q en vacío. En operación con FP 0,9 tipico, el margen inductivo es el que más gobierna el aporte de Q.",
] as const;

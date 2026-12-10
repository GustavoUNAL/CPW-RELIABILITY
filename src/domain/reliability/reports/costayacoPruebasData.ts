/** Semilla editable · pruebas de máxima carga Costayaco (sep–nov 2026). */

export type CycPruebaMonth = "2026-09" | "2026-10" | "2026-11";

export type CycPruebaUnit = {
  id: string;
  month: CycPruebaMonth;
  unit: string;
  date: string;
  field: string;
  gas: string;
  start: string;
  end: string;
  loadHint: string;
  operators: string;
  summary: string;
};

export type CycPruebasDoc = {
  kicker: string;
  title: string;
  summary: string;
  units: CycPruebaUnit[];
};

export const CYC_PRUEBAS_FILES: Record<CycPruebaMonth, string> = {
  "2026-09": "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-09.xlsx",
  "2026-10": "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-10.xlsx",
  "2026-11": "/costayaco/pruebas/Formato-pruebas-maxima-carga-2026-11.xlsx",
};

export const CYC_PRUEBAS_STORAGE_KEY = "cyc-pruebas-max-carga-2026-09-11-v2";

export const CYC_PRUEBAS_DEFAULT: CycPruebasDoc = {
  kicker: "Costayaco · Operación · pruebas de máxima carga",
  title: "Pruebas de máxima carga · sep–nov 2026",
  summary:
    "Formatos FO de máxima carga por máquina. Septiembre: 9 en Costayaco. Octubre: 4 Costayaco + 2 Jinan Vonú. Noviembre: 8 Costayaco + 1 Jinan Vonú (cierre 28-nov / 30-nov / 01-dic).",
  units: [
    {
      id: "2026-09-CPW-01",
      month: "2026-09",
      unit: "CPW-01",
      date: "2026-09-21",
      field: "Costayaco",
      gas: "MRU",
      start: "07:44",
      end: "08:44",
      loadHint: "680–810 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Comportamiento dinámico estable. Potencia activa ~680–810 kW. Tensión ~4.177–4.162 V · corriente 115–116 A. Sin oscilaciones sostenidas ni condiciones anormales.",
    },
    {
      id: "2026-09-CPW-02",
      month: "2026-09",
      unit: "CPW-02",
      date: "2026-09-21",
      field: "Costayaco",
      gas: "MRU",
      start: "09:13",
      end: "10:13",
      loadHint: "650–820 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Estable ante cambios de carga. Potencia ~650–820 kW. Tensión ~4.168–4.150 V · corriente 108–117 A. Respuesta satisfactoria sin oscilaciones prolongadas.",
    },
    {
      id: "2026-09-CPW-03",
      month: "2026-09",
      unit: "CPW-03",
      date: "2026-09-21",
      field: "Costayaco",
      gas: "MRU",
      start: "10:37",
      end: "11:37",
      loadHint: "680–810 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Potencia ~680–810 kW. Tensión ~4.169–4.167 V · corriente 116 A estable. Respuesta satisfactoria sin desviaciones significativas.",
    },
    {
      id: "2026-09-CPW-04",
      month: "2026-09",
      unit: "CPW-04",
      date: "2026-09-25",
      field: "Costayaco",
      gas: "MQT",
      start: "09:36",
      end: "10:36",
      loadHint: "1.000–1.040 kW",
      operators: "Cristian Palacios · Oscar Chaves",
      summary:
        "Potencia ~1.000–1.040 kW. Tensión, frecuencia y FP dentro de rangos aceptables. Sin oscilaciones sostenidas ni inestabilidad.",
    },
    {
      id: "2026-09-CPW-06",
      month: "2026-09",
      unit: "CPW-06",
      date: "2026-09-22",
      field: "Costayaco",
      gas: "MQT",
      start: "14:08",
      end: "15:08",
      loadHint: "estable · 461–464 V",
      operators: "José Luis Álvarez · Javier Montes",
      summary:
        "Variables eléctricas en tendencia constante. Tensión ~464–461 V · corriente ~1.487–1.481 A. Sin pérdida de sincronismo. Día soleado, sin afectación.",
    },
    {
      id: "2026-09-CPW-07",
      month: "2026-09",
      unit: "CPW-07",
      date: "2026-09-23",
      field: "Costayaco",
      gas: "MRU",
      start: "09:24",
      end: "10:24",
      loadHint: "680–810 kW",
      operators: "Cristian Palacios · Oscar Chaves",
      summary:
        "Potencia ~680–810 kW. Tensión ~4.177–4.162 V · corriente 115–116 A. Respuesta satisfactoria y estable.",
    },
    {
      id: "2026-09-JINAN-10",
      month: "2026-09",
      unit: "JINAN-10 (CPW-10)",
      date: "2026-09-22",
      field: "Costayaco",
      gas: "MRU",
      start: "06:53",
      end: "07:53",
      loadHint: "estable · 459–463 V",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Tendencia constante en generación. Tensión ~459–463 V · corriente 605–609 A. Sin cambios bruscos ni pérdida de sincronismo.",
    },
    {
      id: "2026-09-CPW-11",
      month: "2026-09",
      unit: "JINAN-11 (CPW-11)",
      date: "2026-09-22",
      field: "Costayaco",
      gas: "Costayaco",
      start: "09:57",
      end: "10:57",
      loadHint: "estable · 459–460 V",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "CPW-11 estable. Tensión ~459–460 V · corriente 604–611 A. Sin interrupciones de generación.",
    },
    {
      id: "2026-09-JINAN-12",
      month: "2026-09",
      unit: "JINAN-12 (CPW-12)",
      date: "2026-09-22",
      field: "Costayaco",
      gas: "Costayaco",
      start: "11:12",
      end: "12:12",
      loadHint: "estable · 457–460 V",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "CPW-12 estable. Tensión ~457–460 V · corriente 577–587 A. Condición climática normal, sin afectación.",
    },
    {
      id: "2026-10-CPW-01",
      month: "2026-10",
      unit: "CPW-01",
      date: "2026-10-29",
      field: "Costayaco",
      gas: "MQT",
      start: "10:15",
      end: "11:15",
      loadHint: "760–800 kW · cierre 783 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Gas MQT. Potencia ~760–800 kW (inicio 784 kW → cierre 783 kW). 60,01 Hz · 1.796 rpm. Tensión 4.162–4.221 V · 116–117 A · FP 0,94. Aceite 71,8 °C / 4,12 bar. Cilindros 560–588 °C (cierre hasta ~688 °C). Estable, sin oscilaciones sostenidas.",
    },
    {
      id: "2026-10-CPW-02",
      month: "2026-10",
      unit: "CPW-02",
      date: "2026-10-29",
      field: "Costayaco",
      gas: "MQT",
      start: "13:30",
      end: "14:30",
      loadHint: "783 → 780 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "Horómetro 15.782 h. Inicio 783 kW · 59,96 Hz · 1.792 rpm · FP 0,93. Cierre 780 kW · 60,01 Hz · 1.800 rpm · FP 0,94. Gas MQT 171→168 psi. Aceite ~74,8 °C / 4,16–4,18 bar. Cilindros 544–580 °C.",
    },
    {
      id: "2026-10-CPW-03",
      month: "2026-10",
      unit: "CPW-03",
      date: "2026-10-29",
      field: "Costayaco",
      gas: "MQT",
      start: "16:00",
      end: "17:00",
      loadHint: "784 → 782 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "14.382 h motor. 784 kW · 281 kVAR · FP 0,95 · 60,01 Hz · 1.796 rpm. Gas entrada 2,74 bar. Throttle 82 % · bypass 33 % · 3 vías 94 %. HT 68→80 °C. Cilindros 546–575 °C. Cierre 782 kW / 14.383 h.",
    },
    {
      id: "2026-10-CPW-04",
      month: "2026-10",
      unit: "CPW-04",
      date: "2026-10-30",
      field: "Costayaco",
      gas: "MQT",
      start: "09:45",
      end: "10:45",
      loadHint: "784 → 1.017 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "5.840 h. Inicio 784 kW · FP 0,94 · 467–468 V · 1.370–1.400 A · 1.796 rpm. Gas 2,82 bar. Throttle 90 % · bypass ~33 % · 3 vías 100 %. HT 65→88 °C. Cilindros 510–520 °C. Cierre 1.017 kW / 5.841 h.",
    },
    {
      id: "2026-10-JINAN-02",
      month: "2026-10",
      unit: "JINAN-02",
      date: "2026-10-30",
      field: "Vonú",
      gas: "Vonú",
      start: "06:34",
      end: "07:34",
      loadHint: "453 → 452 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "8.391 h. 453 kW · 138 kVAR · FP 0,96 · 59,98 Hz · 1.199 rpm. GOV 56 % · AVR 50,5 %. Gas entrada 0,8 bar. Cilindros 591–618 °C. Detonación máx. Cyl 2 · 7,1 Hz. Cierre 452 kW / 8.392 h.",
    },
    {
      id: "2026-10-JINAN-01",
      month: "2026-10",
      unit: "JINAN-01",
      date: "2026-10-31",
      field: "Vonú",
      gas: "Vonú",
      start: "15:24",
      end: "16:24",
      loadHint: "450 → 453 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "8.494 h. 450 kW · 142 kVAR · FP 0,95 · 59,98 Hz · 1.200 rpm. GOV 48,6 % · AVR 50,2 %. Gas 1,9 bar. Cilindros 551–643 °C (Cyl 8 alto). Detonación máx. Cyl 2 · 5,5 Hz. Cierre 453 kW / 8.495 h.",
    },
    {
      id: "2026-11-JINAN-10",
      month: "2026-11",
      unit: "JINAN-10 (CPW-10)",
      date: "2026-11-28",
      field: "Costayaco",
      gas: "MRU",
      start: "15:30",
      end: "16:30",
      loadHint: "450 kW",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "28-nov. Estabilidad en generación, tensión y potencia. Tensión ~459–463 V · corriente 605–609 A. Sin pérdida de sincronismo. Carga entregada 450 kW (esp. 450).",
    },
    {
      id: "2026-11-JINAN-11",
      month: "2026-11",
      unit: "JINAN-11 (CPW-11)",
      date: "2026-11-28",
      field: "Costayaco",
      gas: "Costayaco",
      start: "09:57",
      end: "10:57",
      loadHint: "450 kW",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "28-nov. CPW-11 estable. Tensión ~459–460 V · corriente 604–611 A. Sin interrupciones. Carga entregada 450 kW (esp. 450).",
    },
    {
      id: "2026-11-JINAN-12",
      month: "2026-11",
      unit: "JINAN-12 (CPW-12)",
      date: "2026-11-28",
      field: "Costayaco",
      gas: "Costayaco",
      start: "19:17",
      end: "20:17",
      loadHint: "458 → 453 kW",
      operators: "José Luis Álvarez · Javier Montes Losada",
      summary:
        "28-nov. Inicio 458 kW · 1 kVAR · FP 1 · 458–459 V · 568–569 A · 60,04 Hz · 1.196 rpm · 1.976 h. Cierre 453 kW · 59 kVAR · FP 1. Carga entregada 457 kW (esp. 450).",
    },
    {
      id: "2026-11-JINAN-01",
      month: "2026-11",
      unit: "JINAN-01",
      date: "2026-11-28",
      field: "Vonú",
      gas: "Mezcla CYC-19 / Vonú",
      start: "09:45",
      end: "10:45",
      loadHint: "454–467 kW",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "28-nov · Vonú. 454–467 kW · 478–479 V · 60,02–60,07 Hz · 1.200–1.201 rpm. Carga entregada 461 kW (esp. 450). Condición climática normal.",
    },
    {
      id: "2026-11-CPW-01",
      month: "2026-11",
      unit: "CPW-01",
      date: "2026-11-30",
      field: "Costayaco",
      gas: "MQT",
      start: "13:58",
      end: "14:58",
      loadHint: "784 kW · esp. 780",
      operators: "Cristian Palacios · Andrian Ortega",
      summary:
        "30-nov · gas MQT 157 psi. Carga entregada 784 kW (esp. 780). Ventana 13:58–14:58. Comportamiento dinámico estable según FO noviembre.",
    },
    {
      id: "2026-11-CPW-02",
      month: "2026-11",
      unit: "CPW-02",
      date: "2026-11-30",
      field: "Costayaco",
      gas: "MQT",
      start: "15:06",
      end: "16:06",
      loadHint: "785 kW · esp. 780",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "30-nov · gas MQT 155→152 psi. Carga entregada 785 kW (esp. 780). Ventana 15:06–16:06. Estable en máxima carga.",
    },
    {
      id: "2026-11-CPW-04",
      month: "2026-11",
      unit: "CPW-04",
      date: "2026-11-30",
      field: "Costayaco",
      gas: "MQT",
      start: "16:36",
      end: "17:36",
      loadHint: "1.115 kW · esp. 1.040",
      operators: "Cristian Palacios · Oscar Chaves",
      summary:
        "30-nov · gas MQT. Potencia ~1.000–1.040 kW en narrativa; carga entregada FO 1.115 kW (esp. 1.040). Tensión, frecuencia y FP en rangos aceptables.",
    },
    {
      id: "2026-11-CPW-03",
      month: "2026-11",
      unit: "CPW-03",
      date: "2026-12-01",
      field: "Costayaco",
      gas: "MRU",
      start: "10:53",
      end: "11:53",
      loadHint: "774 kW · esp. 780",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "01-dic · gas MRU 51 psi. Carga entregada 774 kW (esp. 780). Ventana 10:53–11:53. Cierre de campaña noviembre.",
    },
    {
      id: "2026-11-CPW-05",
      month: "2026-11",
      unit: "CPW-05",
      date: "2026-12-01",
      field: "Costayaco",
      gas: "MRU",
      start: "10:56",
      end: "11:56",
      loadHint: "1.115 kW · esp. 1.040",
      operators: "Cristian Palacios · Adrian Ortega",
      summary:
        "01-dic · gas MRU 51 psi. Potencia ~1.000–1.040 kW; carga entregada FO 1.115 kW (esp. 1.040). Sin oscilaciones sostenidas.",
    },
  ],
};

export function cloneCycPruebas(doc: CycPruebasDoc): CycPruebasDoc {
  return structuredClone(doc);
}

export function loadCycPruebas(): CycPruebasDoc {
  try {
    const raw = localStorage.getItem(CYC_PRUEBAS_STORAGE_KEY);
    if (!raw) return cloneCycPruebas(CYC_PRUEBAS_DEFAULT);
    const parsed = JSON.parse(raw) as CycPruebasDoc;
    if (!parsed?.title || !Array.isArray(parsed.units) || parsed.units.length === 0) {
      return cloneCycPruebas(CYC_PRUEBAS_DEFAULT);
    }
    return parsed;
  } catch {
    return cloneCycPruebas(CYC_PRUEBAS_DEFAULT);
  }
}

export function saveCycPruebas(doc: CycPruebasDoc) {
  localStorage.setItem(CYC_PRUEBAS_STORAGE_KEY, JSON.stringify(doc));
}

export function formatCycDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${months[m - 1]} ${y}`;
}

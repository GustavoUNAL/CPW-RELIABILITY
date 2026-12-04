/** Semilla editable de la prueba con carga G-801 · ACR-PAD-4 · 25 nov 2026. */

export type PruebaFact = { label: string; value: string; hint: string };
export type PruebaBlock = { title: string; body: string };
export type PruebaRow = { label: string; a: string; b: string; delta: string };
export type PruebaDoc = {
  kicker: string;
  title: string;
  summary: string;
  facts: PruebaFact[];
  whatDone: string;
  blocks: PruebaBlock[];
  gncTitle: string;
  gncNote: string;
  gncRows: PruebaRow[];
  conclusions: string[];
  source: string;
};

export const PRUEBA_G801_PDF =
  "/pad4/pruebas-2026-11/Prueba-carga-G801-ACR-PAD4-25-11-2026.pdf";

export const PRUEBA_G801_STORAGE_KEY = "pad4-prueba-g801-2026-11-25-v1";

export const PRUEBA_G801_DEFAULT: PruebaDoc = {
  kicker: "Pad 4 · Acordionero · 25 de noviembre de 2026",
  title: "Prueba con carga · Generador G-801",
  summary:
    "Prueba de 1 h (09:20–10:20) a 1.250 kW promedio, con gas alineado Producción – TGI – GNC Tisquirama. Sin alarmas ni disparos.",
  facts: [
    { label: "Duración", value: "1 h", hint: "09:20 a 10:20" },
    { label: "Velocidad", value: "1.800 rpm", hint: "60,0 Hz · 4,2 kV" },
    { label: "Carga promedio", value: "1.250 kW", hint: "potencia fija" },
    { label: "Alarmas / disparos", value: "0", hint: "durante la prueba" },
  ],
  whatDone:
    "Arranque remoto, sincronización a las 09:14 y potencia fija desde las 09:17. Prueba de 09:20 a 10:20 a 1.250 kW promedio, con gas de Producción, TGI y GNC Tisquirama; sin alarmas ni eventos.",
  blocks: [
    {
      title: "Carga eléctrica y combustión",
      body:
        "Potencia estable (~1.250 kW) con oscilación normal. Velocidad fija 1.800 rpm. Tecjet 76–81 %, gobernador ≈ 39,8 %, throttle 100 %, bypass ≈ 31 %, MAT ≈ 54 °C. Sin caídas de carga ni de velocidad.",
    },
    {
      title: "Gas combustible de entrada",
      body:
        "Gas alineado: Producción – TGI – GNC Tisquirama. Presión 2,63–2,72 bar con ciclos de 4–6 min (~0,09 bar). Temperatura de gas 37,7 → 41,2 °C, en aumento continuo. Sin efecto sobre potencia ni rpm.",
    },
    {
      title: "Refrigeración y lubricación",
      body:
        "HT salida 90–91 °C (estable desde ~09:40). HT entrada 73–75 °C · LT salida 57–58 °C. Aceite 81–83 °C a 4,04 bar. Válvula 3V3 HT al 100 % · LT al 80 %. Devanados U/V/W 107–109 °C · DE 55 °C · NDE 39 °C.",
    },
    {
      title: "Temperatura de escape",
      body:
        "Promedio 535–540 °C en 20 cilindros. Dispersión Δ ≈ 15–18 °C. Más alto Cyl 04 ≈ 545 °C; más bajos Cyl 11 y 17 ≈ 530 °C. Ningún cilindro con tendencia creciente en la hora.",
    },
    {
      title: "Detonación y bobinas",
      body:
        "Nivel base 0–20 Hz en todos los cilindros. Picos aislados 40–51 Hz sin persistencia. Pico acumulado Cyl 10 con 70 Hz. Bobinas 12–37 kV (lectura 11:13); más alta Cyl 19 (37 kV), más baja Cyl 07 (12 kV).",
    },
  ],
  gncTitle: "Suministro de GNC Tisquirama (09:00 → 10:00)",
  gncNote:
    "Fuente: status GNC 09:00 y 10:00 del 25/11/2026 · cisterna Tisquirama · acumulado noviembre al 24: 485,76 MSCF (San Roque).",
  gncRows: [
    {
      label: "Presión cisterna #2 (S-06278)",
      a: "3.000 psi",
      b: "2.650 psi",
      delta: "−350 psi",
    },
    {
      label: "Acumulado del día",
      a: "177,73 MSCF",
      b: "194,92 MSCF",
      delta: "+17,19",
    },
    {
      label: "· San Roque",
      a: "169,19 MSCF",
      b: "169,19 MSCF",
      delta: "0",
    },
    {
      label: "· Tisquirama",
      a: "8,54 MSCF",
      b: "25,73 MSCF",
      delta: "+17,19",
    },
    {
      label: "Flujo (FR)",
      a: "21,1 MSCF/h",
      b: "18,3 MSCF/h",
      delta: "−2,8",
    },
    {
      label: "Módulos de respaldo",
      a: "R-60810 Tisquirama",
      b: "+ R-16803 San Roque",
      delta: "+1",
    },
  ],
  conclusions: [
    "Prueba con carga satisfactoria: 1 h a 1.250 kW promedio, 1.800 rpm / 60 Hz, sin alarmas ni disparos.",
    "Combustión y térmicas estables: escape 535–540 °C (Δ ≈ 15–18 °C), HT 90–91 °C, aceite 81–83 °C a 4,0 bar.",
    "Control estable: Tecjet 76–81 %, gobernador ≈ 40 %, MAT ≈ 54 °C sin cambios bruscos.",
    "Generador estable: devanados 107–109 °C · DE 55 °C / NDE 39 °C.",
    "Sin derrateo por detonación: base 0–20 Hz en los 20 cilindros, sin picos sostenidos.",
    "Revisar suministro de gas: presión cíclica 2,63–2,72 bar y temperatura de gas en aumento.",
  ],
  source:
    "Fuente: PDF «Prueba con carga G-801 – ACR-PAD-4 – 25 11 2026». Tendencias HMI y logs de alarmas/eventos del G-801. Gas alineado Producción – TGI – GNC Tisquirama.",
};

export function clonePruebaDoc(doc: PruebaDoc): PruebaDoc {
  return structuredClone(doc);
}

export function loadPruebaDoc(): PruebaDoc {
  try {
    const raw = localStorage.getItem(PRUEBA_G801_STORAGE_KEY);
    if (!raw) return clonePruebaDoc(PRUEBA_G801_DEFAULT);
    const parsed = JSON.parse(raw) as PruebaDoc;
    if (!parsed?.title || !Array.isArray(parsed.facts) || !Array.isArray(parsed.conclusions)) {
      return clonePruebaDoc(PRUEBA_G801_DEFAULT);
    }
    return parsed;
  } catch {
    return clonePruebaDoc(PRUEBA_G801_DEFAULT);
  }
}

export function savePruebaDoc(doc: PruebaDoc) {
  localStorage.setItem(PRUEBA_G801_STORAGE_KEY, JSON.stringify(doc));
}

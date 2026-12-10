/**
 * Presentación preliminar PUTN · diciembre 2026
 * Formato visual GTE (mismo chrome que noviembre) · datos decemberDailyGte.json
 *
 *   node scripts/build-indicadores-diciembre-2026.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const PACK = path.join(ROOT, "src/domain/reliability/history/data/decemberDailyGte.json");
const NOV_HTML = path.join(ROOT, "data/Costayaco/informes/2026-11/indicadores-noviembre-2026-GTE.html");
const OUT_DIR = path.join(ROOT, "data/Costayaco/informes/2026-12");
const OUT_HTML = path.join(OUT_DIR, "indicadores-diciembre-2026-GTE.html");
const OUT_PDF = path.join(OUT_DIR, "indicadores-diciembre-2026-GTE.pdf");
const OUT_INDEX = path.join(OUT_DIR, "presentacion-indicadores.html");
const OUT_README = path.join(OUT_DIR, "README.md");
const ARCHIVO = path.join(OUT_DIR, "_archivo");
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const META_CYC = 0.98;
const META_VONU = 0.9;

const ORDER_CYC = [
  "CPW-01", "CPW-02", "CPW-03", "CPW-07",
  "CPW-04", "CPW-05", "CPW-06",
  "CPW-10", "CPW-11", "CPW-12",
];

function n(v, d = 0) {
  if (v == null || Number.isNaN(Number(v))) return "—";
  return Number(v).toLocaleString("es-CO", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

function pct(v, d = 2) {
  if (v == null) return "—";
  return `${n(v * 100, d)} %`;
}

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function dayLabel(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return String(Number(iso.slice(8, 10)));
}

function fmtDayLong(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return `${iso.slice(8, 10)}-dic-${iso.slice(0, 4)}`;
}

function shortObs(texto, max = 140) {
  const one = String(texto || "").replace(/\s+/g, " ").trim();
  if (one.length <= max) return one;
  return `${one.slice(0, max - 1)}…`;
}

function fabricante(unidad) {
  const u = String(unidad || "").toUpperCase();
  if (u.includes("JIN")) return "Jinan";
  if (u.includes("J320") || u.includes("J420")) return "Jenbacher";
  return "—";
}

function modelClass(unidad) {
  const u = String(unidad || "").toUpperCase();
  if (u.includes("J320")) return "j320";
  if (u.includes("J420")) return "j420";
  if (u.includes("JIN")) return "jin";
  return "";
}

function toneDisp(v, meta) {
  if (v == null) return "";
  return v >= meta ? "ok" : "warn";
}

function extractSlideBg(novHtml) {
  const m = novHtml.match(/--slide-bg:url\("(data:image\/png;base64,[^"]+)"\)/);
  return m?.[1] ?? "";
}

function extractNovCss(novHtml, slideBg) {
  const m = novHtml.match(/<style>([\s\S]*?)<\/style>/);
  if (!m) throw new Error("No se encontró <style> en el HTML de noviembre");
  return m[1].replace(
    /--slide-bg:url\("data:image\/png;base64,[^"]+"\)/,
    `--slide-bg:url("${slideBg}")`,
  );
}

const pack = JSON.parse(fs.readFileSync(PACK, "utf8"));
const novHtml = fs.readFileSync(NOV_HTML, "utf8");
const slideBg = extractSlideBg(novHtml);
if (!slideBg) throw new Error("No se pudo extraer el fondo de lámina de noviembre");
const novCss = extractNovCss(novHtml, slideBg);

const cyc = pack.fields.costayaco;
const vonu = pack.fields.vonu;
const corte = pack.corte;
const days = cyc.days;
const gapPp = META_CYC - (cyc.disp ?? 0);
const gapLabel = gapPp >= 0 ? `falta ${n(gapPp * 100, 2)} pp` : `+${n((-gapPp) * 100, 2)} pp`;
const usoCyc = cyc.hTot ? cyc.hOp / cyc.hTot : null;
const usoVonu = vonu.hTot ? vonu.hOp / vonu.hTot : null;
const parkMwh = (cyc.mwh ?? 0) + (vonu.mwh ?? 0);
const parkUnits = (cyc.unitsDetail?.length ?? 0) + (vonu.unitsDetail?.length ?? 0);

const sortUnits = (list, order) =>
  [...(list ?? [])].sort((a, b) => {
    const ia = order.indexOf(a.tag);
    const ib = order.indexOf(b.tag);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return String(a.tag).localeCompare(String(b.tag));
  });

const cycUnits = sortUnits(cyc.unitsDetail, ORDER_CYC);
const vonuUnits = sortUnits(vonu.unitsDetail, ["JIN-01", "JIN-02"]);
const daily = [...(cyc.daily ?? [])].sort((a, b) => a.fecha.localeCompare(b.fecha));

const metaByTag = {};
for (const r of pack.records ?? []) {
  if (!metaByTag[r.tag]) {
    metaByTag[r.tag] = {
      unidad: r.unidad,
      capInstKw: r.capInstKw,
      capEntKw: r.capEntKw,
      campo: r.campo,
    };
  }
}

function unitMeta(u) {
  const m = metaByTag[u.tag] ?? {};
  return {
    unidad: u.unidad || m.unidad || "—",
    capInstKw: u.capInstKw ?? m.capInstKw ?? null,
    capEntKw: u.capEntKw ?? m.capEntKw ?? null,
  };
}

const cfgRows = [...cycUnits, ...vonuUnits]
  .map((u) => {
    const m = unitMeta(u);
    const cls = u.tag.startsWith("JIN") && (metaByTag[u.tag]?.campo === "vonu" || !u.tag.startsWith("CPW"))
      ? "von"
      : modelClass(m.unidad);
    const fab = fabricante(m.unidad);
    return `<tr class="${cls}"><td>${esc(u.tag)}</td><td>${esc(m.unidad)}</td><td>${esc(fab)}</td><td class="num">${n(m.capInstKw, 0)}</td><td class="num">${n(m.capEntKw, 0)}</td><td class="num">${n((u.kwh ?? 0) / 1000, 0)}</td></tr>`;
  })
  .join("");

function groupAvgCap(tags) {
  const caps = tags
    .map((t) => cycUnits.find((u) => u.tag === t) || vonuUnits.find((u) => u.tag === t))
    .filter(Boolean)
    .map((u) => unitMeta(u).capEntKw)
    .filter((v) => v != null);
  if (!caps.length) return null;
  return caps.reduce((a, b) => a + b, 0) / caps.length;
}

function groupAvgKw(tags, units) {
  const rows = tags.map((t) => units.find((u) => u.tag === t)).filter(Boolean);
  if (!rows.length) return null;
  const op = rows.reduce((a, u) => a + (u.hOp ?? 0), 0);
  const kwh = rows.reduce((a, u) => a + (u.kwh ?? 0), 0);
  return op > 0 ? kwh / op : null;
}

const j320 = ["CPW-01", "CPW-02", "CPW-03", "CPW-07"];
const j420 = ["CPW-04", "CPW-05", "CPW-06"];
const jin = ["CPW-10", "CPW-11", "CPW-12"];
const vonTags = vonuUnits.map((u) => u.tag);

const perfRows = [
  ...cycUnits.map((u) => ({ ...u, campo: "Costayaco", meta: META_CYC })),
  ...vonuUnits.map((u) => ({ ...u, campo: "Vonú", meta: META_VONU })),
]
  .map((u) => {
    const mtbf = (u.fallas ?? 0) > 0 ? n((u.hOp ?? 0) / u.fallas, 2) : "Sin fallas";
    const mttr = (u.fallas ?? 0) > 0 && (u.hMtoC ?? 0) > 0 ? n(u.hMtoC / u.fallas, 2) : "0";
    return `<tr><td>${esc(u.tag)}</td><td>${esc(u.campo)}</td><td class="num">${n(u.kwh, 0)}</td><td class="num">${n(u.hSb, 1)}</td><td class="num">${pct(u.disp)}</td><td class="num">${pct(u.conf)}</td><td class="num">${n(u.fallas, 0)}</td><td class="num">${mtbf}</td><td class="num">${mttr}</td></tr>`;
  })
  .join("") +
  `<tr><td>Sistema N</td><td>Costayaco</td><td class="num">${n(cyc.kwh, 0)}</td><td class="num">${n(cyc.hSb, 1)}</td><td class="num">${pct(cyc.disp)}</td><td class="num">${pct(cyc.conf)}</td><td class="num">${n(cyc.fallas, 0)}</td><td class="num">${(cyc.fallas ?? 0) > 0 ? n(cyc.hOp / cyc.fallas, 2) : "Sin fallas"}</td><td class="num">${n(cyc.hMtoC, 2)}</td></tr>` +
  `<tr><td>Sistema N</td><td>Vonú</td><td class="num">${n(vonu.kwh, 0)}</td><td class="num">${n(vonu.hSb, 1)}</td><td class="num">${pct(vonu.disp)}</td><td class="num">${pct(vonu.conf)}</td><td class="num">${n(vonu.fallas, 0)}</td><td class="num">${(vonu.fallas ?? 0) > 0 ? n(vonu.hOp / vonu.fallas, 2) : "Sin fallas"}</td><td class="num">${n(vonu.hMtoC, 2)}</td></tr>`;

const belowMeta = cycUnits.filter((u) => (u.disp ?? 0) < META_CYC);
const belowLabel = belowMeta.length
  ? belowMeta.map((u) => `${u.tag} ${pct(u.disp)}`).join(" · ")
  : "ninguna unidad bajo meta de disponibilidad";

const dailyRows = daily
  .map((d) => {
    const warn = (d.disp ?? 0) < META_CYC ? ' class="warn"' : "";
    return `<tr${warn}><td>${dayLabel(d.fecha)}</td><td class="num">${n(d.kwh / 1000, 1)}</td><td class="num">${pct(d.disp)}</td><td class="num">${n(d.hOp, 0)}</td><td class="num">${n(d.hSb, 0)}</td><td class="num">${n(d.fallas, 0)}</td><td class="num">${n(d.obs, 0)}</td></tr>`;
  })
  .join("");

const mtoObs = (cyc.observaciones ?? []).filter((o) =>
  /mantenimiento|preventivo|\bM3\b|\bMTO\b/i.test(o.texto || ""),
);
const gasObs = (cyc.observaciones ?? []).filter((o) =>
  /presi[oó]n|MRU|gas|MQT|Moqueta|Costayaco|SIM|lluvia|clim[aá]tic/i.test(o.texto || ""),
);

const mtoRows = (mtoObs.length ? mtoObs : cycUnits.filter((u) => (u.hMtoP ?? 0) > 0).map((u) => ({
  fecha: corte,
  tag: u.tag,
  texto: `Mantenimiento preventivo acumulado: ${n(u.hMtoP, 0)} h en el corte.`,
})))
  .slice(0, 10)
  .map((o) => {
    const done = /termina|finaliza|disponible|ingresa en linea/i.test(o.texto || "");
    return `<tr class="${done ? "ok" : ""}"><td>${esc(o.fecha?.slice(8, 10) ?? "—")}</td><td>${esc(o.tag)}</td><td>${esc(shortObs(o.texto, 160))}</td><td><span class="pill ${done ? "ok" : "warn"}">${done ? "Cerrado" : "Evento"}</span></td></tr>`;
  })
  .join("");

const eventRows = gasObs
  .slice(0, 12)
  .map((o) => {
    const ext = /CCM|solicitud|MRU|presión|gas/i.test(o.texto || "");
    return `<tr><td>${esc(o.fecha?.slice(8, 10) ?? "—")}</td><td>${esc(o.tag)}</td><td>${esc(shortObs(o.texto, 150))}</td><td><span class="pill ${ext ? "ext" : "ok"}">${ext ? "Operativo" : "Nota"}</span></td></tr>`;
  })
  .join("");

const topEnergy = [...cycUnits].sort((a, b) => (b.kwh ?? 0) - (a.kwh ?? 0)).slice(0, 5);
const energyBars = topEnergy
  .map((u) => {
    const max = topEnergy[0]?.kwh || 1;
    const w = Math.max(8, Math.round(((u.kwh ?? 0) / max) * 100));
    return `<tr><td>${esc(u.tag)}</td><td class="num">${n(u.kwh, 0)}</td><td class="num">${n((u.kwh ?? 0) / 1000, 1)}</td><td><span class="bar" style="width:${w}%"></span></td></tr>`;
  })
  .join("");

const extraCss = `
.pill { display: inline-block; border-radius: 99px; padding: 1px 8px; font-size: 7.2pt; font-weight: 700; }
.pill.warn { background: #fef3c7; color: #92400e; }
.pill.ok { background: #dcfce7; color: #166534; }
.pill.ext { background: #e2e8f0; color: #334155; }
.note-box { background: #fff7ed; border: 1px solid #fed7aa; border-radius: 8px; padding: 6px 9px; font-size: 8pt; color: #9a3412; line-height: 1.35; }
.ok-box { background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 6px 9px; font-size: 8pt; color: #065f46; line-height: 1.35; }
.list-Tight { margin: 0; padding-left: 1.05rem; font-size: 8.1pt; line-height: 1.4; color: #334155; }
.list-Tight li { margin-bottom: 3px; }
.badge { display: inline-block; background: #eff6ff; color: #1e3a5f; font-size: 7pt; font-weight: 700; padding: 1px 6px; border-radius: 4px; margin-right: 4px; }
.bar { display: inline-block; height: 8px; border-radius: 99px; background: #409eff; vertical-align: middle; }
table.evt td { font-size: 7.6pt; padding: 3px 6px; vertical-align: middle; line-height: 1.3; }
table.evt th { font-size: 7.2pt; padding: 4px 6px; }
table.evt tr.ok td { background: #f0fdf4; }
.scroll { overflow: auto; min-height: 0; flex: 1; }
`.trim();

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Indicadores COPOWER PUTN · Diciembre 2026 GTE</title>
<style>
${novCss}
${extraCss}
</style>
</head>
<body>
<article class="slide">
  <div class="cover"><div class="hero">
    <p class="kicker">GRAN TIERRA ENERGY · PRELIMINAR 01–${dayLabel(corte)} DE DICIEMBRE</p>
    <h1>INDICADORES DE CONFIABILIDAD</h1>
    <p class="month">DICIEMBRE 2026</p><hr>
    <h2>PARQUE DE GENERACIÓN COSTAYACO – VONÚ</h2>
  </div></div><span class="pn">1</span>
</article>

<article class="slide"><div class="pad">
  <h2 class="title">Resumen ejecutivo</h2>
  <p class="regla">Preliminar 01–${dayLabel(corte)} dic · reporte diario GTE (${days}/31 días). Metas: Costayaco A%/R% ≥ 98 % · Vonú A% ≥ 90 %. Sin cierre contractual.</p>
  <div class="sites">
    <article class="p">
      <h3>Todo el parque</h3>
      <p class="sub">Costayaco · Vonú · corte ${esc(fmtDayLong(corte))}</p>
      <dl>
        <dt>Generación</dt><dd>${n(parkMwh, 1)} MWh</dd>
        <dt>Disponibilidad A%</dt><dd class="${toneDisp(cyc.disp, META_CYC)}">${pct(cyc.disp)} · ${pct(vonu.disp)}</dd>
        <dt>Confiabilidad R%</dt><dd class="ok">${pct(cyc.conf)} · ${pct(vonu.conf)}</dd>
        <dt>Uso</dt><dd>${pct(usoCyc, 1)}</dd>
        <dt>Correctivo</dt><dd class="${(cyc.hMtoC ?? 0) > 0 ? "warn" : "ok"}">${n(cyc.hMtoC, 0)} h · ${n(cyc.fallas, 0)} FO</dd>
        <dt>Externas</dt><dd class="${(cyc.hExt ?? 0) > 0 ? "warn" : "ok"}">${n(cyc.hExt, 1)} h-máq</dd>
      </dl>
    </article>
    <article class="c">
      <h3>Costayaco</h3>
      <p class="sub">${n(cyc.unitsDetail?.length ?? 0, 0)} unidades · meta ≥ 98 %</p>
      <dl>
        <dt>Generación</dt><dd>${n(cyc.mwh, 1)} MWh</dd>
        <dt>Disponibilidad A%</dt><dd class="${toneDisp(cyc.disp, META_CYC)}">${pct(cyc.disp)}</dd>
        <dt>Confiabilidad R%</dt><dd class="ok">${pct(cyc.conf)}</dd>
        <dt>Uso</dt><dd>${pct(usoCyc, 1)}</dd>
        <dt>Stand-by</dt><dd>${n(cyc.hSb, 0)} h</dd>
        <dt>MTO prev.</dt><dd>${n(cyc.hMtoP, 0)} h</dd>
      </dl>
    </article>
    <article class="v">
      <h3>Vonú</h3>
      <p class="sub">${n(vonu.unitsDetail?.length ?? 0, 0)} unidades · meta ≥ 90 %</p>
      <dl>
        <dt>Generación</dt><dd>${n(vonu.mwh, 1)} MWh</dd>
        <dt>Disponibilidad A%</dt><dd class="${toneDisp(vonu.disp, META_VONU)}">${pct(vonu.disp)}</dd>
        <dt>Confiabilidad R%</dt><dd class="ok">${pct(vonu.conf)}</dd>
        <dt>Uso</dt><dd>${pct(usoVonu, 1)}</dd>
        <dt>Stand-by</dt><dd>${n(vonu.hSb, 0)} h</dd>
        <dt>MTO prev.</dt><dd>${n(vonu.hMtoP, 0)} h</dd>
      </dl>
    </article>
  </div>
  <div class="note-box" style="margin-top:7px">Costayaco A% ${pct(cyc.disp)} (${esc(gapLabel)} vs meta 98 %). Lectura operativa del corte; no sustituye el cierre GTE ni la concertación del mes.</div>
</div><span class="pn">2</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Configuración de equipos</h2>
  <table class="mto cfg"><thead><tr><th>Equipo</th><th>Modelo</th><th>Fabricante</th><th class="num">Instalada kW</th><th class="num">Capacidad media<br>del mes kW</th><th class="num">Energía<br>MWh</th></tr></thead><tbody>
    ${cfgRows}
  </tbody></table>
  <div class="flota">
    <article class="j320">
      <header><h3>Jenbacher J320</h3><p>Capacidad media ${n(groupAvgCap(j320), 0)} kW</p><p>Potencia media ${n(groupAvgKw(j320, cycUnits), 0)} kW</p></header>
      <div class="cuerpo"><img src="img/equipo-j320.png" alt="Grupo electrógeno Jenbacher J320"><ul><li class="lab">Equipos</li>${j320.map((t) => `<li>${t}</li>`).join("")}</ul></div>
    </article>
    <article class="j420">
      <header><h3>Jenbacher J420</h3><p>Capacidad media ${n(groupAvgCap(j420), 0)} kW</p><p>Potencia media ${n(groupAvgKw(j420, cycUnits), 0)} kW</p></header>
      <div class="cuerpo"><img src="img/equipo-j420.png" alt="Grupo electrógeno Jenbacher J420"><ul><li class="lab">Equipos</li>${j420.map((t) => `<li>${t}</li>`).join("")}</ul></div>
    </article>
    <article class="jin">
      <header><h3>Jinan</h3><p>Capacidad media ${n(groupAvgCap([...jin, ...vonTags]), 0)} kW</p><p>Potencia media ${n(groupAvgKw([...jin, ...vonTags], [...cycUnits, ...vonuUnits]), 0)} kW</p></header>
      <div class="cuerpo"><img src="img/equipo-jinan.png" alt="Grupo electrógeno Jinan"><ul><li class="lab">Equipos</li>${[...jin, ...vonTags].map((t) => `<li>${t}</li>`).join("")}</ul></div>
    </article>
  </div>
</div><span class="pn">3</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Desempeño por máquina</h2>
  <div class="scroll">
    <table><thead><tr><th>Unidad</th><th>Campo</th><th class="num">Energía kWh</th><th class="num">Stand-by h</th><th class="num">Disp.</th><th class="num">Conf.</th><th class="num">Fallas</th><th class="num">MTBF h</th><th class="num">MTTR h</th></tr></thead>
    <tbody>${perfRows}</tbody></table>
  </div>
  <h4 style="margin:2px 0 0;color:#1E3A5F;font-size:9pt">Compromiso contractual · preliminar 01–${dayLabel(corte)} dic</h4>
  <div class="method">
    <article class="d"><h4>Costayaco · A%/R% ≥ 98 %</h4><p class="regla">Sistema N: A% ${pct(cyc.disp)} · R% ${pct(cyc.conf)}. Unidades bajo meta de disponibilidad: ${esc(belowLabel)}.</p></article>
    <article class="r"><h4>Vonú · A% ≥ 90 %</h4><p class="regla">Sistema N: A% ${pct(vonu.disp)} · R% ${pct(vonu.conf)}. ${n(vonu.fallas, 0)} FO · correctivo ${n(vonu.hMtoC, 0)} h.</p></article>
  </div>
</div><span class="pn">4</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Confiabilidad</h2>
  <p class="regla">R% = (Tplan − PF contratista) / Tplan. Preliminar 01–${dayLabel(corte)} dic · sábana GTE (${days} días).</p>
  <div class="kpis k4">
    <article class="ok"><span>Costayaco R%</span><strong>${pct(cyc.conf)}</strong><small>sistema N · meta ≥ 98 %</small></article>
    <article class="ok"><span>Vonú R%</span><strong>${pct(vonu.conf)}</strong><small>sistema N · meta ≥ 90 %</small></article>
    <article class="blue"><span>FO Costayaco</span><strong>${n(cyc.fallas, 0)}</strong><small>correctivo ${n(cyc.hMtoC, 0)} h</small></article>
    <article class="violet"><span>FO Vonú</span><strong>${n(vonu.fallas, 0)}</strong><small>correctivo ${n(vonu.hMtoC, 0)} h</small></article>
  </div>
  <div class="ok-box">Sin FO-GE-033 cargados en diciembre sobre el corte. Confiabilidad en 100 % en ambos campos.</div>
  <div class="method" style="margin-top:8px">
    <article class="d"><h4>Lectura</h4><p class="regla">El R% preliminar no incluye aún concertación ni reclasificación contractual de externas. Las paradas por gas/CCM aparecen en observaciones operativas.</p></article>
    <article class="a"><h4>Pendiente de cierre</h4><p class="regla">Validar FO-GE-033, externas y MTO del mes completo (31 días) antes del informe de cierre GTE.</p></article>
  </div>
</div><span class="pn">5</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Disponibilidad</h2>
  <div class="kpis k3">
    <article class="${toneDisp(cyc.disp, META_CYC)}"><span>Costayaco A%</span><strong>${pct(cyc.disp)}</strong><small>sistema N · meta ≥ 98 % · ${esc(gapLabel)}</small></article>
    <article class="${toneDisp(vonu.disp, META_VONU)}"><span>Vonú A%</span><strong>${pct(vonu.disp)}</strong><small>sistema N · meta ≥ 90 %</small></article>
    <article class="blue"><span>Uso Costayaco</span><strong>${pct(usoCyc, 1)}</strong><small>OP ${n(cyc.hOp, 0)} h / ${n(cyc.hTot, 0)} h</small></article>
  </div>
  <div class="kpis k4" style="margin-top:8px">
    <article class=""><span>Stand-by CYC</span><strong>${n(cyc.hSb, 0)} h</strong><small>${pct(cyc.hTot ? cyc.hSb / cyc.hTot : null, 1)} del tiempo flota</small></article>
    <article class=""><span>MTO prev. CYC</span><strong>${n(cyc.hMtoP, 0)} h</strong><small>correctivo ${n(cyc.hMtoC, 0)} h</small></article>
    <article class=""><span>Externas CYC</span><strong>${n(cyc.hExt, 0)} h</strong><small>en sábana del corte</small></article>
    <article class=""><span>Obs. diarias</span><strong>${n(cyc.obsCount, 0)}</strong><small>registros con texto</small></article>
  </div>
  <div class="note-box" style="margin-top:8px">La brecha vs 98 % en Costayaco está asociada principalmente a stand-by / disposición de gas y MTO preventivo, no a fallas contratista (FO = 0).</div>
</div><span class="pn">6</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Detalle de la generación</h2>
  <div class="kpis k4">
    <article class=""><span>Parque</span><strong>${n(parkMwh, 1)} MWh</strong><small>gas · preliminar 01–${dayLabel(corte)} · ${parkUnits} unidades</small></article>
    <article class="blue"><span>Costayaco</span><strong>${n(cyc.mwh, 1)} MWh</strong><small>${n(cyc.unitsDetail?.length ?? 0, 0)} máquinas</small></article>
    <article class="ok"><span>Vonú</span><strong>${n(vonu.mwh, 1)} MWh</strong><small>${n(vonu.unitsDetail?.length ?? 0, 0)} máquinas</small></article>
    <article class="violet"><span>Consumo prim. CYC</span><strong>${n((cyc.consumoPrimario ?? 0) / 1000, 0)}</strong><small>×10³ · sábana GTE</small></article>
  </div>
  <div class="row-head" style="margin-top:4px"><h3>Top energía Costayaco</h3><code>kWh del corte</code></div>
  <table class="mto"><thead><tr><th>Equipo</th><th class="num">kWh</th><th class="num">MWh</th><th>Perfil</th></tr></thead><tbody>${energyBars}</tbody></table>
</div><span class="pn">7</span></article>

<article class="slide"><div class="pad">
  <div class="row-head"><h2 class="title">Evolución diaria · Costayaco</h2><code>01–${dayLabel(corte)} dic</code></div>
  <p class="regla">Filas en ámbar: día bajo meta 98 %. Fuente: reporte diario GTE.</p>
  <div class="scroll">
    <table class="mto"><thead><tr><th>Día</th><th class="num">MWh</th><th class="num">Disp.</th><th class="num">OP h</th><th class="num">SB h</th><th class="num">FO</th><th class="num">Obs.</th></tr></thead>
    <tbody>${dailyRows}</tbody></table>
  </div>
</div><span class="pn">8</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Eventos operativos del corte</h2>
  <p class="regla">Sin fallas FO en sábana. Se listan observaciones de gas / CCM / disposición que afectan la disponibilidad.</p>
  <div class="scroll">
    <table class="evt mto"><thead><tr><th>Día</th><th>Equipo</th><th>Observación</th><th>Tipo</th></tr></thead>
    <tbody>${eventRows || `<tr><td colspan="4">Sin observaciones destacadas en el corte.</td></tr>`}</tbody></table>
  </div>
</div><span class="pn">9</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Mantenimiento del corte</h2>
  <div class="kpis k3">
    <article class="blue"><span>MTO preventivo CYC</span><strong>${n(cyc.hMtoP, 0)} h</strong><small>correctivo ${n(cyc.hMtoC, 0)} h</small></article>
    <article class="ok"><span>MTO preventivo Vonú</span><strong>${n(vonu.hMtoP, 0)} h</strong><small>correctivo ${n(vonu.hMtoC, 0)} h</small></article>
    <article class="violet"><span>Eventos MTO en bitácora</span><strong>${n(mtoObs.length, 0)}</strong><small>menciones en observaciones</small></article>
  </div>
  <div class="scroll" style="margin-top:6px">
    <table class="evt mto"><thead><tr><th>Día</th><th>Equipo</th><th>Detalle</th><th>Estado</th></tr></thead>
    <tbody>${mtoRows || `<tr><td colspan="4">Sin menciones de mantenimiento en observaciones del corte.</td></tr>`}</tbody></table>
  </div>
</div><span class="pn">10</span></article>

<article class="slide"><div class="pad">
  <h2 class="title">Notas, fuente y pendientes</h2>
  <ul class="list-Tight">
    <li><span class="badge">Estado</span> Preliminar operativo · sin cierre contractual ni concertación de diciembre.</li>
    <li><span class="badge">Corte</span> Datos al ${esc(fmtDayLong(corte))} · ${days}/31 jornadas · ${n(pack.records?.length ?? 0, 0)} filas GTE.</li>
    <li><span class="badge">Fuente</span> ${esc(pack.sourceFile)}</li>
    <li><span class="badge">Pack</span> decemberDailyGte.json · generado ${esc(pack.generatedAt)}</li>
    <li><span class="badge">Hallazgo</span> Costayaco A% ${pct(cyc.disp)} (${esc(gapLabel)}); R% ${pct(cyc.conf)}; FO ${n(cyc.fallas, 0)}.</li>
    <li><span class="badge">Pendiente</span> Pad 4 diciembre, FO-GE-033, HSE, pruebas de máxima carga y cierre 31 días.</li>
    <li><span class="badge">Meta</span> Costayaco ≥ 98 % · Vonú ≥ 90 %.</li>
  </ul>
  <div class="ok-box" style="margin-top:10px">Formato alineado al deck GTE de noviembre. Regenerar con <code>npm run build:dic-indicadores</code> cuando entre un nuevo corte diario.</div>
</div><span class="pn">11</span></article>
</body>
</html>
`;

const indexHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Indicadores COPOWER PUTN · Diciembre 2026 · índice</title>
<style>
body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#fff;color:#1e293b}
.wrap{max-width:720px;margin:3rem auto;padding:0 1.2rem 3rem}
.brand{font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:#0a6b73;font-weight:700}
h1{font-size:1.7rem;margin:.4rem 0 .3rem;color:#172D49}
.lede{color:#64748b;line-height:1.45}
.card{background:#fff;border:1px solid #e6ebf1;border-radius:12px;padding:1.5rem 1.6rem}
a{color:#1E3A5F;font-weight:600;text-decoration:none}
a:hover{text-decoration:underline}
.list{margin:0;padding-left:1.1rem;line-height:1.55}
</style>
</head>
<body>
<div class="wrap">
  <div class="brand">Costayaco / PUTN</div>
  <h1>Indicadores COPOWER PUTN · Diciembre 2026</h1>
  <p class="lede">Preliminar · datos al ${esc(fmtDayLong(corte))} · ${days}/31 días · formato GTE.</p>
  <div class="card">
    <h3 style="margin-top:0">Enlaces</h3>
    <ul class="list">
      <li><a href="./indicadores-diciembre-2026-GTE.html">HTML GTE preliminar</a></li>
      <li><a href="./indicadores-diciembre-2026-GTE.pdf">PDF GTE preliminar</a></li>
    </ul>
  </div>
</div>
</body>
</html>
`;

const readme = `# Indicadores Costayaco · Diciembre 2026 (preliminar)

- HTML: \`indicadores-diciembre-2026-GTE.html\` (11 láminas, formato noviembre).
- PDF: \`indicadores-diciembre-2026-GTE.pdf\`.
- Corte: ${fmtDayLong(corte)} · ETL \`decemberDailyGte.json\`.
- Regenerar: \`npm run build:dic-indicadores\`.
- Fuente Excel: \`${pack.sourceFile}\`.
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(ARCHIVO, { recursive: true });

const oldDeck = path.join(OUT_DIR, "indicadores-diciembre-2026-deck.html");
if (fs.existsSync(oldDeck)) {
  fs.renameSync(oldDeck, path.join(ARCHIVO, "indicadores-diciembre-2026-deck.html"));
}

fs.writeFileSync(OUT_HTML, html);
fs.writeFileSync(OUT_INDEX, indexHtml);
fs.writeFileSync(OUT_README, readme);
console.log(`OK HTML → ${path.relative(ROOT, OUT_HTML)} (${html.length} chars)`);

if (fs.existsSync(CHROME)) {
  const fileUrl = `file://${OUT_HTML}`;
  const result = spawnSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${OUT_PDF}`,
      "--print-to-pdf-no-header",
      fileUrl,
    ],
    { encoding: "utf8" },
  );
  if (result.status === 0 && fs.existsSync(OUT_PDF)) {
    console.log(`OK PDF  → ${path.relative(ROOT, OUT_PDF)} (${fs.statSync(OUT_PDF).size} bytes)`);
  } else {
    console.warn("PDF no generado:", result.stderr || result.stdout || `status ${result.status}`);
  }
} else {
  console.warn(`Chrome no encontrado en ${CHROME}; PDF omitido.`);
}

console.log(`corte ${corte} · CYC ${pct(cyc.disp)} · ${n(cyc.mwh, 1)} MWh · Vonú ${pct(vonu.disp)} · láminas 11`);

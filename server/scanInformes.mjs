/**
 * Escanea data/{Campo}/informes/{AAAA-MM}/ y elige el mejor HTML/PDF por mes.
 */
import fs from "node:fs";
import path from "node:path";

function listFiles(dir) {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

function fileSize(filePath) {
  try {
    return fs.statSync(filePath).size;
  } catch {
    return 0;
  }
}

function isHtml(name) {
  return /\.html?$/i.test(name);
}

function isPdf(name) {
  return /\.pdf$/i.test(name);
}

function isIndexStub(name) {
  return /^presentacion-indicadores\.html?$/i.test(name);
}

/**
 * Prioridad HTML: *GTE* > indicadores* (no stub) más grande > cualquier html (no stub) más grande.
 */
export function pickBestHtml(dir) {
  const names = listFiles(dir).filter((n) => isHtml(n) && !isIndexStub(n));
  if (!names.length) return null;

  const scored = names.map((name) => {
    const full = path.join(dir, name);
    const size = fileSize(full);
    // Preferir *-GTE.html de cierre; el resumen COPOWER-desde-GTE queda por debajo.
    const copowerResumen = /COPOWER-desde-GTE/i.test(name) ? -1 : 0;
    const gte = /gte/i.test(name) ? 2 : 0;
    const indicadores = /indicadores/i.test(name) ? 1 : 0;
    return {
      name,
      size,
      rank: copowerResumen * 1e13 + gte * 1e12 + indicadores * 1e11 + size,
    };
  });
  scored.sort((a, b) => b.rank - a.rank);
  return scored[0]?.name ?? null;
}

/**
 * Prioridad PDF: *GTE* / indicadores* más grande; si no, cualquier pdf más grande.
 */
export function pickBestPdf(dir) {
  const names = listFiles(dir).filter(isPdf);
  if (!names.length) return null;

  const scored = names.map((name) => {
    const full = path.join(dir, name);
    const size = fileSize(full);
    const gte = /gte/i.test(name) ? 2 : 0;
    const indicadores = /indicadores/i.test(name) ? 1 : 0;
    return { name, size, rank: gte * 1e12 + indicadores * 1e11 + size };
  });
  scored.sort((a, b) => b.rank - a.rank);
  return scored[0]?.name ?? null;
}

/**
 * @param {Record<string, string>} roots field → absolute informes root
 * @returns {{ fields: Record<string, Record<string, { html: string, pdf: string|null, htmlHref: string, pdfHref: string|null }>> }}
 */
export function buildInformesManifest(roots) {
  const fields = {};
  for (const [field, root] of Object.entries(roots)) {
    const months = {};
    for (const entry of listFiles(root)) {
      if (!/^\d{4}-\d{2}$/.test(entry)) continue;
      const dir = path.join(root, entry);
      try {
        if (!fs.statSync(dir).isDirectory()) continue;
      } catch {
        continue;
      }
      const html = pickBestHtml(dir);
      if (!html) continue;
      const pdf = pickBestPdf(dir);
      months[entry] = {
        html,
        pdf,
        htmlHref: `/presentaciones/${field}/${entry}/${encodeURIComponent(html)}`,
        pdfHref: pdf
          ? `/presentaciones/${field}/${entry}/${encodeURIComponent(pdf)}`
          : null,
      };
    }
    fields[field] = months;
  }
  return { fields, generatedAt: new Date().toISOString() };
}

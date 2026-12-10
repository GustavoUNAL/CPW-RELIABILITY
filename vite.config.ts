import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Directorio del config (no depende del cwd del proceso). */
const CONFIG_DIR = path.dirname(fileURLToPath(import.meta.url));

/** Evidencias DEIF Pad4 (WhatsApp O&M) fuera de OneDrive para evitar bloqueos de copia. */
const PAD4_DEIF_ASSETS = path.resolve(
  "/Users/gustavoarteaga0608gmail.com/.cursor/projects/Users-gustavoarteaga0608gmail-com-Library-CloudStorage-OneDrive-copower-com-co-PROJECTS-01-CONFIABILIDAD/assets",
);

const PAD4_DEIF_FILES: Record<string, string> = {
  "G-806-capability-curve.jpg":
    "WhatsApp_Image_2026-11-27_at_16.19.33-94f89999-2c78-45da-b49a-5ba02bb33650.jpg",
  "G-807-capability-curve.jpg":
    "WhatsApp_Image_2026-11-27_at_16.21.38-7684fa36-c1a7-423c-b41f-6562246ff98b.jpg",
  "G-805-capability-curve.jpg":
    "WhatsApp_Image_2026-11-27_at_16.23.17-8c8477c8-a124-4659-868e-7d6c26ebb6bd.jpg",
  "G-803-capability-curve.jpg":
    "WhatsApp_Image_2026-11-27_at_16.25.07-c69fdaa6-8d29-4e4b-a1b2-94db573fd107.jpg",
  "G-801-capability-curve.jpg":
    "WhatsApp_Image_2026-11-27_at_16.27.16-5352f684-a06f-4ce8-9ae2-d61cf8ba6195.jpg",
};

function pad4DeifAssetsPlugin(): Plugin {
  const mount = "/pad4/protecciones-deif-2026-11";
  return {
    name: "pad4-deif-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (!url.startsWith(`${mount}/`)) return next();
        const name = decodeURIComponent(url.slice(mount.length + 1));
        const source = PAD4_DEIF_FILES[name];
        if (!source) return next();
        const file = path.join(PAD4_DEIF_ASSETS, source);
        if (!fs.existsSync(file)) return next();
        res.setHeader("Content-Type", "image/jpeg");
        res.setHeader("Cache-Control", "public, max-age=3600");
        fs.createReadStream(file).pipe(res);
      });
    },
  };
}

const PRESENTATION_ROOTS: Record<string, string> = {
  costayaco: path.resolve(CONFIG_DIR, "data/Costayaco/informes"),
  acordionero: path.resolve(CONFIG_DIR, "data/Acordionero/informes"),
};

const PRESENTATION_MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

type ConnectRes = {
  setHeader: (k: string, v: string) => void;
  writeHead?: (code: number, headers?: Record<string, string>) => void;
  statusCode: number;
  end: (b?: string) => void;
};

/** Elige el HTML/PDF canónico dentro de data/.../informes/{AAAA-MM}/. */
function pickInformeFromDir(dir: string): {
  htmlFile: string | null;
  pdfFile: string | null;
  files: string[];
} {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    return { htmlFile: null, pdfFile: null, files: [] };
  }
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith("."));
  const htmls = files.filter(
    (f) =>
      /\.html?$/i.test(f) &&
      !/^presentacion-indicadores\.html$/i.test(f) &&
      !/no-usar|archivo-|borrador/i.test(f),
  );
  // Preferir cierre *-GTE.html (no el resumen COPOWER-desde); si no, deck; si no, el más grande.
  const gte = htmls.find(
    (f) => /GTE\.html?$/i.test(f) && !/COPOWER-desde-GTE\.html?$/i.test(f),
  );
  const deck = htmls.find((f) => /-deck\.html?$/i.test(f));
  let htmlFile: string | null = gte ?? deck ?? null;
  if (!htmlFile) {
    let bestSize = -1;
    for (const f of htmls) {
      if (!/indicadores/i.test(f)) continue;
      const size = fs.statSync(path.join(dir, f)).size;
      if (size > bestSize) {
        bestSize = size;
        htmlFile = f;
      }
    }
  }
  if (!htmlFile && htmls.length) {
    htmlFile = htmls
      .map((f) => ({ f, size: fs.statSync(path.join(dir, f)).size }))
      .sort((a, b) => b.size - a.size)[0]?.f ?? null;
  }
  const pdfs = files.filter((f) => /\.pdf$/i.test(f));
  const scorePdf = (f: string) => {
    const lower = f.toLowerCase();
    if (/gte/.test(lower)) return 3;
    if (/^indicadores/.test(lower)) return 2;
    if (/indicadores/.test(lower)) return 1;
    return 0;
  };
  let pdfFile: string | null = null;
  let bestScore = -1;
  let bestPdf = -1;
  for (const f of pdfs) {
    const score = scorePdf(f);
    if (score === 0) continue;
    const size = fs.statSync(path.join(dir, f)).size;
    if (score > bestScore || (score === bestScore && size > bestPdf)) {
      bestScore = score;
      bestPdf = size;
      pdfFile = f;
    }
  }
  return { htmlFile, pdfFile, files };
}

function monthlyPresentationsPlugin(): Plugin {
  const mount = "/presentaciones";
  const handler = (req: { url?: string }, res: ConnectRes, next: () => void) => {
    const raw = req.url ?? "";
    const q = raw.includes("?") ? raw.slice(raw.indexOf("?") + 1) : "";
    const wantDownload = /(^|&)download=1(&|$)/.test(q);
    const url = raw.split("?")[0] ?? "";
    if (!url.startsWith(`${mount}/`)) return next();
    const parts = url
      .slice(mount.length + 1)
      .split("/")
      .map((p) => decodeURIComponent(p))
      .filter(Boolean);
    if (parts.length < 2) return next();
    const [field, isoMonth, ...rest] = parts;
    const root = PRESENTATION_ROOTS[field];
    if (!root || !/^\d{4}-\d{2}$/.test(isoMonth)) return next();
    const monthDir = path.join(root, isoMonth);

    // Índice: busca en la carpeta del mes el HTML/PDF a mostrar.
    if (rest.length === 0 || (rest.length === 1 && rest[0] === "index.json")) {
      const picked = pickInformeFromDir(monthDir);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache");
      res.end(JSON.stringify({ field, isoMonth, ...picked }));
      return;
    }

    if (parts.length < 3) return next();
    const file = path.normalize(path.join(root, isoMonth, ...rest));
    if (!file.startsWith(path.join(root, isoMonth))) return next();
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return next();
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file).replace(/"/g, "");
    res.setHeader("Content-Type", PRESENTATION_MIME[ext] ?? "application/octet-stream");
    res.setHeader("Cache-Control", "public, max-age=120");
    if (wantDownload) {
      res.setHeader("Content-Disposition", `attachment; filename="${base}"`);
    }
    // Archivo encontrado: servir y NO llamar next() (evita SPA fallback).
    fs.createReadStream(file).pipe(res as never);
  };

  return {
    name: "monthly-presentations",
    // Middleware registrado en configureServer (sin return) → antes del SPA fallback de Vite.
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  plugins: [react(), pad4DeifAssetsPlugin(), monthlyPresentationsPlugin()],
  server: {
    fs: {
      allow: [".", PAD4_DEIF_ASSETS],
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    // Nginx reenvía el dominio público; sin esto Vite responde 403.
    allowedHosts: [
      "reliability.opsai.space",
      "opsai.space",
      "www.opsai.space",
      "localhost",
      "127.0.0.1",
    ],
  },
  // SPA fallback para /informes y otras rutas cliente
  appType: "spa",
});

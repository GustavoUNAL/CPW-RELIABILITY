import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import {
  monthIso,
  presentationDownloadHref,
  type PresentationField,
} from "./monthlyPresentationsCatalog";

type Props = {
  month: string;
  monthLabel: string;
  field: PresentationField;
};

type IndexPayload = {
  htmlFile: string | null;
  pdfFile?: string | null;
  isoMonth: string;
};

type LoadState =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "error"; message: string }
  | {
      status: "ready";
      href: string;
      title: string;
      pdfHref: string | null;
      pdfFileName: string | null;
    };

/**
 * Busca en data/.../informes/{AAAA-MM}/ el HTML del mes y lo muestra tal cual.
 * Si hay PDF en la misma carpeta, ofrece descarga.
 */
export function ParkInformesHtml({ month, monthLabel, field }: Props) {
  const [state, setState] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    const iso = monthIso(month);
    if (!iso) {
      setState({ status: "empty" });
      return;
    }

    let cancelled = false;
    setState({ status: "loading" });

    const indexUrl = `/presentaciones/${field}/${iso}/index.json`;
    fetch(indexUrl)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as IndexPayload;
      })
      .then((data) => {
        if (cancelled) return;
        if (!data.htmlFile) {
          setState({ status: "empty" });
          return;
        }
        const pdfFile = data.pdfFile ?? null;
        const pdfPath = pdfFile
          ? `/presentaciones/${field}/${iso}/${encodeURIComponent(pdfFile)}`
          : null;
        setState({
          status: "ready",
          href: `/presentaciones/${field}/${iso}/${encodeURIComponent(data.htmlFile)}`,
          title: data.htmlFile,
          pdfHref: pdfPath ? presentationDownloadHref(pdfPath) : null,
          pdfFileName: pdfFile,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          status: "error",
          message: err instanceof Error ? err.message : "No se pudo leer informes",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [month, field]);

  if (state.status === "loading") {
    return <p className="muted">Buscando informe en carpeta del mes…</p>;
  }

  if (state.status === "empty") {
    return (
      <p className="card">
        No hay HTML en <code>informes/{monthIso(month) ?? "—"}</code> para {monthLabel}.
      </p>
    );
  }

  if (state.status === "error") {
    return <p className="card">No se pudo cargar el informe: {state.message}</p>;
  }

  return (
    <div className="park-informe-wrap">
      {state.pdfHref && state.pdfFileName ? (
        <a
          className="park-informe-dl"
          href={state.pdfHref}
          download={state.pdfFileName}
          rel="noreferrer"
          title={`Descargar PDF · ${state.pdfFileName}`}
        >
          <Download size={15} strokeWidth={2.25} aria-hidden />
          Descargar PDF
        </a>
      ) : (
        <span className="park-informe-dl park-informe-dl--off" title="Sin PDF en la carpeta del mes">
          Sin PDF
        </span>
      )}
      <iframe
        key={state.href}
        className="park-informe-frame"
        title={state.title}
        src={state.href}
      />
    </div>
  );
}

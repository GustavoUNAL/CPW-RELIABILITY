import { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { InformeConfiabilidadPdfDeck } from "./InformeConfiabilidadPdfDeck";
import {
  presentationDownloadHref,
  presentationForMonth,
  type PresentationField,
} from "./monthlyPresentationsCatalog";
import { GRAN_TIERRA_MONTHLY_DATA, type GranTierraMonthKey } from "./granTierraMonthly";

type Props = {
  month: string;
  monthLabel: string;
  /** Campo inicial (p. ej. desde el dossier del parque). */
  preferredField?: PresentationField;
  /** Vista embebida en el parque: solo HTML + descarga. */
  lockField?: boolean;
};

export function MonthlyPresentationBoard({
  month,
  monthLabel,
  preferredField = "costayaco",
  lockField = false,
}: Props) {
  const [field, setField] = useState<PresentationField>(preferredField);

  useEffect(() => {
    setField(preferredField);
  }, [preferredField]);

  const pack = useMemo(() => presentationForMonth(month, field), [month, field]);
  const hasGte = Boolean(GRAN_TIERRA_MONTHLY_DATA[month as GranTierraMonthKey]);
  const pdfDownloadHref = pack?.pdfHref ? presentationDownloadHref(pack.pdfHref) : null;
  const parkLabel = field === "acordionero" ? "Pad 4" : "PUTN";

  if (lockField) {
    if (!pack) {
      return (
        <div className="pres-month pres-month--park">
          <p className="card">
            No hay HTML en informes para {monthLabel}. Cambia el mes del selector.
          </p>
        </div>
      );
    }

    /* Solo el HTML de data/.../informes/{mes}/ — sin marco de presentación. */
    return (
      <div className="pres-month pres-month--park pres-month--park-raw">
        {pdfDownloadHref && pack.pdfFileName ? (
          <a
            className="pres-month-park-dl"
            href={pdfDownloadHref}
            download={pack.pdfFileName}
            rel="noreferrer"
            title={`Descargar ${pack.pdfFileName}`}
          >
            <Download size={14} />
            PDF
          </a>
        ) : null}
        <iframe
          key={pack.htmlHref}
          className="pres-month-frame pres-month-frame--park"
          title={`${pack.label} · ${parkLabel}`}
          src={pack.htmlHref}
        />
      </div>
    );
  }

  return (
    <div className="pres-month">
      <header className="pres-month-head">
        <div>
          <h2>
            {monthLabel} 2026 · {parkLabel}
          </h2>
          <p className="muted">
            {pack?.note ??
              (hasGte
                ? "Láminas React del informe de confiabilidad."
                : "Sin deck HTML para este mes.")}
          </p>
        </div>
        <div className="pres-month-tools">
          <div className="pres-month-seg" role="group" aria-label="Campo">
            <button
              type="button"
              className={field === "costayaco" ? "active" : undefined}
              onClick={() => setField("costayaco")}
            >
              PUTN
            </button>
            <button
              type="button"
              className={field === "acordionero" ? "active" : undefined}
              onClick={() => setField("acordionero")}
            >
              Pad 4
            </button>
          </div>
          {pdfDownloadHref && pack?.pdfFileName ? (
            <a
              className="btn primary"
              href={pdfDownloadHref}
              download={pack.pdfFileName}
              rel="noreferrer"
            >
              <Download size={14} />
              Descargar PDF
            </a>
          ) : null}
        </div>
      </header>

      {pack ? (
        <section className="pres-month-frame-wrap">
          <iframe
            key={pack.htmlHref}
            className="pres-month-frame"
            title={`Presentación ${pack.label} · ${parkLabel}`}
            src={pack.htmlHref}
          />
        </section>
      ) : hasGte && field === "costayaco" ? (
        <InformeConfiabilidadPdfDeck month={month} monthLabel={monthLabel} />
      ) : (
        <p className="card">
          {parkLabel} no tiene deck HTML para {monthLabel}. Cambia el mes del selector.
        </p>
      )}
    </div>
  );
}

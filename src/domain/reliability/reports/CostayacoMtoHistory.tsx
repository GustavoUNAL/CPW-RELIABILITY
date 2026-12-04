import { useMemo, useState } from "react";
import { Download, FileText, Table2 } from "lucide-react";
import {
  formatMtoDate,
  mtoForField,
  type MtoField,
  type MtoFile,
  type MtoPackage,
} from "./costayacoMtoCatalog";
import { CostayacoSabanaNov } from "./CostayacoSabanaNov";

type Props = {
  field?: MtoField;
};

function fileIcon(kind: MtoFile["kind"]) {
  if (kind === "xlsx") return Table2;
  return FileText;
}

function PackageFiles({ files }: { files: MtoFile[] }) {
  return (
    <ul className="pruebas-files">
      {files.map((file) => {
        const Icon = fileIcon(file.kind);
        return (
          <li key={file.dataPath}>
            <Icon size={14} aria-hidden />
            <div className="pruebas-files-copy">
              <strong>{file.name}</strong>
              <span>data/{file.dataPath}</span>
            </div>
            {file.href ? (
              <a className="btn ghost" href={file.href} download>
                <Download size={14} />
                Bajar
              </a>
            ) : (
              <span className="pruebas-files-na">Sin copia pública</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const LIVE_IDS = new Set(["nov-week-16-22", "sabana-nov-live"]);

export function CostayacoMtoHistory({ field = "costayaco" }: Props) {
  const packs = useMemo(() => mtoForField(field), [field]);
  const [activeId, setActiveId] = useState(packs[0]?.id ?? "");
  const active: MtoPackage | null =
    packs.find((p) => p.id === activeId) ?? packs[0] ?? null;

  const showSabanaLive =
    active != null && (active.detail === "sabana-nov-live" || LIVE_IDS.has(active.id));

  return (
    <div className="pruebas-history mto-history">
      <header className="pruebas-history-head">
        <div>
          <p className="eyebrow">Historial de mantenimiento · Costayaco · PUTN</p>
          <h2>Planeación y sábanas mensuales</h2>
          <p>
            Inventario de <code>data/Costayaco/Mantenimiento/sabana</code> y planeaciones
            semanales. {packs.length} {packs.length === 1 ? "paquete" : "paquetes"} en archivo.
          </p>
        </div>
        <dl className="pruebas-history-kpis">
          <div>
            <dt>Paquetes</dt>
            <dd>{packs.length}</dd>
          </div>
          <div>
            <dt>Meses</dt>
            <dd>{new Set(packs.map((p) => p.month)).size}</dd>
          </div>
          <div>
            <dt>Archivos</dt>
            <dd>{packs.reduce((n, p) => n + p.files.length, 0)}</dd>
          </div>
        </dl>
      </header>

      <div className="pruebas-history-layout">
        <nav className="pruebas-history-nav" aria-label="Paquetes de mantenimiento">
          {packs.map((pack) => (
            <button
              key={pack.id}
              type="button"
              className={pack.id === active?.id ? "active" : undefined}
              onClick={() => setActiveId(pack.id)}
            >
              <time>{formatMtoDate(pack.date)}</time>
              <strong>{pack.title}</strong>
              <span>
                {pack.tags.join(" · ")} · {pack.month}
              </span>
            </button>
          ))}
        </nav>

        <div className="pruebas-history-body">
          {active ? (
            <>
              <section className="pruebas-history-meta">
                <div>
                  <p className="eyebrow">{active.month}</p>
                  <h3>{active.title}</h3>
                  <p>{active.subtitle}</p>
                </div>
                <ul className="pruebas-history-chips" aria-label="Etiquetas del paquete">
                  {active.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4>Archivos en data / público</h4>
                <PackageFiles files={active.files} />
              </section>

              {showSabanaLive ? (
                <section className="pruebas-history-detail mto-history-live">
                  <h4>Sábana noviembre · vista en app</h4>
                  <CostayacoSabanaNov />
                </section>
              ) : active.detail === "files" ? (
                <section className="pruebas-history-detail">
                  <p className="ev1211-note">Solo archivos de planeación en este paquete.</p>
                </section>
              ) : null}
            </>
          ) : (
            <p className="card">No hay paquetes de mantenimiento indexados para este campo.</p>
          )}
        </div>
      </div>
    </div>
  );
}
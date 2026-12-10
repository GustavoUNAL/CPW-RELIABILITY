import { useMemo, useState } from "react";
import { Download, FileText, Image as ImageIcon, Table2 } from "lucide-react";
import {
  formatPruebaDate,
  pruebasForField,
  type PruebaFile,
  type PruebaPackage,
  type PruebasField,
} from "./pruebasCatalog";
import { CostayacoPruebasDeck } from "./CostayacoPruebasDeck";
import { PruebaCargaG801 } from "./PruebaCargaG801";

type Props = {
  field: PruebasField;
};

function fileIcon(kind: PruebaFile["kind"]) {
  if (kind === "png") return ImageIcon;
  if (kind === "xlsx" || kind === "xls") return Table2;
  return FileText;
}

function PackageFiles({ files }: { files: PruebaFile[] }) {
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

export function PruebasHistory({ field }: Props) {
  const packs = useMemo(() => pruebasForField(field), [field]);
  const [activeId, setActiveId] = useState(packs[0]?.id ?? "");
  const active: PruebaPackage | null =
    packs.find((p) => p.id === activeId) ?? packs[0] ?? null;

  const place = field === "pad4" ? "Acordionero · Pad 4" : "Costayaco · PUTN";

  return (
    <div className="pruebas-history">
      <header className="pruebas-history-head">
        <div>
          <p className="eyebrow">Historial de pruebas · {place}</p>
          <h2>Máxima carga y pruebas con carga</h2>
          <p>
            Inventario de la carpeta <code>data/…/pruebas</code>
            {field === "pad4" ? " e informes asociados" : ""}. {packs.length}{" "}
            {packs.length === 1 ? "paquete" : "paquetes"} en archivo.
          </p>
        </div>
        <dl className="pruebas-history-kpis">
          <div>
            <dt>Paquetes</dt>
            <dd>{packs.length}</dd>
          </div>
          <div>
            <dt>Equipos</dt>
            <dd>{new Set(packs.flatMap((p) => p.units)).size}</dd>
          </div>
          <div>
            <dt>Archivos</dt>
            <dd>{packs.reduce((n, p) => n + p.files.length, 0)}</dd>
          </div>
        </dl>
      </header>

      <div className="pruebas-history-layout">
        <nav className="pruebas-history-nav" aria-label="Paquetes de prueba">
          {packs.map((pack) => (
            <button
              key={pack.id}
              type="button"
              className={pack.id === active?.id ? "active" : undefined}
              onClick={() => setActiveId(pack.id)}
            >
              <time>{formatPruebaDate(pack.date)}</time>
              <strong>{pack.title}</strong>
              <span>
                {pack.units.length} {pack.units.length === 1 ? "equipo" : "equipos"} · {pack.month}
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
                <ul className="pruebas-history-chips" aria-label="Equipos del paquete">
                  {active.units.map((unit) => (
                    <li key={unit}>{unit}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4>Archivos en data</h4>
                <PackageFiles files={active.files} />
              </section>

              {active.files.some((f) => f.kind === "png" && f.href) ? (
                <section className="pruebas-history-shots" aria-label="Evidencias">
                  <h4>Evidencias</h4>
                  <div className="ev1211-shots">
                    {active.files
                      .filter((f) => f.kind === "png" && f.href)
                      .map((f) => (
                        <figure key={f.href}>
                          <img src={f.href} alt={f.name} loading="lazy" />
                          <figcaption>
                            <strong>{f.name}</strong>
                          </figcaption>
                        </figure>
                      ))}
                  </div>
                </section>
              ) : null}

              <section className="pruebas-history-detail">
                <h4>Ficha editable</h4>
                {active.detail === "g801" ? <PruebaCargaG801 /> : null}
                {active.detail === "cyc-batch" ? (
                  <CostayacoPruebasDeck
                    embedded
                    initialMonth={active.month as "2026-09" | "2026-10" | "2026-11"}
                  />
                ) : null}
                {active.detail === "files" ? (
                  <p className="ev1211-note">Solo archivos de soporte en este paquete.</p>
                ) : null}
              </section>
            </>
          ) : (
            <p className="card">No hay paquetes de prueba indexados para este campo.</p>
          )}
        </div>
      </div>
    </div>
  );
}

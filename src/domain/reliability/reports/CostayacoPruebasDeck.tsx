import { useEffect, useMemo, useState } from "react";
import { Download, Pencil, RotateCcw, Save, X } from "lucide-react";
import {
  CYC_PRUEBAS_DEFAULT,
  CYC_PRUEBAS_FILES,
  cloneCycPruebas,
  formatCycDate,
  loadCycPruebas,
  saveCycPruebas,
  type CycPruebaMonth,
  type CycPruebaUnit,
  type CycPruebasDoc,
} from "./costayacoPruebasData";

type MonthKey = CycPruebaMonth;

function EditableText({
  editing,
  value,
  onChange,
  multiline = false,
  className,
  "aria-label": ariaLabel,
}: {
  editing: boolean;
  value: string;
  onChange: (next: string) => void;
  multiline?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  if (!editing) {
    if (multiline) {
      return (
        <div className={className}>
          {value.split("\n").map((line, i) => (
            <p key={`${i}-${line.slice(0, 12)}`}>{line || "\u00a0"}</p>
          ))}
        </div>
      );
    }
    return <span className={className}>{value}</span>;
  }

  if (multiline) {
    return (
      <textarea
        className={`ev-edit-input ev-edit-input--area ${className ?? ""}`}
        value={value}
        aria-label={ariaLabel}
        rows={Math.max(3, value.split("\n").length + 1)}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  return (
    <input
      className={`ev-edit-input ${className ?? ""}`}
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

type DeckProps = {
  initialMonth?: MonthKey;
  embedded?: boolean;
};

export function CostayacoPruebasDeck({ initialMonth = "2026-10", embedded = false }: DeckProps) {
  const [doc, setDoc] = useState<CycPruebasDoc>(() => cloneCycPruebas(CYC_PRUEBAS_DEFAULT));
  const [draft, setDraft] = useState<CycPruebasDoc>(() => cloneCycPruebas(CYC_PRUEBAS_DEFAULT));
  const [editing, setEditing] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [month, setMonth] = useState<MonthKey>(initialMonth);
  const [unitId, setUnitId] = useState<string>("");

  useEffect(() => {
    const loaded = loadCycPruebas();
    setDoc(loaded);
    setDraft(cloneCycPruebas(loaded));
  }, []);

  useEffect(() => {
    setMonth(initialMonth);
    setUnitId("");
  }, [initialMonth]);

  const view = editing ? draft : doc;

  const monthUnits = useMemo(
    () => view.units.filter((u) => u.month === month),
    [view.units, month],
  );

  const activeId = unitId && monthUnits.some((u) => u.id === unitId) ? unitId : monthUnits[0]?.id ?? "";
  const unit = monthUnits.find((u) => u.id === activeId) ?? null;
  const unitIndex = view.units.findIndex((u) => u.id === activeId);

  function updateDoc<K extends keyof CycPruebasDoc>(key: K, value: CycPruebasDoc[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function updateUnit(patch: Partial<CycPruebaUnit>) {
    if (unitIndex < 0) return;
    setDraft((prev) => ({
      ...prev,
      units: prev.units.map((row, i) => (i === unitIndex ? { ...row, ...patch } : row)),
    }));
  }

  function startEdit() {
    setDraft(cloneCycPruebas(doc));
    setEditing(true);
  }

  function cancelEdit() {
    setDraft(cloneCycPruebas(doc));
    setEditing(false);
  }

  function persist() {
    const next = cloneCycPruebas(draft);
    saveCycPruebas(next);
    setDoc(next);
    setEditing(false);
    setSavedAt(new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }));
  }

  function resetSeed() {
    const next = cloneCycPruebas(CYC_PRUEBAS_DEFAULT);
    saveCycPruebas(next);
    setDoc(next);
    setDraft(next);
    setEditing(false);
    setSavedAt(new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }));
  }

  const xlsxHref = CYC_PRUEBAS_FILES[month];

  return (
    <article className={`ev1211 ev-edit cyc-pruebas${editing ? " is-editing" : ""}`}>
      <header className="ev1211-head ev-edit-head">
        <div className="ev-edit-head-copy">
          <p className="ev1211-kicker">
            <EditableText
              editing={editing}
              value={view.kicker}
              onChange={(v) => updateDoc("kicker", v)}
              aria-label="Kicker"
            />
          </p>
          <h2>
            <EditableText
              editing={editing}
              value={view.title}
              onChange={(v) => updateDoc("title", v)}
              aria-label="Título"
            />
          </h2>
          <EditableText
            editing={editing}
            value={view.summary}
            onChange={(v) => updateDoc("summary", v)}
            multiline
            aria-label="Resumen"
          />
        </div>
        <div className="ev-edit-actions">
          <a className="btn ghost" href={xlsxHref} download>
            <Download size={15} /> Excel
          </a>
          {editing ? (
            <>
              <button type="button" className="btn ghost" onClick={cancelEdit}>
                <X size={15} /> Cancelar
              </button>
              <button type="button" className="btn" onClick={persist}>
                <Save size={15} /> Guardar
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn ghost" onClick={resetSeed} title="Volver a la semilla">
                <RotateCcw size={15} /> Original
              </button>
              <button type="button" className="btn" onClick={startEdit}>
                <Pencil size={15} /> Editar
              </button>
            </>
          )}
        </div>
      </header>

      {savedAt ? <p className="ev-edit-saved">Guardado en este navegador · {savedAt}</p> : null}

      {!embedded ? (
        <div className="cyc-pruebas-switch" role="tablist" aria-label="Mes de prueba">
          <button
            type="button"
            role="tab"
            aria-selected={month === "2026-09"}
            className={month === "2026-09" ? "active" : undefined}
            onClick={() => {
              setMonth("2026-09");
              setUnitId("");
            }}
          >
            Sep 2026 · {view.units.filter((u) => u.month === "2026-09").length}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={month === "2026-10"}
            className={month === "2026-10" ? "active" : undefined}
            onClick={() => {
              setMonth("2026-10");
              setUnitId("");
            }}
          >
            Oct 2026 · {view.units.filter((u) => u.month === "2026-10").length}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={month === "2026-11"}
            className={month === "2026-11" ? "active" : undefined}
            onClick={() => {
              setMonth("2026-11");
              setUnitId("");
            }}
          >
            Nov 2026 · {view.units.filter((u) => u.month === "2026-11").length}
          </button>
        </div>
      ) : null}

      <div className="cyc-pruebas-units" role="tablist" aria-label="Equipo">
        {monthUnits.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            className={item.id === activeId ? "active" : undefined}
            onClick={() => setUnitId(item.id)}
          >
            {item.unit.replace(/\s*\(CPW-\d+\)\s*/i, "").trim()}
          </button>
        ))}
      </div>

      {unit ? (
        <>
          <dl className="ev1211-facts">
            <div>
              <dt>Fecha</dt>
              <dd>
                <EditableText
                  editing={editing}
                  value={editing ? unit.date : formatCycDate(unit.date)}
                  onChange={(v) => updateUnit({ date: v })}
                  aria-label="Fecha"
                />
              </dd>
              <span className="ev1211-note">{unit.field}</span>
            </div>
            <div>
              <dt>Ventana</dt>
              <dd>
                {editing ? (
                  <span className="cyc-pruebas-time-edit">
                    <EditableText
                      editing
                      value={unit.start}
                      onChange={(v) => updateUnit({ start: v })}
                      aria-label="Hora inicio"
                    />
                    <span>–</span>
                    <EditableText
                      editing
                      value={unit.end}
                      onChange={(v) => updateUnit({ end: v })}
                      aria-label="Hora fin"
                    />
                  </span>
                ) : (
                  `${unit.start}–${unit.end}`
                )}
              </dd>
              <span className="ev1211-note">1 h de prueba</span>
            </div>
            <div>
              <dt>Carga</dt>
              <dd>
                <EditableText
                  editing={editing}
                  value={unit.loadHint}
                  onChange={(v) => updateUnit({ loadHint: v })}
                  aria-label="Carga"
                />
              </dd>
              <EditableText
                editing={editing}
                value={unit.gas}
                onChange={(v) => updateUnit({ gas: v })}
                className="ev1211-note"
                aria-label="Gas"
              />
            </div>
            <div>
              <dt>Operadores</dt>
              <dd>
                <EditableText
                  editing={editing}
                  value={unit.operators}
                  onChange={(v) => updateUnit({ operators: v })}
                  aria-label="Operadores"
                />
              </dd>
              <EditableText
                editing={editing}
                value={unit.field}
                onChange={(v) => updateUnit({ field: v })}
                className="ev1211-note"
                aria-label="Campo"
              />
            </div>
          </dl>

          <section>
            <h3>
              <EditableText
                editing={editing}
                value={unit.unit}
                onChange={(v) => updateUnit({ unit: v })}
                aria-label="Equipo"
              />
            </h3>
            <EditableText
              editing={editing}
              value={unit.summary}
              onChange={(v) => updateUnit({ summary: v })}
              multiline
              aria-label="Resultados operativos"
            />
          </section>
        </>
      ) : (
        <p className="ev1211-note">No hay pruebas en este mes.</p>
      )}

      <p className="ev1211-source">
        Fuente: carpeta{" "}
        <code>data/Costayaco/operacion/pruebas/{month}</code>
        {" · "}
        Formato pruebas de máxima carga.
      </p>
    </article>
  );
}

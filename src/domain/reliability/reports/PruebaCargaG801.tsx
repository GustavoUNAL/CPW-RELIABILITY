import { useEffect, useState } from "react";
import { Download, Pencil, RotateCcw, Save, X } from "lucide-react";
import {
  PRUEBA_G801_DEFAULT,
  PRUEBA_G801_PDF,
  clonePruebaDoc,
  loadPruebaDoc,
  savePruebaDoc,
  type PruebaDoc,
} from "./pruebaCargaG801Data";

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

export function PruebaCargaG801() {
  const [doc, setDoc] = useState<PruebaDoc>(() => clonePruebaDoc(PRUEBA_G801_DEFAULT));
  const [draft, setDraft] = useState<PruebaDoc>(() => clonePruebaDoc(PRUEBA_G801_DEFAULT));
  const [editing, setEditing] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadPruebaDoc();
    setDoc(loaded);
    setDraft(clonePruebaDoc(loaded));
  }, []);

  const view = editing ? draft : doc;

  function update<K extends keyof PruebaDoc>(key: K, value: PruebaDoc[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function startEdit() {
    setDraft(clonePruebaDoc(doc));
    setEditing(true);
  }

  function cancelEdit() {
    setDraft(clonePruebaDoc(doc));
    setEditing(false);
  }

  function persist() {
    const next = clonePruebaDoc(draft);
    savePruebaDoc(next);
    setDoc(next);
    setEditing(false);
    setSavedAt(new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }));
  }

  function resetSeed() {
    const next = clonePruebaDoc(PRUEBA_G801_DEFAULT);
    savePruebaDoc(next);
    setDoc(next);
    setDraft(next);
    setEditing(false);
    setSavedAt(new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }));
  }

  return (
    <article className={`ev1211 ev-edit${editing ? " is-editing" : ""}`}>
      <header className="ev1211-head ev-edit-head">
        <div className="ev-edit-head-copy">
          <p className="ev1211-kicker">
            <EditableText
              editing={editing}
              value={view.kicker}
              onChange={(v) => update("kicker", v)}
              aria-label="Kicker"
            />
          </p>
          <h2>
            <EditableText
              editing={editing}
              value={view.title}
              onChange={(v) => update("title", v)}
              aria-label="Título"
            />
          </h2>
          <EditableText
            editing={editing}
            value={view.summary}
            onChange={(v) => update("summary", v)}
            multiline
            aria-label="Resumen"
          />
        </div>
        <div className="ev-edit-actions">
          <a className="btn ghost" href={PRUEBA_G801_PDF} download>
            <Download size={15} /> PDF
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
              <button type="button" className="btn ghost" onClick={resetSeed} title="Volver al PDF original">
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

      <dl className="ev1211-facts">
        {view.facts.map((fact, index) => (
          <div key={`${fact.label}-${index}`}>
            <dt>
              <EditableText
                editing={editing}
                value={fact.label}
                onChange={(v) => {
                  const facts = view.facts.map((row, i) => (i === index ? { ...row, label: v } : row));
                  update("facts", facts);
                }}
                aria-label={`Etiqueta KPI ${index + 1}`}
              />
            </dt>
            <dd>
              <EditableText
                editing={editing}
                value={fact.value}
                onChange={(v) => {
                  const facts = view.facts.map((row, i) => (i === index ? { ...row, value: v } : row));
                  update("facts", facts);
                }}
                aria-label={`Valor KPI ${index + 1}`}
              />
            </dd>
            <EditableText
              editing={editing}
              value={fact.hint}
              onChange={(v) => {
                const facts = view.facts.map((row, i) => (i === index ? { ...row, hint: v } : row));
                update("facts", facts);
              }}
              className="ev1211-note"
              aria-label={`Detalle KPI ${index + 1}`}
            />
          </div>
        ))}
      </dl>

      <section>
        <h3>Qué se hizo</h3>
        <EditableText
          editing={editing}
          value={view.whatDone}
          onChange={(v) => update("whatDone", v)}
          multiline
          aria-label="Qué se hizo"
        />
      </section>

      <section className="ev1211-split ev1211-split--stack">
        {view.blocks.map((block, index) => (
          <div key={`${block.title}-${index}`}>
            <h3>
              <EditableText
                editing={editing}
                value={block.title}
                onChange={(v) => {
                  const blocks = view.blocks.map((row, i) => (i === index ? { ...row, title: v } : row));
                  update("blocks", blocks);
                }}
                aria-label={`Título bloque ${index + 1}`}
              />
            </h3>
            <EditableText
              editing={editing}
              value={block.body}
              onChange={(v) => {
                const blocks = view.blocks.map((row, i) => (i === index ? { ...row, body: v } : row));
                update("blocks", blocks);
              }}
              multiline
              aria-label={`Texto bloque ${index + 1}`}
            />
          </div>
        ))}
      </section>

      <section>
        <h3>
          <EditableText
            editing={editing}
            value={view.gncTitle}
            onChange={(v) => update("gncTitle", v)}
            aria-label="Título tabla GNC"
          />
        </h3>
        <EditableText
          editing={editing}
          value={view.gncNote}
          onChange={(v) => update("gncNote", v)}
          multiline
          className="ev1211-note"
          aria-label="Nota tabla GNC"
        />
        <div className="ev1211-scroll">
          <table className="ev1211-table">
            <thead>
              <tr>
                <th>Variable</th>
                <th>09:00</th>
                <th>10:00</th>
                <th>Cambio</th>
              </tr>
            </thead>
            <tbody>
              {view.gncRows.map((row, index) => (
                <tr key={`${row.label}-${index}`}>
                  <td>
                    <EditableText
                      editing={editing}
                      value={row.label}
                      onChange={(v) => {
                        const gncRows = view.gncRows.map((r, i) => (i === index ? { ...r, label: v } : r));
                        update("gncRows", gncRows);
                      }}
                    />
                  </td>
                  <td className="num">
                    <EditableText
                      editing={editing}
                      value={row.a}
                      onChange={(v) => {
                        const gncRows = view.gncRows.map((r, i) => (i === index ? { ...r, a: v } : r));
                        update("gncRows", gncRows);
                      }}
                    />
                  </td>
                  <td className="num">
                    <EditableText
                      editing={editing}
                      value={row.b}
                      onChange={(v) => {
                        const gncRows = view.gncRows.map((r, i) => (i === index ? { ...r, b: v } : r));
                        update("gncRows", gncRows);
                      }}
                    />
                  </td>
                  <td className="num">
                    <EditableText
                      editing={editing}
                      value={row.delta}
                      onChange={(v) => {
                        const gncRows = view.gncRows.map((r, i) => (i === index ? { ...r, delta: v } : r));
                        update("gncRows", gncRows);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3>Conclusiones</h3>
        <ol className="ev1211-steps">
          {view.conclusions.map((line, index) => (
            <li key={`${index}-${line.slice(0, 16)}`}>
              <time>{String(index + 1).padStart(2, "0")}</time>
              <EditableText
                editing={editing}
                value={line}
                onChange={(v) => {
                  const conclusions = view.conclusions.map((row, i) => (i === index ? v : row));
                  update("conclusions", conclusions);
                }}
                multiline
                aria-label={`Conclusión ${index + 1}`}
              />
            </li>
          ))}
        </ol>
      </section>

      <EditableText
        editing={editing}
        value={view.source}
        onChange={(v) => update("source", v)}
        multiline
        className="ev1211-source"
        aria-label="Fuente"
      />
    </article>
  );
}

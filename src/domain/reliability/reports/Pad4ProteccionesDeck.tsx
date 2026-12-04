import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  PAD4_DEIF_CAPACITIVE,
  PAD4_DEIF_FINDINGS,
  PAD4_DEIF_INDUCTIVE,
  PAD4_DEIF_S_NOMINAL,
  PAD4_DEIF_UNITS,
} from "./pad4DeifCapabilityData";

export function Pad4ProteccionesDeck() {
  const [unitId, setUnitId] = useState(PAD4_DEIF_UNITS[0].unit);
  const unit = PAD4_DEIF_UNITS.find((item) => item.unit === unitId) ?? PAD4_DEIF_UNITS[0];

  const chartData = useMemo(() => {
    const byP = new Map<number, { p: number; qCap?: number; qInd?: number }>();
    for (const pt of PAD4_DEIF_CAPACITIVE) {
      byP.set(pt.pPct, { ...(byP.get(pt.pPct) ?? { p: pt.pPct }), qCap: -pt.qPct });
    }
    for (const pt of PAD4_DEIF_INDUCTIVE) {
      const prev = byP.get(pt.pPct) ?? { p: pt.pPct };
      byP.set(pt.pPct, { ...prev, qInd: pt.qPct });
    }
    return [...byP.values()].sort((a, b) => a.p - b.p);
  }, []);

  return (
    <div className="deif-app">
      <header className="card section-head deif-app-head">
        <div>
          <p className="eyebrow">DEIF AGC-4 · Pad 4 · 27 nov 2026</p>
          <h2>Protecciones · curva de capacidad</h2>
          <p className="deif-lead">
            Evidencia enviada por O&amp;M Copower Pad#4. Cada imagen se cruza con el mensaje del
            técnico por la hora del archivo.
          </p>
        </div>
      </header>

      <section className="deif-kpi-row" aria-label="Resumen">
        <article className="card deif-kpi">
          <p className="eyebrow">Unidades leídas</p>
          <strong>5 / 5</strong>
          <span>G-801 · 803 · 805 · 806 · 807</span>
        </article>
        <article className="card deif-kpi">
          <p className="eyebrow">Curva Q</p>
          <strong>Idéntica</strong>
          <span>Mismos set-points en flota</span>
        </article>
        <article className="card deif-kpi">
          <p className="eyebrow">Controlador</p>
          <strong>AGC-4 Mk II</strong>
          <span>Advanced Protection</span>
        </article>
        <article className="card deif-kpi">
          <p className="eyebrow">Hallazgo CAN</p>
          <strong>Común</strong>
          <span>Fatal CAN + DG missing al leer</span>
        </article>
      </section>

      <section className="card deif-findings">
        <h3>Análisis</h3>
        <ul>
          {PAD4_DEIF_FINDINGS.map((item) => (
            <li key={item.slice(0, 48)}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card deif-map">
        <h3>Cruce mensaje ↔ captura</h3>
        <div className="deif-map-table-wrap">
          <table className="deif-map-table">
            <thead>
              <tr>
                <th>Mensaje técnico</th>
                <th>Unidad</th>
                <th>Archivo</th>
                <th>IP</th>
                <th>PMS CAN</th>
              </tr>
            </thead>
            <tbody>
              {PAD4_DEIF_UNITS.map((item) => (
                <tr
                  key={item.unit}
                  className={item.unit === unitId ? "active" : undefined}
                  onClick={() => setUnitId(item.unit)}
                >
                  <td>{item.messageAt}</td>
                  <td>
                    <strong>{item.unit}</strong>
                  </td>
                  <td>…at_{item.imageAt}….jpg</td>
                  <td>{item.ip}</td>
                  <td>{item.pmsCanId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card deif-fleet" aria-label="Máquinas">
        <div className="deif-fleet-grid">
          {PAD4_DEIF_UNITS.map((item) => (
            <button
              key={item.unit}
              type="button"
              className={`deif-machine${item.unit === unitId ? " active" : ""}`}
              onClick={() => setUnitId(item.unit)}
            >
              <span className="deif-machine-id">{item.unit}</span>
              <span className="deif-machine-meta">
                Msg {item.messageAt} · CAN {item.pmsCanId}
              </span>
              <span className="deif-machine-ip">{item.ip}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="deif-unit-grid">
        <article className="card deif-unit-meta">
          <p className="eyebrow">{unit.fwHint}</p>
          <h3>{unit.unit}</h3>
          <dl>
            <div>
              <dt>Mensaje O&amp;M</dt>
              <dd>{unit.messageAt}</dd>
            </div>
            <div>
              <dt>IP</dt>
              <dd>{unit.ip}</dd>
            </div>
            <div>
              <dt>Gateway</dt>
              <dd>{unit.gateway}</dd>
            </div>
            <div>
              <dt>Ext. comm. ID</dt>
              <dd>{unit.extCommId}</dd>
            </div>
            <div>
              <dt>PMS CAN ID</dt>
              <dd>{unit.pmsCanId}</dd>
            </div>
            <div>
              <dt>Alarmas al leer</dt>
              <dd>{unit.alarms.join(" · ")}</dd>
            </div>
            <div>
              <dt>Sello alarmas</dt>
              <dd>{unit.alarmAt}</dd>
            </div>
          </dl>
        </article>

        <article className="card deif-unit-shot">
          <p className="eyebrow">Evidencia DEIF</p>
          <a href={unit.image} target="_blank" rel="noreferrer">
            <img src={unit.image} alt={`Curva de capacidad DEIF ${unit.unit}`} loading="lazy" />
          </a>
        </article>
      </section>

      <section className="card deif-curve">
        <div className="deif-curve-head">
          <h3>Set-points comunes (Q vs P)</h3>
          <p>Capacitive = absorción (−Q). Inductive = inyección (+Q).</p>
        </div>
        <div className="deif-curve-chart">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9e2ec" />
              <XAxis
                dataKey="p"
                tickFormatter={(v) => `${v}%`}
                label={{ value: "P %", position: "insideBottomRight", offset: -2, fontSize: 11 }}
              />
              <YAxis
                domain={[-40, 100]}
                tickFormatter={(v) => `${v}%`}
                label={{ value: "Q %", angle: -90, position: "insideLeft", fontSize: 11 }}
              />
              <Tooltip
                formatter={(value, name) => [
                  `${Number(value ?? 0)}%`,
                  name === "qCap" ? "Capacitive (−Q)" : "Inductive (+Q)",
                ]}
                labelFormatter={(label) => `P ${label}%`}
              />
              <Legend
                formatter={(value) =>
                  value === "qCap" ? "Capacitive (absorción)" : "Inductive (inyección)"
                }
              />
              <Line
                type="linear"
                dataKey="qCap"
                stroke="#dc2626"
                strokeWidth={2.2}
                dot={{ r: 3 }}
                connectNulls
              />
              <Line
                type="linear"
                dataKey="qInd"
                stroke="#2563eb"
                strokeWidth={2.2}
                dot={{ r: 3 }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="deif-curve-tables">
          <table>
            <caption>Capacitive · under-excited</caption>
            <thead>
              <tr>
                <th>Punto</th>
                <th>Q %</th>
                <th>P %</th>
              </tr>
            </thead>
            <tbody>
              {PAD4_DEIF_CAPACITIVE.map((pt, index) => (
                <tr key={`c-${index}`}>
                  <td>Q{index + 1} / P{index + 1}</td>
                  <td>{pt.qPct}</td>
                  <td>{pt.pPct}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table>
            <caption>Inductive · over-excited</caption>
            <thead>
              <tr>
                <th>Punto</th>
                <th>Q %</th>
                <th>P %</th>
              </tr>
            </thead>
            <tbody>
              {PAD4_DEIF_INDUCTIVE.map((pt, index) => (
                <tr key={`i-${index}`}>
                  <td>Q{index + 1} / P{index + 1}</td>
                  <td>{pt.qPct}</td>
                  <td>{pt.pPct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="deif-snom">
          {PAD4_DEIF_S_NOMINAL.map((item) => (
            <article key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.area}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

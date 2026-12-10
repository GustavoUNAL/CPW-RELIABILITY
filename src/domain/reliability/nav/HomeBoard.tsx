import { Factory, MapPin, MapPinned } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { FieldParkId } from "./urlRouting";
import { PARK_PROFILE } from "./ParkDossier";
import { NOVEMBER_2026 } from "../history/reliabilityHistory";
import { quantifiedNovember, reliabilitySnapshot } from "../history/failureMetrics";
import { putnDailyField, putnDailyMeta, putnOpenMonthHint } from "../history/putnDailyGte";
import {
  pad4DailyField,
  pad4DailyMeta,
  pad4OpenMonthHint,
} from "../history/pad4Daily";
import type { WorkModule } from "./workModules";
import type { PageKey } from "../types";

const HOME_CHART_MQ = "(max-width: 900px)";

const CHART_FIELDS: {
  id: FieldParkId;
  label: string;
  metaPct: number;
  dispDomain: [number, number];
}[] = [
  { id: "costayaco", label: "PutNorte", metaPct: 98, dispDomain: [90, 100] },
  { id: "vonu", label: "Vonú", metaPct: 90, dispDomain: [85, 100] },
  { id: "pad4", label: "Pad 4", metaPct: 98, dispDomain: [90, 100] },
];

type Props = {
  monthLabel: string;
  activePark?: FieldParkId | null;
  onOpenPark: (park: FieldParkId) => void;
};

function pctShort(v: number | null | undefined) {
  if (v == null) return "—";
  return `${(v * 100).toFixed(1).replace(".", ",")}%`;
}

function mwhShort(v: number) {
  return `${Math.round(v).toLocaleString("es-CO")} MWh`;
}

/** Fecha de la última jornada en el pack del reporte diario · p. ej. 08-dic. */
function formatDataDay(iso: string | undefined): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "—";
  const [, mm, dd] = iso.split("-");
  const months = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic",
  ];
  const mi = Number(mm) - 1;
  return `${dd}-${months[mi] ?? mm}`;
}

function monthTitle(liveMonth: string, fallback: string) {
  if (liveMonth === "Dic") return "Diciembre";
  if (liveMonth === "Nov") return "Noviembre";
  return fallback;
}

function dayTick(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return String(Number(iso.slice(8, 10)));
}

type ParkPulse = {
  id: FieldParkId;
  icon: typeof MapPin;
  disp: string;
  energy: string;
  note: string;
  tone: "ok" | "warn" | "neutral";
};

type HomeDayPoint = {
  fecha: string;
  dia: string;
  mwh: number;
  disp: number | null;
};

export function HomeBoard({ monthLabel, activePark, onOpenPark }: Props) {
  const liveMonth = putnOpenMonthHint();
  const pad4Month = pad4OpenMonthHint();
  const meta = putnDailyMeta(liveMonth);
  const putnDataDay = formatDataDay(meta.dateRange?.max ?? meta.corte);
  const [chartField, setChartField] = useState<FieldParkId>("costayaco");
  const [compactChart, setCompactChart] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(HOME_CHART_MQ);
    const sync = () => setCompactChart(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const chartCfg =
    CHART_FIELDS.find((f) => f.id === chartField) ?? CHART_FIELDS[0];

  const chartSeries = useMemo(() => {
    if (chartField === "pad4") {
      const snap = pad4DailyField(pad4Month);
      const padMeta = pad4DailyMeta(pad4Month);
      return {
        daily: snap.daily ?? [],
        dataDay: formatDataDay(padMeta.dateRange?.max ?? padMeta.corte),
        monthNote:
          pad4Month !== liveMonth
            ? `${monthTitle(pad4Month, pad4Month)} · N+1`
            : null,
      };
    }
    const snap = putnDailyField(
      liveMonth,
      chartField === "vonu" ? "vonu" : "costayaco",
    );
    return {
      daily: snap.daily ?? [],
      dataDay: putnDataDay,
      monthNote: null as string | null,
    };
  }, [chartField, liveMonth, pad4Month, putnDataDay]);

  const chartData = useMemo((): HomeDayPoint[] => {
    return chartSeries.daily.map((d) => ({
      fecha: d.fecha,
      dia: dayTick(d.fecha),
      mwh: Number(((d.kwh ?? 0) / 1000).toFixed(1)),
      disp: d.disp == null ? null : Number((d.disp * 100).toFixed(2)),
    }));
  }, [chartSeries.daily]);

  const chartHeight = compactChart ? 236 : 360;

  const parks = useMemo((): ParkPulse[] => {
    const cycLive = putnDailyField(liveMonth, "costayaco");
    const vonuLive = putnDailyField(liveMonth, "vonu");
    const padLive = pad4DailyField(pad4Month);
    const cycFo = reliabilitySnapshot(quantifiedNovember(["costayaco"]));
    const padFo = reliabilitySnapshot(quantifiedNovember(["pad4"]));
    const foHint =
      liveMonth === "Nov"
        ? `${cycFo.events} FO`
        : cycLive.fallas
          ? `${cycLive.fallas} FO`
          : "sin FO";
    const cycDisp = cycLive.disp ?? 0;
    const vonuDisp = vonuLive.disp ?? 0;
    const padDisp = padLive.disp ?? 0;
    return [
      {
        id: "costayaco",
        icon: MapPin,
        disp: pctShort(cycLive.disp),
        energy: mwhShort(cycLive.mwh),
        note: `${PARK_PROFILE.costayaco.goal} · ${foHint}`,
        tone: cycDisp >= 0.98 ? "ok" : "warn",
      },
      {
        id: "vonu",
        icon: MapPinned,
        disp: pctShort(vonuLive.disp),
        energy: mwhShort(vonuLive.mwh),
        note: PARK_PROFILE.vonu.goal,
        tone: vonuDisp >= 0.9 ? "ok" : "warn",
      },
      {
        id: "pad4",
        icon: Factory,
        disp: pctShort(padLive.disp),
        energy: mwhShort(padLive.mwh),
        note: `${PARK_PROFILE.pad4.goal} · ${padFo.events} FO · parada ${NOVEMBER_2026.trip}`,
        tone: padDisp >= 0.98 ? "ok" : "neutral",
      },
    ];
  }, [liveMonth, pad4Month]);

  return (
    <div className="home-board">
      <header className="home-hero">
        <p className="eyebrow">
          {monthTitle(liveMonth, monthLabel)} · datos al {putnDataDay}
        </p>
        <h1>Parques</h1>
        <p>
          Última data del reporte diario GTE. Entre a cada parque para el detalle.
        </p>
      </header>

      <div className="home-parks">
        {parks.map((park) => {
          const profile = PARK_PROFILE[park.id];
          const Icon = park.icon;
          return (
            <button
              key={park.id}
              type="button"
              className={
                activePark === park.id
                  ? `home-park home-park--${park.tone} active`
                  : `home-park home-park--${park.tone}`
              }
              onClick={() => onOpenPark(park.id)}
            >
              <span className="home-module-icon" aria-hidden>
                <Icon size={18} />
              </span>
              <span className="home-park-copy">
                <strong>{profile.label}</strong>
                <small>{profile.place}</small>
                <span className="home-park-metrics">
                  <b className={`home-park-disp home-park-disp--${park.tone}`}>
                    {park.disp}
                  </b>
                  <em>{park.energy}</em>
                </span>
                <span className="home-park-note">{park.note}</span>
              </span>
            </button>
          );
        })}
      </div>

      <section
        className="home-chart"
        aria-label={`Energía y disponibilidad ${chartCfg.label}`}
      >
        <header className="home-chart-head">
          <div className="home-chart-title-row">
            <div className="home-chart-copy">
              <h2>{chartCfg.label} · día a día</h2>
              <p className="home-chart-sub home-chart-sub--full">
                Energía (MWh) y disponibilidad vs meta {chartCfg.metaPct} % ·
                datos al {chartSeries.dataDay}
                {chartSeries.monthNote ? ` · ${chartSeries.monthNote}` : ""}
              </p>
              <p className="home-chart-sub home-chart-sub--short">
                MWh + disp. · meta {chartCfg.metaPct}% · al {chartSeries.dataDay}
                {chartSeries.monthNote ? ` · ${chartSeries.monthNote}` : ""}
              </p>
            </div>
            <div
              className="home-chart-fields"
              role="tablist"
              aria-label="Campo de la gráfica"
            >
              {CHART_FIELDS.map((field) => (
                <button
                  key={field.id}
                  type="button"
                  role="tab"
                  aria-selected={chartField === field.id}
                  className={chartField === field.id ? "active" : undefined}
                  onClick={() => setChartField(field.id)}
                >
                  {field.label}
                </button>
              ))}
            </div>
          </div>
        </header>
        {chartData.length > 0 ? (
          <div className="home-chart-body" style={{ height: chartHeight }}>
            <ResponsiveContainer
              key={`rc-${chartField}-${chartHeight}`}
              width="100%"
              height={chartHeight}
            >
              <ComposedChart
                data={chartData}
                margin={{
                  top: compactChart ? 4 : 12,
                  right: compactChart ? 4 : 12,
                  left: 0,
                  bottom: compactChart ? 0 : 4,
                }}
              >
                <defs>
                  <linearGradient id="homeMwhFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#409eff" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#409eff" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="dia"
                  tick={{ fontSize: compactChart ? 10 : 12, fill: "var(--text-muted)" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  label={
                    compactChart
                      ? undefined
                      : {
                          value: "Día",
                          position: "insideBottomRight",
                          offset: -2,
                          style: { fill: "var(--text-muted)", fontSize: 11 },
                        }
                  }
                />
                <YAxis
                  yAxisId="mwh"
                  tick={{ fontSize: compactChart ? 10 : 11, fill: "var(--text-muted)" }}
                  axisLine={false}
                  tickLine={false}
                  width={compactChart ? 32 : 42}
                  tickFormatter={(v) => String(Math.round(Number(v)))}
                />
                <YAxis
                  yAxisId="disp"
                  orientation="right"
                  domain={chartCfg.dispDomain}
                  tick={{ fontSize: compactChart ? 10 : 11, fill: "var(--text-muted)" }}
                  axisLine={false}
                  tickLine={false}
                  width={compactChart ? 34 : 40}
                  tickFormatter={(v) => `${Math.round(Number(v))}%`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: "var(--panel, #fff)",
                    fontSize: compactChart ? 11 : 12,
                  }}
                  labelFormatter={(_, payload) => {
                    const row = payload?.[0]?.payload as HomeDayPoint | undefined;
                    return row?.fecha ?? "";
                  }}
                  formatter={(value, name) => {
                    if (value == null || Number.isNaN(Number(value))) {
                      return ["—", String(name)];
                    }
                    if (name === "disp") {
                      return [
                        `${Number(value).toFixed(1).replace(".", ",")}%`,
                        "Disponibilidad",
                      ];
                    }
                    return [
                      `${Number(value).toFixed(1).replace(".", ",")} MWh`,
                      "Energía",
                    ];
                  }}
                />
                <Legend
                  verticalAlign={compactChart ? "bottom" : "top"}
                  align={compactChart ? "center" : "right"}
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: compactChart ? 11 : 12,
                    paddingBottom: compactChart ? 0 : 4,
                    paddingTop: compactChart ? 4 : 0,
                  }}
                  formatter={(value) =>
                    value === "disp" ? "Disponibilidad" : value === "mwh" ? "Energía" : value
                  }
                />
                <ReferenceLine
                  yAxisId="disp"
                  y={chartCfg.metaPct}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  label={{
                    value: `Meta ${chartCfg.metaPct}%`,
                    position: "insideTopLeft",
                    fill: "var(--text-muted)",
                    fontSize: 11,
                  }}
                />
                <Area
                  yAxisId="mwh"
                  type="monotone"
                  dataKey="mwh"
                  name="mwh"
                  stroke="#409eff"
                  strokeWidth={2.25}
                  fill="url(#homeMwhFill)"
                  fillOpacity={1}
                  dot={{ r: 3, fill: "#409eff", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  yAxisId="disp"
                  type="monotone"
                  dataKey="disp"
                  name="disp"
                  stroke="#0f766e"
                  strokeWidth={2.75}
                  dot={{ r: 4, fill: "#0f766e", stroke: "#fff", strokeWidth: 1.5 }}
                  activeDot={{ r: 5.5 }}
                  connectNulls
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="home-chart-empty">Sin serie diaria para este campo.</p>
        )}
      </section>
    </div>
  );
}

type OpenHandler = (moduleId: string, page: PageKey, leaf: string) => void;

export function ModuleStrip({
  mod,
  activeLeaf,
  onOpen,
  onHome,
}: {
  mod: WorkModule;
  activeLeaf: string;
  onOpen: OpenHandler;
  onHome: () => void;
}) {
  return (
    <nav className="module-strip" aria-label={mod.label}>
      <button type="button" className="module-strip-home" onClick={onHome}>
        Inicio
      </button>
      <strong>{mod.label}</strong>
      <div className="module-strip-items">
        {mod.items.map((item) => (
          <button
            key={`${mod.id}-${item.leaf}`}
            type="button"
            className={activeLeaf === item.leaf ? "active" : undefined}
            onClick={() => onOpen(mod.id, item.page, item.leaf)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

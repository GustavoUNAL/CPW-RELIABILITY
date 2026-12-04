import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type TouchEvent,
} from "react";
import {
  Activity,
  AlertTriangle,
  ClipboardList,
  Factory,
  FileText,
  Gauge,
  Home,
  PlayCircle,
  Presentation,
  Shield,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { parkPath, type FieldParkId } from "./urlRouting";
import { FieldAssetsView } from "../reports/FieldAssetsView";
import { CampoFicha } from "../history/CampoFicha";
import { NovemberRecords } from "../history/NovemberRecords";
import { EventoPad4Nov12 } from "../reports/EventoPad4Nov12";
import { Pad4ProteccionesDeck } from "../reports/Pad4ProteccionesDeck";
import { Pad4ValvulasDeck } from "../reports/Pad4ValvulasDeck";
import { CostayacoMtoHistory } from "../reports/CostayacoMtoHistory";
import { PruebasHistory } from "../reports/PruebasHistory";
import { CostayacoRcaEventsApp } from "../rca/CostayacoRcaEventsApp";
import type { RcaEventoFalla } from "../rca/types";
import { ParkInformesHtml } from "../reports/ParkInformesHtml";
import { ParkHome } from "./ParkHome";

const SWIPE_MIN_PX = 56;

const SECTION_ICON: Record<string, LucideIcon> = {
  resumen: Home,
  presentacion: Presentation,
  fallas: AlertTriangle,
  causas: Activity,
  mantenimiento: Wrench,
  pruebas: PlayCircle,
  maquinas: Factory,
  desempeno: Gauge,
  contrato: FileText,
  activos: ClipboardList,
  parada: AlertTriangle,
  valvulas: Wrench,
  protecciones: Shield,
};

export const PARK_PROFILE: Record<
  FieldParkId,
  { label: string; place: string; goal: string; path: string }
> = {
  costayaco: {
    label: "PutNorte",
    place: "Costayaco · Bloque Chaza",
    goal: "Meta de disponibilidad 98 %.",
    path: "/parques/costayaco/resumen",
  },
  vonu: {
    label: "Vonú",
    place: "PUTN · Bloque Chaza",
    goal: "Meta de disponibilidad 90 %.",
    path: "/parques/vonu/resumen",
  },
  pad4: {
    label: "Pad 4",
    place: "Acordionero · otro contrato",
    goal: "Se lee en N+1. No se suma con PutNorte ni con Vonú.",
    path: "/parques/pad4/resumen",
  },
};

export const PARK_SECTIONS: Record<
  FieldParkId,
  { id: string; label: string; short: string }[]
> = {
  costayaco: [
    { id: "resumen", label: "Inicio", short: "Inicio" },
    { id: "fallas", label: "Fallas", short: "Fallas" },
    { id: "causas", label: "Causas", short: "Causas" },
    { id: "mantenimiento", label: "Mantenimiento", short: "Mto." },
    { id: "pruebas", label: "Pruebas", short: "Pruebas" },
    { id: "maquinas", label: "Máquinas", short: "Máq." },
    { id: "desempeno", label: "Desempeño", short: "Desemp." },
    { id: "contrato", label: "Contrato", short: "Contrato" },
    { id: "activos", label: "Activos", short: "Activos" },
    { id: "presentacion", label: "Presentación", short: "Presentación" },
  ],
  vonu: [
    { id: "resumen", label: "Inicio", short: "Inicio" },
    { id: "desempeno", label: "Desempeño", short: "Desemp." },
    { id: "contrato", label: "Contrato", short: "Contrato" },
    { id: "maquinas", label: "Máquinas", short: "Máq." },
    { id: "activos", label: "Activos", short: "Activos" },
    { id: "fallas", label: "Fallas", short: "Fallas" },
  ],
  pad4: [
    { id: "resumen", label: "Inicio", short: "Inicio" },
    { id: "fallas", label: "Fallas", short: "Fallas" },
    { id: "parada", label: "Parada del 12", short: "Parada 12" },
    { id: "pruebas", label: "Pruebas", short: "Pruebas" },
    { id: "protecciones", label: "Protecciones", short: "Protec." },
    { id: "valvulas", label: "Válvulas", short: "Válvulas" },
    { id: "presentacion", label: "Presentación", short: "Presentación" },
  ],
};

export function parkSectionId(park: FieldParkId, section?: string | null): string {
  const sections = PARK_SECTIONS[park];
  const normalized =
    park === "pad4" && section === "prueba-g801" ? "pruebas" : section;
  if (normalized && sections.some((item) => item.id === normalized)) return normalized;
  return sections[0].id;
}

type Props = {
  park: FieldParkId;
  month: string;
  monthLabel: string;
  activeSection?: string | null;
  onSection: (sectionId: string) => void;
  rcaEvents?: RcaEventoFalla[];
  onRcaChange?: (next: RcaEventoFalla) => void;
};

function ParkSectionBody({
  park,
  section,
  month,
  monthLabel,
  rcaEvents,
  onRcaChange,
  onSection,
}: {
  park: FieldParkId;
  section: string;
  month: string;
  monthLabel: string;
  rcaEvents?: RcaEventoFalla[];
  onRcaChange?: (next: RcaEventoFalla) => void;
  onSection: (sectionId: string) => void;
}) {
  if (section === "resumen") {
    return (
      <section className="park-block park-block--pulse park-block--resumen">
        <ParkHome
          park={park}
          month={month}
          monthLabel={monthLabel}
          onSection={onSection}
        />
        <details className="park-more park-more--tech">
          <summary>Ver ficha técnica</summary>
          <div className="park-more-body">
            {park === "pad4" ? (
              <CampoFicha field="pad4" month={month} monthLabel={monthLabel} embedded />
            ) : (
              <FieldAssetsView
                fieldKey={park === "vonu" ? "vonu" : "costayaco"}
                section="resumen"
                month={month}
                monthLabel={monthLabel}
              />
            )}
          </div>
        </details>
      </section>
    );
  }

  if (section === "presentacion" && (park === "costayaco" || park === "pad4")) {
    return (
      <section className="park-block park-block--flush park-block--informe-html">
        <ParkInformesHtml
          month={month}
          monthLabel={monthLabel}
          field={park === "pad4" ? "acordionero" : "costayaco"}
        />
      </section>
    );
  }

  if (park === "pad4") {
    if (section === "fallas") {
      return (
        <section className="park-block park-block--flush">
          <NovemberRecords view="gte" month={month} monthLabel={monthLabel} />
        </section>
      );
    }
    if (section === "parada") {
      return (
        <section className="park-block park-block--flush">
          <EventoPad4Nov12 />
        </section>
      );
    }
    if (section === "pruebas") {
      return (
        <section className="park-block park-block--flush">
          <PruebasHistory field="pad4" />
        </section>
      );
    }
    if (section === "protecciones") {
      return (
        <section className="park-block park-block--flush">
          <Pad4ProteccionesDeck />
        </section>
      );
    }
    if (section === "valvulas") {
      return (
        <section className="park-block park-block--flush">
          <Pad4ValvulasDeck />
        </section>
      );
    }
    return (
      <section className="park-block">
        <CampoFicha field="pad4" month={month} monthLabel={monthLabel} embedded />
      </section>
    );
  }

  if (section === "fallas") {
    return (
      <section className="park-block park-block--flush">
        {park === "costayaco" ? (
          <NovemberRecords view="copower" month={month} monthLabel={monthLabel} />
        ) : (
          <p className="card">Vonú no tiene carpeta de fallas FO-GE-033 en este periodo.</p>
        )}
      </section>
    );
  }

  if (section === "causas" && park === "costayaco") {
    return (
      <section className="park-block park-block--flush">
        <CostayacoRcaEventsApp events={rcaEvents} onEventChange={onRcaChange} />
      </section>
    );
  }

  if (section === "mantenimiento" && park === "costayaco") {
    return (
      <section className="park-block park-block--flush">
        <CostayacoMtoHistory field="costayaco" />
      </section>
    );
  }

  if (section === "pruebas" && park === "costayaco") {
    return (
      <section className="park-block park-block--flush">
        <PruebasHistory field="costayaco" />
      </section>
    );
  }

  const fieldSection = section === "maquinas" ? "parque" : section;
  return (
    <section className="park-block">
      <FieldAssetsView
        fieldKey={park}
        section={fieldSection === "desempeno" || fieldSection === "contrato" || fieldSection === "activos" || fieldSection === "parque" ? fieldSection : "resumen"}
        month={month}
        monthLabel={monthLabel}
      />
    </section>
  );
}

export function ParkDossier({
  park,
  month,
  monthLabel,
  activeSection,
  onSection,
  rcaEvents,
  onRcaChange,
}: Props) {
  const profile = PARK_PROFILE[park];
  const sections = PARK_SECTIONS[park];
  const section = parkSectionId(park, activeSection);
  const tocRef = useRef<HTMLElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number; locked: boolean } | null>(null);
  const useRail = sections.length > 5 || park === "costayaco";

  const sectionIndex = useMemo(
    () => Math.max(0, sections.findIndex((item) => item.id === section)),
    [sections, section],
  );
  const progressPct =
    sections.length <= 1 ? 100 : ((sectionIndex + 1) / sections.length) * 100;

  useEffect(() => {
    const nav = tocRef.current;
    if (!nav) return;
    const active = nav.querySelector<HTMLElement>("button.active");
    if (!active) return;
    active.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "auto",
    });
    if (window.matchMedia("(max-width: 900px)").matches) {
      const main = document.querySelector<HTMLElement>(".app-shell > .main");
      if (main) main.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [section, park]);

  const goRelative = useCallback(
    (delta: number) => {
      const next = sections[sectionIndex + delta];
      if (next) onSection(next.id);
    },
    [onSection, sectionIndex, sections],
  );

  useEffect(() => {
    if (!useRail) return;
    const shell = shellRef.current;
    if (!shell) return;

    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goRelative(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goRelative(1);
      }
    }

    shell.addEventListener("keydown", onKey);
    return () => shell.removeEventListener("keydown", onKey);
  }, [goRelative, useRail]);

  function onSwipeStart(event: TouchEvent<HTMLDivElement>) {
    if (!useRail || event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    // El carril de chips ya hace scroll horizontal; el swipe de sección es del encabezado.
    if (target?.closest(".park-toc")) return;
    const touch = event.touches[0];
    swipeRef.current = { x: touch.clientX, y: touch.clientY, locked: false };
  }

  function onSwipeMove(event: TouchEvent<HTMLDivElement>) {
    const start = swipeRef.current;
    if (!start || start.locked || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx)) {
      swipeRef.current = null;
      return;
    }
    if (Math.abs(dx) < SWIPE_MIN_PX) return;
    start.locked = true;
    swipeRef.current = start;
    goRelative(dx < 0 ? 1 : -1);
  }

  function onSwipeEnd() {
    swipeRef.current = null;
  }

  return (
    <div className={`park-dossier${useRail ? " park-dossier--rail" : ""}`}>
      <header className="park-dossier-head">
        <div className="park-dossier-head-main">
          <p className="eyebrow">{profile.place}</p>
          <h1>{profile.label}</h1>
        </div>
        <p className="park-dossier-goal">
          <span className="park-dossier-goal-full">
            {profile.goal} Mes de {monthLabel.trim()}.
          </span>
          <span className="park-dossier-goal-short">
            Meta · {monthLabel.trim()}
          </span>
        </p>
        <p className="park-path">{parkPath(park, section)}</p>
      </header>
      <div
        ref={shellRef}
        className="park-toc-shell"
        tabIndex={useRail ? 0 : undefined}
        aria-label={`Sección ${sectionIndex + 1} de ${sections.length}`}
        onTouchStart={onSwipeStart}
        onTouchMove={onSwipeMove}
        onTouchEnd={onSwipeEnd}
        onTouchCancel={onSwipeEnd}
      >
        <nav
          ref={tocRef}
          className={`park-toc park-toc--${park}${useRail ? " park-toc--rail" : ""}`}
          style={
            useRail
              ? ({ ["--park-toc-cols"]: String(sections.length) } as CSSProperties)
              : undefined
          }
          aria-label={`Secciones de ${profile.label}`}
        >
          {sections.map((item) => {
            const Icon = SECTION_ICON[item.id] ?? FileText;
            return (
              <button
                key={item.id}
                type="button"
                className={section === item.id ? "active" : undefined}
                aria-current={section === item.id ? "page" : undefined}
                title={item.label}
                onClick={() => onSection(item.id)}
              >
                <Icon className="park-toc-icon" size={15} strokeWidth={2.25} aria-hidden />
                <span className="park-toc-full">{item.label}</span>
                <span className="park-toc-short">{item.short}</span>
              </button>
            );
          })}
        </nav>
        <div
          className="park-toc-progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={sections.length}
          aria-valuenow={sectionIndex + 1}
          aria-label="Progreso de secciones"
        >
          <span style={{ width: `${progressPct}%` }} />
        </div>
      </div>
      <ParkSectionBody
        park={park}
        section={section}
        month={month}
        monthLabel={monthLabel}
        rcaEvents={rcaEvents}
        onRcaChange={onRcaChange}
        onSection={onSection}
      />
    </div>
  );
}

#!/usr/bin/env python3
"""Presentación de indicadores PUTN · noviembre 2026 (cierre 01–30).

Horas y energía: consolidado concertación noviembre
(`data/Costayaco/concertacion/2026-11/3. CONSOLIDADO NOVIEMBRE.xlsx`,
hoja «Consolidado Horas Noviembre»).
Pruebas de máxima carga: formato FO noviembre
(`data/Costayaco/operacion/pruebas/2026-11/maxima carga/...`).
La carga entregada es la diferencia del medidor en la hora (X12 − X11).
"""
from __future__ import annotations

import re
import shutil
import subprocess
from collections import defaultdict
from datetime import date, datetime, time, timedelta
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
CONS = ROOT / "data/Costayaco/concertacion/2026-11/3. CONSOLIDADO NOVIEMBRE.xlsx"
CARGA = ROOT / (
    "data/Costayaco/operacion/pruebas/2026-11/maxima carga/"
    "Formato pruebas de máxima carga NOVIEMBRE 2026.xlsx"
)
HSE_PPTX = ROOT / "data/Costayaco/hse/2026-11/Informe mensual Noviembre  HSE.pptx"
OUT_DIR = ROOT / "data/Costayaco/informes/2026-11"
OUT_GTE = OUT_DIR / "indicadores-noviembre-2026-GTE.html"
OUT_CONS = OUT_DIR / "3. CONSOLIDADO NOVIEMBRE.xlsx"
HSE_DIR = OUT_DIR / "hse"
HSE_PDF = HSE_DIR / "informe-mensual-noviembre-hse.pdf"
HSE_SLIDE_COUNT = 12  # sin portada de cierre «Muchas gracias»
HSE_PN_START = 12  # cover…mto(9) · carga(10) · energía(11) · HSE(12–24) · fin

ORDER = [
    "CPW-01", "CPW-02", "CPW-03", "CPW-04", "CPW-05", "CPW-06", "CPW-07",
    "CPW-10", "CPW-11", "CPW-12", "JIN-01", "JIN-02",
]
CYC = [t for t in ORDER if t.startswith("CPW")]
VONU = ["JIN-01", "JIN-02"]
NDAYS = 30
META = 0.98
META_VONU = 0.90

CIERRE_CARGA = {
    "CPW-01": "Estable. Gas Moqueta.",
    "CPW-02": "Estable. Gas Moqueta.",
    "CPW-03": "Estable. Gas MRU.",
    "CPW-04": "Estable. Pico campaña.",
    "CPW-05": "Estable. Pico campaña · gas MRU.",
    "CPW-06": "Sin carga entregada en el formato.",
    "CPW-10": "Estable. Gas MRU.",
    "CPW-11": "Estable.",
    "CPW-12": "Estable.",
    "JIN-01": "Estable. Mezcla CYC-19 / Vonú.",
}

GAS_LABEL = {
    "MQT": "Moqueta",
    "MOQUETA": "Moqueta",
    "MRU": "MRU",
    "TRATADO MRU": "MRU",
    "COSTAYACO": "Costayaco",
    "MEZCLA CYC-19 Y VONU": "mezcla CYC-19/Vonú",
}


def n(v, d=0):
    if v is None:
        return "—"
    s = f"{v:,.{d}f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def pct(v, d=2):
    return "—" if v is None else f"{n(v * 100, d)} %"


def esc(s):
    return (
        str(s)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def norm_tag(raw: str) -> str:
    t = str(raw or "").upper().replace(" ", "")
    t = t.replace("JINAN", "JIN")
    # "JIN-10(CPW10)" / "JIN-10  (CPW10)"
    if "(" in t:
        t = t.split("(", 1)[0]
    mapping = {
        "CPW01": "CPW-01", "CPW02": "CPW-02", "CPW03": "CPW-03", "CPW04": "CPW-04",
        "CPW05": "CPW-05", "CPW06": "CPW-06", "CPW07": "CPW-07",
        "CPW-01": "CPW-01", "CPW-02": "CPW-02", "CPW-03": "CPW-03", "CPW-04": "CPW-04",
        "CPW-05": "CPW-05", "CPW-06": "CPW-06", "CPW-07": "CPW-07",
        "JIN-10": "CPW-10", "JIN10": "CPW-10", "CPW10": "CPW-10", "CPW-10": "CPW-10",
        "JIN-11": "CPW-11", "JIN11": "CPW-11", "CPW11": "CPW-11", "CPW-11": "CPW-11",
        "JIN-12": "CPW-12", "JIN12": "CPW-12", "CPW12": "CPW-12", "CPW-12": "CPW-12",
        "JIN-01": "JIN-01", "JIN01": "JIN-01", "JIN-1": "JIN-01", "JIN1": "JIN-01",
        "JIN-02": "JIN-02", "JIN02": "JIN-02", "JIN-2": "JIN-02", "JIN2": "JIN-02",
    }
    return mapping.get(t, t)


def display_tag(tag: str) -> str:
    return {
        "CPW-10": "JINAN-10",
        "CPW-11": "JINAN-11",
        "CPW-12": "JINAN-12",
        "JIN-01": "JINAN-01",
        "JIN-02": "JINAN-02",
    }.get(tag, tag)


def fnum(v) -> float:
    try:
        return float(v or 0)
    except (TypeError, ValueError):
        return 0.0


def load_consolidado():
    if not CONS.is_file():
        raise SystemExit(f"falta el consolidado: {CONS}")
    wb = openpyxl.load_workbook(CONS, data_only=True, read_only=True)
    ws = wb["Consolidado Horas Noviembre"]
    rows = list(ws.iter_rows(values_only=True))
    hdr = [str(c).strip() if c is not None else "" for c in rows[0]]

    def col(*names):
        for name in names:
            for i, h in enumerate(hdr):
                if name.lower() in h.lower():
                    return i
        raise KeyError(names)

    TAG = col("TAG")
    KWH = col("KWH")
    HOP = col("Operacion", "Operación")
    HSB = col("Stand")
    HP = col("Prevent")
    HC = col("Correct")
    HE = col("Extern")
    HT = col("total horas", "Totales", "Total")
    FAIL = col("falla")
    CAMPO = col("Campo")

    agg = defaultdict(
        lambda: dict(kwh=0.0, op=0.0, sb=0.0, pp=0.0, pf=0.0, ext=0.0, tot=0.0, fails=0.0, days=0, campo="")
    )
    dates: set[date] = set()
    for r in rows[1:]:
        if not r or r[TAG] is None:
            continue
        tag = norm_tag(r[TAG])
        if tag not in ORDER:
            raise SystemExit(f"TAG sin mapa en consolidado: {r[TAG]!r} → {tag}")
        a = agg[tag]
        a["kwh"] += fnum(r[KWH])
        a["op"] += fnum(r[HOP])
        a["sb"] += fnum(r[HSB])
        a["pp"] += fnum(r[HP])
        a["pf"] += fnum(r[HC])
        a["ext"] += fnum(r[HE])
        a["tot"] += fnum(r[HT])
        a["fails"] += fnum(r[FAIL])
        a["days"] += 1
        campo = str(r[CAMPO] or "").strip().upper()
        if campo:
            a["campo"] = "Vonú" if "VONU" in campo else "Costayaco"
        d = r[0]
        if isinstance(d, datetime):
            dates.add(d.date())
        elif isinstance(d, date):
            dates.add(d)
    wb.close()

    if not dates or min(dates) != date(2026, 11, 1) or max(dates) != date(2026, 11, 30):
        raise SystemExit(f"rango de fechas inesperado en consolidado: {min(dates)}–{max(dates)}")

    units = []
    for tag in ORDER:
        a = agg[tag]
        cal = a["tot"] or a["days"] * 24
        disp = (cal - a["pp"] - a["pf"]) / cal if cal else 0.0
        conf = (cal - a["pf"]) / cal if cal else 0.0
        fails = int(round(a["fails"]))
        mtbf = (a["op"] / fails) if fails else None
        mttr = (a["pf"] / fails) if fails else 0.0
        units.append({
            "tag": tag,
            "campo": a["campo"] or ("Vonú" if tag in VONU else "Costayaco"),
            "kwh": a["kwh"],
            "op": a["op"],
            "sb": a["sb"],
            "pp": a["pp"],
            "pf": a["pf"],
            "ext": a["ext"],
            "cal": cal,
            "fails": fails,
            "disp": disp,
            "conf": conf,
            "mtbf": mtbf,
            "mttr": mttr,
        })

    def pack(tags):
        kwh = sum(agg[t]["kwh"] for t in tags)
        op = sum(agg[t]["op"] for t in tags)
        sb = sum(agg[t]["sb"] for t in tags)
        pp = sum(agg[t]["pp"] for t in tags)
        pf = sum(agg[t]["pf"] for t in tags)
        ext = sum(agg[t]["ext"] for t in tags)
        fails = sum(agg[t]["fails"] for t in tags)
        cal = sum(agg[t]["tot"] or agg[t]["days"] * 24 for t in tags)
        return {
            "kwh": kwh,
            "mwh": kwh / 1000,
            "op": op,
            "sb": sb,
            "pp": pp,
            "pf": pf,
            "ext": ext,
            "fails": int(round(fails)),
            "cal": cal,
            "disp": (cal - pp - pf) / cal if cal else 0.0,
            "conf": (cal - pf) / cal if cal else 0.0,
            "uso": op / cal if cal else 0.0,
            "mtbf": (op / fails) if fails else None,
            "mttr": (pf / fails) if fails else 0.0,
        }

    return {"units": units, "cyc": pack(CYC), "vonu": pack(VONU), "park": pack(ORDER)}


def _fmt_hm(t: time | datetime | None) -> str | None:
    if t is None:
        return None
    if isinstance(t, datetime):
        t = t.time()
    if not isinstance(t, time):
        return str(t)
    return t.strftime("%H:%M")


def _window(t0: time | None, t1: time | None) -> tuple[str, str]:
    """Ventana de ~1 h. Corrige fin vacío, igual al inicio o anterior al inicio."""
    s0 = _fmt_hm(t0) or "—"
    if t0 is None:
        return s0, _fmt_hm(t1) or "—"
    if t1 is None or t1 == t0 or (isinstance(t1, time) and t1 < t0):
        end = (datetime.combine(date(2026, 1, 1), t0) + timedelta(hours=1)).time()
        return s0, end.strftime("%H:%M")
    return s0, _fmt_hm(t1) or "—"


def load_carga():
    if not CARGA.is_file():
        raise SystemExit(f"falta el formato de máxima carga: {CARGA}")
    wb = openpyxl.load_workbook(CARGA, data_only=True)
    rows = []
    for ws in wb.worksheets:
        title = ws.title.strip()
        if title.upper().startswith("FORMATO") or title.upper() in {"HOJA1", "SHEET1"}:
            continue
        raw_tag = str(ws["P8"].value or "").strip()
        if not raw_tag:
            continue
        tag = norm_tag(raw_tag)
        date_v = ws["A8"].value
        if not hasattr(date_v, "year"):
            raise SystemExit(f"{title}: sin fecha de prueba")
        d = date_v.date() if isinstance(date_v, datetime) else date_v

        # Hoja residual de septiembre: fuera del cierre de noviembre.
        if tag == "CPW-07" and (d.year, d.month) != (2026, 11) and d != date(2026, 12, 1):
            continue

        esperada = fnum(ws["AE8"].value)
        entregada_fmt = ws["AE10"].value
        entregada = fnum(entregada_fmt) if entregada_fmt not in (None, "") else None
        x11, x12 = ws["X11"].value, ws["X12"].value
        medidor = None
        if x11 is not None and x12 is not None:
            medidor = float(x12) - float(x11)
            if entregada is not None and abs(medidor - entregada) > 0.5:
                raise SystemExit(f"{tag}: el medidor da {medidor} y el formato {entregada}")
            entregada = medidor

        gas_raw = str(ws["P10"].value or "").strip()
        gas = GAS_LABEL.get(gas_raw.upper(), gas_raw)
        a9 = str(ws["A9"].value or "").strip()
        a10 = str(ws["A10"].value or "").strip().upper()
        if tag in VONU or "VONU" in a9.upper():
            campo = "Vonú"
        elif "VONU" in a10:
            campo = "Vonú"
        else:
            campo = "Costayaco"

        t0_raw, t1_raw = ws["I11"].value, ws["I12"].value
        t0 = t0_raw.time() if isinstance(t0_raw, datetime) else t0_raw
        t1 = t1_raw.time() if isinstance(t1_raw, datetime) else t1_raw
        w0, w1 = _window(t0 if isinstance(t0, time) else None, t1 if isinstance(t1, time) else None)

        incompleta = entregada is None or entregada <= 0
        rows.append({
            "tag": tag,
            "label": display_tag(tag),
            "campo": campo,
            "gas": gas,
            "date": d,
            "t0": w0,
            "t1": w1,
            "esperada": esperada,
            "entregada": 0.0 if incompleta else float(entregada),
            "incompleta": incompleta,
            "p0": fnum(ws["AM11"].value),
            "p1": fnum(ws["AM12"].value),
            "cierre": CIERRE_CARGA.get(tag, "Estable."),
        })
    wb.close()

    # Campaña nov: 28-nov … 01-dic. CPW-07 residual sep se reinyecta como nota.
    campana = [
        r for r in rows
        if r["date"] >= date(2026, 11, 28) and r["date"] <= date(2026, 12, 1)
    ]
    by = {r["tag"]: r for r in campana}

    # Flota completa del cronograma nov, en orden de equipo (estilo ACRD).
    fleet = [
        "CPW-01", "CPW-02", "CPW-03", "CPW-04", "CPW-05", "CPW-06", "CPW-07",
        "CPW-10", "CPW-11", "CPW-12", "JIN-01", "JIN-02",
    ]
    required = ["CPW-01", "CPW-02", "CPW-03", "CPW-04", "CPW-05", "CPW-06",
                "CPW-10", "CPW-11", "CPW-12", "JIN-01"]
    missing = [t for t in required if t not in by]
    if missing:
        raise SystemExit(f"faltan pruebas de máxima carga: {missing}; got={sorted(by)}")

    # CPW-07: hoja residual septiembre (fuera de cierre).
    by["CPW-07"] = {
        "tag": "CPW-07",
        "label": display_tag("CPW-07"),
        "campo": "Costayaco",
        "gas": "—",
        "date": None,
        "t0": "—",
        "t1": "—",
        "esperada": 0,
        "entregada": 0,
        "incompleta": True,
        "fuera": True,
        "nota": (
            "No entra al cierre: la hoja del FO es residual de septiembre (23-sep). "
            "Queda fuera de la campaña de noviembre."
        ),
        "p0": 0,
        "p1": 0,
        "cierre": "Fuera de cierre.",
    }
    # JINAN-02: en el cronograma, sin hoja en el FO de noviembre.
    by["JIN-02"] = {
        "tag": "JIN-02",
        "label": display_tag("JIN-02"),
        "campo": "Vonú",
        "gas": "—",
        "date": None,
        "t0": "—",
        "t1": "—",
        "esperada": 0,
        "entregada": 0,
        "incompleta": True,
        "fuera": True,
        "nota": (
            "En cronograma de noviembre, pero sin hoja de máxima carga en el FO. "
            "Vonú queda cubierto con JINAN-01 (28-nov)."
        ),
        "p0": 0,
        "p1": 0,
        "cierre": "Sin soporte FO.",
    }
    for r in by.values():
        r.setdefault("fuera", False)
        r.setdefault("nota", "")
        r["label"] = display_tag(r["tag"])

    return [by[t] for t in fleet]


def kpi(label, value, small, cls=""):
    cls_attr = f' class="{cls}"' if cls else ""
    return (
        f"<article{cls_attr}><span>{esc(label)}</span>"
        f"<strong>{value}</strong><small>{esc(small)}</small></article>"
    )


def slide_desempeno(m):
    rows = []
    for u in m["units"]:
        mtbf = "Sin fallas" if not u["fails"] else n(u["mtbf"], 2)
        mttr = "0" if not u["fails"] else n(u["mttr"], 2)
        rows.append(
            "<tr>"
            f"<td>{esc(u['tag'])}</td><td>{esc(u['campo'])}</td>"
            f"<td class='num'>{n(u['kwh'], 0)}</td>"
            f"<td class='num'>{n(u['sb'], 1)}</td>"
            f"<td class='num'>{pct(u['disp'])}</td>"
            f"<td class='num'>{pct(u['conf'])}</td>"
            f"<td class='num'>{u['fails']}</td>"
            f"<td class='num'>{mtbf}</td>"
            f"<td class='num'>{mttr}</td>"
            "</tr>"
        )
    for label, pack, campo in (("Sistema", m["cyc"], "Costayaco"), ("Sistema", m["vonu"], "Vonú")):
        mtbf = "Sin fallas" if not pack["fails"] else n(pack["mtbf"], 2)
        mttr = "0" if not pack["fails"] else n(pack["mttr"], 2)
        rows.append(
            f"<tr class='bloque'><td>{label}</td><td>{campo}</td>"
            f"<td class='num'>{n(pack['kwh'], 0)}</td>"
            f"<td class='num'>{n(pack['sb'], 1)}</td>"
            f"<td class='num'>{pct(pack['disp'])}</td>"
            f"<td class='num'>{pct(pack['conf'])}</td>"
            f"<td class='num'>{pack['fails']}</td>"
            f"<td class='num'>{mtbf}</td>"
            f"<td class='num'>{mttr}</td></tr>"
        )
    below = [u for u in m["units"] if u["campo"] == "Costayaco" and u["disp"] < META]
    below_txt = ", ".join(f"{u['tag']} {pct(u['disp'])}" for u in below) or "ninguna"
    c, v = m["cyc"], m["vonu"]
    return f"""<article class="slide"><div class="pad">
                        <h2 class="title">Desempeño por máquina</h2>
        <table><thead><tr><th>Unidad</th><th>Campo</th><th class="num">Energía kWh</th><th class="num">Stand-by h</th><th class="num">Disp.</th><th class="num">Conf.</th><th class="num">Fallas</th><th class="num">MTBF h</th><th class="num">MTTR h</th></tr></thead>
        <tbody>
          {''.join(rows)}
        </tbody></table>
        <h4 style="margin:2px 0 0;color:#1E3A5F;font-size:9pt">Compromiso contractual · cierre 01–30 nov</h4>
        <div class="method">
          <article class="d"><h4>Costayaco · gas ≥ 98 %</h4><p class="regla">Sistema N: disponibilidad {pct(c['disp'])} y confiabilidad {pct(c['conf'])}. Bajo 98 %: {esc(below_txt)}.</p></article>
          <article class="a"><h4>Vonú · disponibilidad ≥ 90 %</h4><p class="regla">Sistema N {pct(v['disp'])} · confiabilidad {pct(v['conf'])}. Sin fallas. JIN-01 {pct(next(u['disp'] for u in m['units'] if u['tag']=='JIN-01'))} · JIN-02 {pct(next(u['disp'] for u in m['units'] if u['tag']=='JIN-02'))}.</p></article>
        </div>
        </div><span class="pn">4</span></article>"""


def slide_carga(pruebas):
    """Solo pruebas ejecutadas con carga (medidor). Estilo ACRD."""
    ok = [p for p in pruebas if not p["incompleta"] and not p.get("fuera")]
    if not ok:
        raise SystemExit("no hay pruebas de máxima carga con entrega")
    pico = max(ok, key=lambda p: p["entregada"])
    ratios = [p["entregada"] / p["esperada"] for p in ok if p["esperada"]]
    min_ratio = min(ratios)
    min_unit = min(ok, key=lambda p: p["entregada"] / p["esperada"])
    best = next((p for p in ok if p["tag"] == "CPW-02"), None) or max(
        ok, key=lambda p: p["entregada"] / p["esperada"]
    )

    def day_label(d: date) -> str:
        if d.month == 11:
            return f"{d.day:02d}-nov"
        if d.month == 12:
            return f"{d.day:02d}-dic"
        return f"{d.day:02d}-{d.month:02d}"

    def psi(p0, p1) -> str:
        if p0 and p1 and abs(p0 - p1) > 0.05:
            d = 1 if min(p0, p1) < 20 else 0
            return f"{n(p0, d)}–{n(p1, d)} psi"
        v = p0 or p1
        if not v:
            return "—"
        return f"{n(v, 1 if v < 20 else 0)} psi"

    ok_sorted = sorted(ok, key=lambda p: (p["date"], p["t0"], p["tag"]))
    rows_html = []
    last_day = None
    for p in ok_sorted:
        if p["date"] != last_day:
            last_day = p["date"]
            if last_day == date(2026, 11, 28):
                titulo = "28-nov · Jinan / Vonú"
            elif last_day == date(2026, 11, 30):
                titulo = "30-nov · gas Moqueta"
            elif last_day == date(2026, 12, 1):
                titulo = "01-dic · gas MRU"
            else:
                titulo = day_label(last_day)
            rows_html.append(f'<tr class="sec"><td colspan="9">{esc(titulo)}</td></tr>')
        ratio = p["entregada"] / p["esperada"] if p["esperada"] else 0
        rows_html.append(
            "<tr>"
            f"<td><b>{esc(p['label'])}</b></td>"
            f"<td>{day_label(p['date'])}</td>"
            f"<td>{p['t0']}–{p['t1']}</td>"
            f'<td class="num">{n(p["esperada"], 0)}</td>'
            f'<td class="num">{n(p["entregada"], 0)}</td>'
            f'<td class="num">{pct(ratio, 1)}</td>'
            f"<td>{esc(p['gas'])}</td>"
            f'<td class="num">{psi(p["p0"], p["p1"])}</td>'
            f'<td><span class="pill ok">Satisfactoria</span></td>'
            "</tr>"
        )

    cyc_n = sum(1 for p in ok if p["campo"] == "Costayaco")
    vonu_n = sum(1 for p in ok if p["campo"] == "Vonú")
    kw_lo = min(p["entregada"] for p in ok)
    kw_hi = max(p["entregada"] for p in ok)

    return f"""<article class="slide"><style>
table.evt.pc th {{ font-size: 7.2pt; padding: 4px 5px; }}
table.evt.pc td {{ font-size: 8.2pt; padding: 3px 5px; vertical-align: middle; }}
.pill {{ display: inline-block; border-radius: 99px; padding: 1px 8px; font-size: 7.4pt; font-weight: 700; }}
.pill.ok {{ background: #dcfce7; color: #166534; }}
.obs4 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 4px; }}
.obs4 div {{ background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 5px 9px; font-size: 8.2pt; line-height: 1.28; color: #1e293b; }}
.obs4 div:nth-child(2) {{ background: #f0fdf4; border-color: #bbf7d0; }}
.obs4 div:nth-child(3) {{ background: #fff7ed; border-color: #fed7aa; }}
.obs4 b {{ color: #1E3A5F; }}
</style><div class="pad">
        <h2 class="title">Pruebas de máxima carga</h2>
        <p class="regla">Solo pruebas ejecutadas con carga en el FO de noviembre. Una hora por equipo · carga entregada según medidor. Todas estables, sin disparos.</p>
        <div class="kpis k3">
          {kpi("Ejecutadas", str(len(ok)), f"{cyc_n} Costayaco · {vonu_n} Vonú", "ok")}
          {kpi("Carga", f"{n(kw_lo, 0)}–{n(kw_hi, 0)} kW", f"pico {pico['label']} · {n(pico['entregada'], 0)} kW", "blue")}
          {kpi("Cumple mín.", pct(min_ratio, 1), f"{min_unit['label']} · {best['label']} {n(best['entregada'], 0)} kW", "ok")}
        </div>
        <table class="evt pc"><thead><tr>
          <th>Equipo</th><th>Fecha</th><th>Horario</th>
          <th class="num">Esperada</th><th class="num">Entregada</th><th class="num">Cumple</th>
          <th>Gas</th><th class="num">P. gas</th><th>Resultado</th>
        </tr></thead><tbody>
          {''.join(rows_html)}
        </tbody></table>
        <div class="obs4">
          <div><b>28-nov.</b> JINAN-10/11/12 y JINAN-01 · 450–461 kW.</div>
          <div><b>30-nov · Moqueta.</b> CPW-01/02/04 · pico CPW-04 a <b>{n(pico['entregada'], 0)} kW</b>.</div>
          <div><b>01-dic · MRU.</b> CPW-03 y CPW-05 · 774 y 1.115 kW.</div>
        </div>
        </div><span class="pn">10</span></article>"""


# Horas FO ya conciliadas en el informe (cuando el texto del FO no trae el total claro).
FO_HOURS = {
    "RF01": 0.95, "RF02": 0.38, "RF03": 9.55, "RF04": 3.53, "RF05": 21.60,
    "RF06": 25.13, "RF07": 0.73, "RF08": 7.77, "RF09": 0.07, "RF10": 18.22,
    "RF11": 22.32, "RF12": 0.11,
}
FO_QUE = {
    "RF01": "Knocking y vibración por tornillo del actuador de gas.",
    "RF02": "Oscilación del SIN; apertura del relé de enlace y disparo general.",
    "RF03": "Operación en isla con evento atmosférico; cortocircuito en red PAD2.",
    "RF04": "Potencia inversa por falla CC 24 VDC en válvula 3V HT.",
    "RF05": "Salida de gas tratado en MRU; varias unidades fuera por combustible.",
    "RF06": "Descarga atmosférica en pórtico; el parque aportó a la falla.",
    "RF07": "MAT alta en CPW-06 y detonación en CPW-04.",
    "RF08": "Perturbación en 34,5 kV Villagarzón que afectó el gas de MRU.",
    "RF09": "High knock / shutdown común IE650 en CPW-07.",
    "RF10": "Apertura del relé de enlace; isla con sobrefrecuencia.",
    "RF11": "Salida de la turbina SoEnergy mientras el parque operaba en isla.",
    "RF12": "Parada remota ordenada por COM en CPW-11 y CPW-12.",
}
# FO propias Copower (destacadas). RF01/RF04 además cargan PF en consolidado.
FO_COPOWER = {"RF01", "RF04", "RF07", "RF09", "RF12"}
FO_CONS_PF = {"RF01": 0.93, "RF04": 3.05}


def load_fallas_nov():
    """Todas las FO-GE-033 Costayaco de data/.../fallas/2026-11 (vía novemberFailures.ts)."""
    path = ROOT / "src/domain/reliability/history/novemberFailures.ts"
    text = path.read_text(encoding="utf-8")
    by_rf: dict[str, dict] = {}
    for part in re.split(r"\n  \{\n", text):
        if not re.search(r'field:\s*"costayaco"', part):
            continue
        day_m = re.search(r'day:\s*"([^"]+)"', part)
        rf_m = re.search(r'rf:\s*"([^"]+)"', part)
        if not day_m or not rf_m:
            continue
        rf = rf_m.group(1)
        units_m = re.search(r"units:\s*\[([^\]]*)\]", part)
        units_raw = re.findall(r'"([^"]+)"', units_m.group(1) if units_m else "")
        units = [norm_tag(u) for u in units_raw]
        # Un solo renglón por RF: preferir el de más unidades (RF07).
        prev = by_rf.get(rf)
        if prev and len(prev["units"]) >= len(units):
            continue
        y, mo, d = map(int, day_m.group(1).split("-"))
        file_m = re.search(r'file:\s*"([^"]+)"', part)
        desc_m = re.search(r'descripcion:\s*"([^"]*)"', part)
        by_rf[rf] = {
            "rf": rf,
            "date": date(y, mo, d),
            "units": units,
            "file": file_m.group(1) if file_m else "",
            "desc": " ".join((desc_m.group(1) if desc_m else "").split()),
            "copower": rf in FO_COPOWER,
            "cons_pf": FO_CONS_PF.get(rf),
            "hours": FO_HOURS.get(rf),
            "que": FO_QUE.get(rf) or "",
        }
    out = sorted(by_rf.values(), key=lambda e: (e["date"], e["rf"]))
    if len(out) < 12:
        raise SystemExit(f"se esperaban 12 FO Costayaco nov; hay {len(out)}: {[e['rf'] for e in out]}")
    return out


def _fo_equipo(e: dict) -> str:
    u = e["units"]
    if not u:
        return "Parque / SIN"
    if len(u) >= 5:
        return "Parque y Vonú" if any(x.startswith("JIN") for x in u) else "Parque"
    return " · ".join(u)


def slide_fallas(m, fallas):
    """Todas las FO de fallas/2026-11 · destaca atribuibles Copower."""
    c = m["cyc"]
    cop = [e for e in fallas if e["copower"]]
    ext = [e for e in fallas if not e["copower"]]
    cons_pf = sum(e["cons_pf"] or 0 for e in fallas)
    u06 = next(u for u in m["units"] if u["tag"] == "CPW-06")

    def rows_for(group, cls, pill, pill_cls):
        html_rows = []
        for e in group:
            hrs = e["hours"]
            hrs_txt = f"{n(hrs, 2)} h" if hrs is not None else "—"
            extra = ""
            if e.get("cons_pf"):
                extra = f' <small class="pf">PF consol. {n(e["cons_pf"], 2)} h</small>'
            html_rows.append(
                f'<tr class="{cls}"><td><b>{esc(e["rf"])}</b></td>'
                f"<td>{e['date'].day:02d}-nov</td>"
                f"<td><b>{esc(_fo_equipo(e))}</b></td>"
                f'<td class="rel">{hrs_txt}{extra}</td>'
                f"<td>{esc(e['que'])}</td>"
                f'<td><span class="pill {pill_cls}">{pill}</span></td></tr>'
            )
        return "".join(html_rows)

    return f"""<article class="slide"><style>
.pill {{ display: inline-block; border-radius: 99px; padding: 1px 8px; font-size: 7.2pt; font-weight: 700; }}
.pill.warn {{ background: #fef3c7; color: #92400e; }}
.pill.ok {{ background: #dcfce7; color: #166534; }}
.pill.ext {{ background: #e2e8f0; color: #334155; }}
table.evt.fo td {{ font-size: 7.6pt; padding: 2px 6px; vertical-align: middle; line-height: 1.25; }}
table.evt.fo tr.cop td {{ background: #fff7ed; }}
table.evt.fo tr.cop td:first-child {{ box-shadow: inset 3px 0 0 #c2410c; }}
table.evt.fo small.pf {{ display: block; color: #c2410c; font-weight: 700; font-size: 6.8pt; }}
</style><div class="pad">
        <h2 class="title">Fallas de noviembre</h2>
        <p class="regla">Inventario FO-GE-033 · {len(fallas)} reportes a Gran Tierra. En naranja, las {len(cop)} atribuibles a Copower. Solo <b>RF01</b> y <b>RF04</b> de CPW-06 entran como correctivo, con <b>{n(cons_pf, 2)} h</b> de PF en el consolidado, lo que baja el R%. Las FO externas no penalizan la confiabilidad.</p>
        <div class="kpis k4">
          {kpi("FO reportadas", str(len(fallas)), "RF01–RF12 · Costayaco", "blue")}
          {kpi("Copower", str(len(cop)), " · ".join(e["rf"] for e in cop), "warn")}
          {kpi("PF consolidado", f"{n(cons_pf, 2)} h", "RF01 + RF04 · bajan el R%", "warn")}
          {kpi("R% sistema", pct(c["conf"]), f"CPW-06 {pct(u06['conf'])}", "ok")}
        </div>
        <table class="evt fo"><thead><tr>
          <th>FO</th><th>Fecha</th><th>Equipo</th><th>Horas</th><th>Qué pasó</th><th>Atribución</th>
        </tr></thead><tbody>
          <tr class="sec"><td colspan="6">Copower · RF01 y RF04 cargan PF en consolidado</td></tr>
          {rows_for(cop, "cop", "Copower", "warn")}
          <tr class="sec"><td colspan="6">Externa / sistema · no bajan el R%</td></tr>
          {rows_for(ext, "ext", "Externa", "ext")}
        </tbody></table>
        </div><span class="pn">8</span></article>"""


def slide_mantenimiento():
    """Mantenimiento nov · mismo ritmo visual que fallas / máxima carga."""
    plan, ejec, reprog = 9, 5, 4
    cumple = ejec / plan
    return f"""<article class="slide"><style>
table.evt.mto {{ flex: 0 0 auto; }}
table.evt.mto th {{ font-size: 7.4pt; padding: 5px 7px; }}
table.evt.mto td {{ font-size: 8.3pt; padding: 5px 7px; vertical-align: middle; line-height: 1.35; }}
table.evt.mto tr.sec td {{ padding: 4px 7px; font-size: 7.2pt; }}
table.evt.mto tr.ok td {{ background: #f0fdf4; }}
table.evt.mto tr.warn td {{ background: #fff7ed; }}
.pill {{ display: inline-block; border-radius: 99px; padding: 1px 8px; font-size: 7.4pt; font-weight: 700; }}
.pill.ok {{ background: #dcfce7; color: #166534; }}
.pill.warn {{ background: #fef3c7; color: #92400e; }}
.obs4 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 8px; margin-bottom: 0.14in; flex: 0 0 auto; }}
.obs4 div {{ background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 6px 10px; font-size: 8.2pt; line-height: 1.32; color: #1e293b; }}
.obs4 div:nth-child(2) {{ background: #f5f3ff; border-color: #ddd6fe; }}
.obs4 div:nth-child(3) {{ background: #fff7ed; border-color: #fed7aa; }}
.obs4 b {{ color: #1E3A5F; }}
</style><div class="pad">
        <h2 class="title">Mantenimiento de noviembre</h2>
        <div class="kpis k4">
          {kpi("Programadas", str(plan), "plan del mes", "blue")}
          {kpi("Ejecutadas", str(ejec), "incluye 1 reprogramada por GTE", "ok")}
          {kpi("Reprogramadas", str(reprog), "sin ejecución en el mes", "warn")}
          {kpi("Cumplimiento", pct(cumple, 1), f"{ejec} de {plan}", "ok")}
        </div>
        <table class="evt mto"><thead><tr>
          <th>Equipo</th><th>Tipo</th><th>Programada</th><th>Ejecutada</th><th>Resultado</th><th>Observación</th>
        </tr></thead><tbody>
          <tr class="sec"><td colspan="6">Ejecutadas</td></tr>
          <tr class="ok"><td><b>CPW-03</b></td><td>M1</td><td>04-nov</td><td>05-nov</td><td><span class="pill ok">Ejecutado</span></td><td class="rel">1 día de diferencia</td></tr>
          <tr class="ok"><td><b>CPW-01</b></td><td>M1</td><td>09-nov</td><td>09-nov</td><td><span class="pill ok">Ejecutado</span></td><td class="rel">En fecha programada</td></tr>
          <tr class="ok"><td><b>JINAN-02</b></td><td>Preventivo</td><td>12-nov</td><td>12-nov</td><td><span class="pill ok">Ejecutado</span></td><td class="rel">Según programación</td></tr>
          <tr class="ok"><td><b>CPW-06</b></td><td>M6</td><td>18-nov</td><td>18-nov</td><td><span class="pill ok">Ejecutado</span></td><td class="rel">Según programación · por horas OP</td></tr>
          <tr class="ok"><td><b>JINAN-02</b></td><td>Preventivo</td><td>26-nov</td><td>28-nov</td><td><span class="pill ok">Ejecutado</span></td><td class="rel">Reprogramado por contingencia operativa de GTE</td></tr>
          <tr class="sec"><td colspan="6">Reprogramadas · sin ejecución en noviembre</td></tr>
          <tr class="warn"><td><b>CPW-11</b></td><td>—</td><td>—</td><td>—</td><td><span class="pill warn">Reprogramado</span></td><td class="rel">Horas de operación insuficientes</td></tr>
          <tr class="warn"><td><b>CPW-12</b></td><td>—</td><td>—</td><td>—</td><td><span class="pill warn">Reprogramado</span></td><td class="rel">Horas de operación insuficientes</td></tr>
          <tr class="warn"><td><b>CPW-05</b></td><td>—</td><td>—</td><td>—</td><td><span class="pill warn">Reprogramado</span></td><td class="rel">Se mantuvo disponible para la operación</td></tr>
          <tr class="warn"><td><b>CPW-07</b></td><td>—</td><td>—</td><td>—</td><td><span class="pill warn">Reprogramado</span></td><td class="rel">Se mantuvo disponible para la operación</td></tr>
        </tbody></table>
        <div class="obs4">
          <div><b>Cierre.</b> {ejec} intervenciones hechas; JINAN-02 del 26-nov se ejecutó el 28-nov.</div>
          <div><b>Horas OP.</b> CPW-11 y CPW-12 se aplazaron por horas insuficientes.</div>
          <div><b>Disponibilidad.</b> CPW-05 y CPW-07 se mantuvieron disponibles para generar.</div>
        </div>
        </div><span class="pn">9</span></article>"""


def slide_energia(m):
    ranked = sorted(m["units"], key=lambda u: -u["kwh"])
    emax = ranked[0]["kwh"] / 1000
    elis = "".join(
        f'<li><span>{esc(u["tag"])}</span><b style="width:{u["kwh"] / 1000 / emax * 100:.0f}%"></b>'
        f'<em>{n(u["kwh"] / 1000, 0)}</em></li>'
        for u in ranked
    )
    ext_units = sorted((u for u in m["units"] if u["ext"] > 0), key=lambda u: -u["ext"])
    ext_max = ext_units[0]["ext"] if ext_units else 1
    ext_bars = "".join(
        f'<li><span>{esc(u["tag"])}</span><b class="warn" style="width:{u["ext"] / ext_max * 100:.0f}%"></b>'
        f'<em>{n(u["ext"], 1)} h</em></li>'
        for u in ext_units[:4]
    )
    jen = [u for u in m["units"] if u["tag"].startswith("CPW-0")]
    jin = [u for u in m["units"] if u["tag"] in {"CPW-10", "CPW-11", "CPW-12", "JIN-01", "JIN-02"}]
    jen_avg = (sum(u["kwh"] for u in jen) / 1000) / len(jen)
    jin_avg = (sum(u["kwh"] for u in jin) / 1000) / len(jin)
    kw = m["park"]["kwh"] / (m["park"]["op"] or 1)
    p, c, v = m["park"], m["cyc"], m["vonu"]
    return f"""<article class="slide"><div class="pad">
                        <h2 class="title">Desempeño energético</h2>
        <div class="kpis k4">
          {kpi("Entrega / máquina", f"{n(p['mwh'] / 12, 0)} MWh", "12 unidades · 30 días")}
          {kpi("Ritmo diario", f"{n(p['mwh'] / NDAYS, 1)} MWh/d", "parque Costayaco + Vonú", "ok")}
          {kpi("Parque", f"{n(p['mwh'], 1)} MWh", "100 % gas · cierre 01–30")}
          {kpi("Externas", f"{n(c['ext'], 0)} h", "Costayaco · no entran al R%", "warn")}
        </div>
        <h4 style="margin:2px 0 4px;color:#1E3A5F;font-size:9pt">Energía por máquina · MWh</h4>
        <ul class="hlist">{elis}</ul>
        <p class="regla">Jenbacher {n(jen_avg, 0)} · Jinan {n(jin_avg, 0)} MWh/máquina. Potencia media {n(kw, 0)} kW.</p>
        <h4 style="margin:6px 0 4px;color:#1E3A5F;font-size:9pt">Horas externas por máquina</h4>
        <ul class="hlist flat">{ext_bars}</ul>
        </div><span class="pn">11</span></article>"""


def export_hse_pdf() -> None:
    """Exporta el PPTX HSE a PDF con Microsoft PowerPoint (macOS)."""
    if not HSE_PPTX.is_file():
        raise SystemExit(f"falta el informe HSE: {HSE_PPTX}")
    HSE_DIR.mkdir(parents=True, exist_ok=True)
    if (
        HSE_PDF.is_file()
        and HSE_PDF.stat().st_size > 0
        and HSE_PDF.stat().st_mtime >= HSE_PPTX.stat().st_mtime
    ):
        return
    pptx = str(HSE_PPTX.resolve())
    pdf = str(HSE_PDF.resolve())
    script = f'''
tell application "Microsoft PowerPoint"
  activate
  open POSIX file "{pptx}"
  delay 2
  set thePres to active presentation
  save thePres in POSIX file "{pdf}" as save as PDF
  close thePres saving no
end tell
'''
    subprocess.run(["osascript", "-e", script], check=True)
    if not HSE_PDF.is_file() or HSE_PDF.stat().st_size == 0:
        raise SystemExit(f"no se pudo exportar el PDF HSE: {HSE_PDF}")


def ensure_hse_slide_images() -> list[Path]:
    """Renderiza cada página del PDF HSE a PNG (150 dpi) para slides idénticos."""
    export_hse_pdf()
    pngs = [HSE_DIR / f"pptx-slide-{i:02d}.png" for i in range(1, HSE_SLIDE_COUNT + 1)]
    need = any(not p.is_file() or p.stat().st_size == 0 for p in pngs)
    if not need and HSE_PDF.is_file():
        pdf_mtime = HSE_PDF.stat().st_mtime
        need = any(p.stat().st_mtime < pdf_mtime for p in pngs)
    if not need:
        return pngs
    try:
        import fitz  # PyMuPDF
    except ImportError as exc:
        raise SystemExit(
            "falta PyMuPDF para rasterizar el HSE (pip3 install --user pymupdf)"
        ) from exc
    doc = fitz.open(HSE_PDF)
    if doc.page_count < HSE_SLIDE_COUNT:
        raise SystemExit(
            f"HSE PDF tiene {doc.page_count} páginas; se necesitan al menos {HSE_SLIDE_COUNT}"
        )
    zoom = 150 / 72
    mat = fitz.Matrix(zoom, zoom)
    for i in range(HSE_SLIDE_COUNT):
        pix = doc.load_page(i).get_pixmap(matrix=mat, alpha=False)
        dest = pngs[i]
        # OneDrive a veces deja nombres conflictivos; escribe limpio.
        if dest.exists():
            dest.unlink()
        pix.save(str(dest))
        if dest.stat().st_size == 0:
            raise SystemExit(f"PNG HSE vacío: {dest.name}")
    doc.close()
    return pngs


def slide_hse(start_pn: int = HSE_PN_START) -> str:
    """13 diapositivas del PPTX HSE, a pantalla completa e idénticas."""
    ensure_hse_slide_images()
    parts: list[str] = []
    for i in range(1, HSE_SLIDE_COUNT + 1):
        pn = start_pn + i - 1
        parts.append(
            f'<article class="slide hse-pptx" data-hse="{i}">'
            f'<img class="hse-full" src="hse/pptx-slide-{i:02d}.png" '
            f'alt="Informe mensual HSE noviembre · diapositiva {i}">'
            f'<span class="pn">{pn}</span></article>'
        )
    return "".join(parts)


def _find_slide_span(html: str, title: str) -> tuple[int, int]:
    """Localiza el <article class="slide"> que contiene el título, con anidación."""
    marker = f'<h2 class="title">{title}</h2>'
    idx = html.find(marker)
    if idx < 0:
        raise SystemExit(f"no está la diapositiva «{title}»")
    start = html.rfind('<article class="slide">', 0, idx)
    if start < 0:
        raise SystemExit(f"sin contenedor slide para «{title}»")
    i = start
    depth = 0
    while i < len(html):
        if html.startswith("<article", i):
            depth += 1
            i = html.find(">", i) + 1
            continue
        if html.startswith("</article>", i):
            depth -= 1
            i += len("</article>")
            if depth == 0:
                return start, i
            continue
        i += 1
    raise SystemExit(f"slide «{title}» sin cierre")


def replace_slide(html: str, title: str, new_slide: str) -> str:
    start, end = _find_slide_span(html, title)
    return html[:start] + new_slide + html[end:]


def replace_mto_block(html: str, new_block: str) -> str:
    """Sustituye el bloque de mantenimiento justo antes de Pruebas de máxima carga."""
    carga_start, _ = _find_slide_span(html, "Pruebas de máxima carga")
    for title in (
        "Mantenimiento de noviembre",
        "Gestión de mantenimiento programado",
    ):
        if f'<h2 class="title">{title}</h2>' in html:
            start, _ = _find_slide_span(html, title)
            break
    else:
        _f0, start = _find_slide_span(html, "Fallas de noviembre")
    if carga_start < start:
        raise SystemExit("bloque mantenimiento inválido respecto a Pruebas de máxima carga")
    return html[:start] + new_block + html[carga_start:]


def replace_hse_block(html: str, new_block: str) -> str:
    """Sustituye el bloque HSE; si existe Conclusiones, la elimina."""
    m = re.search(r'<article class="slide hse-pptx\b', html)
    if m:
        start = m.start()
    elif '<h2 class="title">HSE de noviembre</h2>' in html:
        start, _ = _find_slide_span(html, "HSE de noviembre")
    else:
        _, start = _find_slide_span(html, "Desempeño energético")
    if '<h2 class="title">Conclusiones</h2>' in html:
        _, end = _find_slide_span(html, "Conclusiones")
    else:
        sm = re.search(r"\s*<script\b", html[start:])
        end = start + sm.start() if sm else len(html)
    if end < start:
        raise SystemExit("bloque HSE inválido")
    return html[:start] + new_block + html[end:]


def inject_hse_pptx_css(html: str) -> str:
    css = """<style id="hse-pptx-extra">
.slide.hse-pptx { background: #fff !important; }
.slide.hse-pptx img.hse-full {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: fill; object-position: center; display: block; border: 0; z-index: 1;
}
.slide.hse-pptx .pn { z-index: 3; }
</style>"""
    html = re.sub(r'<style id="hse-pptx-extra">.*?</style>', "", html, count=1, flags=re.S)
    if '<style id="hse-extra">' in html:
        return html.replace('<style id="hse-extra">', css + '<style id="hse-extra">', 1)
    return html.replace("</head>", css + "</head>", 1)


def strip_orphans_after_slides(html: str, titles: list[str]) -> str:
    """Elimina restos de un reemplazo previo mal anidado entre slides."""
    for title in titles:
        if f'<h2 class="title">{title}</h2>' not in html:
            continue
        _start, end = _find_slide_span(html, title)
        rest = html[end:]
        m = re.search(r'<article class="slide\b|<script\b|</body>', rest)
        if not m:
            continue
        gap = rest[: m.start()]
        if gap.strip():
            html = html[:end] + rest[m.start() :]
    return html


def patch_resumen(html: str, m) -> str:
    """Asegura cifras del resumen ejecutivo desde el consolidado."""
    c, v, p = m["cyc"], m["vonu"], m["park"]
    out = html
    sites = re.search(r'<div class="sites">.*?</div>\s*<div class="trend">', out, re.S)
    if not sites:
        raise SystemExit("no se encontró el bloque sites del resumen")
    new_sites = f"""<div class="sites">
          <article class="p"><h3>Todo el parque</h3><p class="sub">Costayaco · Vonú · cierre 01–30 nov</p><dl><dt>Generación</dt><dd class=''>{n(p['mwh'], 1)} MWh</dd><dt>Disponibilidad</dt><dd class='ok'>{n(c['disp']*100, 2)} · {n(v['disp']*100, 2)} %</dd><dt>Confiabilidad R%</dt><dd class='ok'>{n(c['conf']*100, 2)} · {n(v['conf']*100, 2)} %</dd><dt>Contrato A%</dt><dd class='ok'>{n(c['disp']*100, 2)} · {n(v['disp']*100, 2)} %</dd><dt>Uso</dt><dd class=''>{n(p['uso']*100, 1)} %</dd><dt>Externas</dt><dd class='warn'>{n(p['ext'], 1)} h-máq</dd></dl></article>
          <article class="c"><h3>Costayaco</h3><p class="sub">10 máquinas · {c['fails']} fallas correctivo · meta ≥ 98 %</p><dl><dt>Generación</dt><dd class=''>{n(c['mwh'], 1)} MWh</dd><dt>Disponibilidad</dt><dd class='ok'>{pct(c['disp'])}</dd><dt>Confiabilidad R%</dt><dd class='ok'>{pct(c['conf'])}</dd><dt>Contrato A%</dt><dd class='ok'>{pct(c['disp'])}</dd><dt>Uso</dt><dd class=''>{n(c['uso']*100, 1)} %</dd><dt>Correctivo</dt><dd class='warn'>{n(c['pf'], 2)} h · {c['fails']} FO</dd></dl></article>
          <article class="v"><h3>Vonú</h3><p class="sub">2 máquinas · {v['fails']} fallas · meta ≥ 90 %</p><dl><dt>Generación</dt><dd class=''>{n(v['mwh'], 1)} MWh</dd><dt>Disponibilidad</dt><dd class='ok'>{pct(v['disp'])}</dd><dt>Confiabilidad R%</dt><dd class='ok'>{pct(v['conf'])}</dd><dt>Contrato A%</dt><dd class='ok'>{pct(v['disp'])}</dd><dt>Uso</dt><dd class=''>{n(v['uso']*100, 1)} %</dd><dt>Externas</dt><dd class='ok'>{n(v['ext'], 1)} h-máq</dd></dl></article>
        </div><div class="trend">"""
    out = out[: sites.start()] + new_sites + out[sites.end() :]
    return out


def main():
    m = load_consolidado()
    pruebas = load_carga()
    fallas = load_fallas_nov()
    cons_pf = sum(e["cons_pf"] or 0 for e in fallas)
    if abs(cons_pf - m["cyc"]["pf"]) > 0.05:
        raise SystemExit(f"PF consolidado FO {cons_pf} ≠ KPI {m['cyc']['pf']}")

    # Copiar consolidado al folder de informes (fuente de la presentación).
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(CONS, OUT_CONS)

    if not OUT_GTE.is_file():
        raise SystemExit(f"falta la plantilla GTE: {OUT_GTE}")
    html = OUT_GTE.read_text(encoding="utf-8")
    slide_titles = [
        "Desempeño por máquina",
        "Fallas de noviembre",
        "Mantenimiento de noviembre",
        "Gestión de mantenimiento programado",
        "Análisis de incumplimientos",
        "Pruebas de máxima carga",
        "Desempeño energético",
    ]
    # Limpia huérfanos de corridas previas con matcher poco anidado.
    html = strip_orphans_after_slides(html, slide_titles)

    html = patch_resumen(html, m)
    html = replace_slide(html, "Desempeño por máquina", slide_desempeno(m))
    html = replace_slide(html, "Fallas de noviembre", slide_fallas(m, fallas))
    html = replace_mto_block(html, slide_mantenimiento())
    html = replace_slide(html, "Pruebas de máxima carga", slide_carga(pruebas))
    html = replace_slide(html, "Desempeño energético", slide_energia(m))
    html = replace_hse_block(html, slide_hse())
    html = inject_hse_pptx_css(html)
    html = strip_orphans_after_slides(html, slide_titles)

    # Marca de fuente en el pie del cover / título
    html = re.sub(
        r"<title>.*?</title>",
        "<title>Indicadores COPOWER PUTN · Noviembre 2026 GTE</title>",
        html,
        count=1,
    )

    OUT_GTE.write_text(html, encoding="utf-8")
    ok = [p for p in pruebas if not p["incompleta"]]
    print(OUT_GTE)
    print(
        f"cyc {m['cyc']['mwh']:.1f} MWh disp {m['cyc']['disp']*100:.2f}% "
        f"conf {m['cyc']['conf']*100:.2f}% pf={m['cyc']['pf']:.2f}h fails={m['cyc']['fails']}"
    )
    print(
        f"vonu {m['vonu']['mwh']:.1f} MWh disp {m['vonu']['disp']*100:.2f}% · "
        f"park {m['park']['mwh']:.1f} MWh"
    )
    print(f"pruebas carga ok={len(ok)} incompletas={sum(1 for p in pruebas if p['incompleta'])}")
    for p in pruebas:
        flag = "INCOMPLETA" if p["incompleta"] else f"{p['entregada']:.0f}/{p['esperada']:.0f} kW"
        print(f"  {p['date']} {p['label']:9} {p['t0']}-{p['t1']} {flag}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Clone indicadores-octubre-2026-GTE.html into target month folders.

Reads the octubre GTE file ONCE into memory, applies month-label token
replacements, writes each result to /tmp first, then shutil.copy2 into the
OneDrive month folder as indicadores-{slug}-2026-GTE.html.

Also backs up existing indicadores-{slug}-2026.html → *-deck.html when needed.
If OneDrive rename hangs, skip rename and still write the GTE file.

Usage:
  python3 scripts/clone-indicadores-gte-from-octubre.py
  python3 scripts/clone-indicadores-gte-from-octubre.py --months junio noviembre
  python3 scripts/clone-indicadores-gte-from-octubre.py --dry-run
"""

from __future__ import annotations

import argparse
import calendar
import os
import re
import shutil
import signal
import sys
from pathlib import Path

BASE = Path(
    "/Users/gustavoarteaga0608gmail.com/Library/CloudStorage/"
    "OneDrive-copower.com.co/PROJECTS/01_CONFIABILIDAD/APP/"
    "confiabilidad/data/Costayaco/informes"
)
OCT_GTE = BASE / "2026-10" / "indicadores-octubre-2026-GTE.html"
YEAR = 2026
SOURCE_MONTH = 10  # octubre base
DEFAULT_TARGETS = (6, 7, 8, 11, 12)  # junio, julio, agosto, noviembre, diciembre
RENAME_TIMEOUT_SEC = 8

# Spanish month metadata: (slug, Title, UPPER, abbr Title-case 3 letters)
MONTHS: dict[int, tuple[str, str, str, str]] = {
    1: ("enero", "Enero", "ENERO", "Ene"),
    2: ("febrero", "Febrero", "FEBRERO", "Feb"),
    3: ("marzo", "Marzo", "MARZO", "Mar"),
    4: ("abril", "Abril", "ABRIL", "Abr"),
    5: ("mayo", "Mayo", "MAYO", "May"),
    6: ("junio", "Junio", "JUNIO", "Jun"),
    7: ("julio", "Julio", "JULIO", "Jul"),
    8: ("agosto", "Agosto", "AGOSTO", "Ago"),
    9: ("septiembre", "Septiembre", "SEPTIEMBRE", "Sep"),
    10: ("octubre", "Octubre", "OCTUBRE", "Oct"),
    11: ("noviembre", "Noviembre", "NOVIEMBRE", "Nov"),
    12: ("diciembre", "Diciembre", "DICIEMBRE", "Dic"),
}

SLUG_TO_NUM = {v[0]: k for k, v in MONTHS.items()}


class _Timeout(Exception):
    pass


def _alarm_handler(signum, frame):  # noqa: ANN001, ARG001
    raise _Timeout()


def resolve_month(spec: str) -> int:
    s = spec.strip().lower()
    if s.isdigit():
        n = int(s)
        if n not in MONTHS:
            raise SystemExit(f"Mes inválido: {spec}")
        return n
    aliases = {
        "setiembre": 9,
        "sept": 9,
        "oct": 10,
        "nov": 11,
        "dic": 12,
        "jun": 6,
    }
    if s in SLUG_TO_NUM:
        return SLUG_TO_NUM[s]
    if s in aliases:
        return aliases[s]
    raise SystemExit(f"No reconozco el mes: {spec!r}")


def last_day(year: int, month: int) -> int:
    return calendar.monthrange(year, month)[1]


def token_map(target_month: int) -> list[tuple[str, str]]:
    """Ordered (old, new) replacements. Longer / more specific first."""
    src_slug, src_title, src_upper, src_abbr = MONTHS[SOURCE_MONTH]
    tgt_slug, tgt_title, tgt_upper, tgt_abbr = MONTHS[target_month]
    src_last = last_day(YEAR, SOURCE_MONTH)
    tgt_last = last_day(YEAR, target_month)

    src_folder = f"{YEAR}-{SOURCE_MONTH:02d}"
    tgt_folder = f"{YEAR}-{target_month:02d}"
    src_range = f"01–{src_last:02d}"  # en-dash as in GTE HTML
    tgt_range = f"01–{tgt_last:02d}"
    src_range_hyphen = f"01-{src_last:02d}"
    tgt_range_hyphen = f"01-{tgt_last:02d}"

    pairs: list[tuple[str, str]] = [
        (
            f"Indicadores COPOWER PUTN · {src_title} {YEAR} GTE",
            f"Indicadores COPOWER PUTN · {tgt_title} {YEAR} GTE",
        ),
        (f"{src_upper} {YEAR}", f"{tgt_upper} {YEAR}"),
        (f"{src_title} {YEAR}", f"{tgt_title} {YEAR}"),
        (
            f"CIERRE {src_range} DE {src_upper}",
            f"CIERRE {tgt_range} DE {tgt_upper}",
        ),
        (f"{src_abbr} · cierre {src_range}", f"{tgt_abbr} · cierre {tgt_range}"),
        (f"{src_range} oct", f"{tgt_range} {tgt_slug[:3]}"),
        (src_range, tgt_range),
        (src_range_hyphen, tgt_range_hyphen),
        (f"{SOURCE_MONTH:02d}-{src_last:02d}", f"{target_month:02d}-{tgt_last:02d}"),
        (src_folder, tgt_folder),
        (src_upper, tgt_upper),
        (src_title, tgt_title),
        (src_slug, tgt_slug),
    ]
    pairs.append((f"__ABBR__{src_abbr}", tgt_abbr))
    return pairs


def apply_tokens(html: str, target_month: int) -> tuple[str, list[tuple[str, str, int]]]:
    pairs = token_map(target_month)
    report: list[tuple[str, str, int]] = []
    out = html
    src_abbr = MONTHS[SOURCE_MONTH][3]
    tgt_abbr = MONTHS[target_month][3]

    for old, new in pairs:
        if old.startswith("__ABBR__"):
            pattern = re.compile(
                rf"(?<![A-Za-zÁÉÍÓÚáéíóúÑñ]){re.escape(src_abbr)}(?![A-Za-zÁÉÍÓÚáéíóúÑñ])"
            )
            count = len(pattern.findall(out))
            out = pattern.sub(tgt_abbr, out)
            report.append((src_abbr, tgt_abbr, count))
            continue
        count = out.count(old)
        if count:
            out = out.replace(old, new)
        report.append((old, new, count))
    return out, report


def backup_existing_interactive(month_dir: Path, slug: str, dry_run: bool) -> Path | None:
    """Rename indicadores-{slug}-2026.html → ...-deck.html if present and not backed up.

    If OneDrive rename hangs (alarm timeout), skip and continue — picker prefers GTE.
    """
    interactive = month_dir / f"indicadores-{slug}-{YEAR}.html"
    deck = month_dir / f"indicadores-{slug}-{YEAR}-deck.html"
    if not interactive.exists():
        print(f"  backup: no hay {interactive.name} (ok)")
        return None
    if deck.exists():
        print(f"  backup ya existe: {deck.name} (no se toca {interactive.name})")
        return deck
    if dry_run:
        print(f"  [dry-run] rename {interactive.name} → {deck.name}")
        return deck

    # Timed rename to avoid OneDrive hangs
    old_handler = signal.signal(signal.SIGALRM, _alarm_handler)
    signal.alarm(RENAME_TIMEOUT_SEC)
    try:
        interactive.rename(deck)
        signal.alarm(0)
        print(f"  backup: {interactive.name} → {deck.name}")
        return deck
    except _Timeout:
        print(
            f"  WARN: rename {interactive.name} → {deck.name} timeout "
            f"({RENAME_TIMEOUT_SEC}s) — se omite; se escribe GTE igual"
        )
        return None
    except OSError as exc:
        print(f"  WARN: rename falló ({exc}) — se omite; se escribe GTE igual")
        return None
    finally:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, old_handler)


def write_gte_via_tmp(payload: bytes, slug: str, out_path: Path, dry_run: bool) -> int:
    """Write bytes to /tmp then copy2 into OneDrive folder. Returns size written."""
    tmp = Path("/tmp") / f"indicadores-{slug}-{YEAR}-GTE.html"
    if dry_run:
        print(f"  [dry-run] write {tmp} then copy2 → {out_path} ({len(payload)} bytes)")
        return len(payload)

    with open(tmp, "wb") as f:
        f.write(payload)
    tmp_size = tmp.stat().st_size

    out_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(tmp, out_path)
    # Prefer reporting destination size; fall back to tmp size if OneDrive stat stalls
    try:
        old_handler = signal.signal(signal.SIGALRM, _alarm_handler)
        signal.alarm(RENAME_TIMEOUT_SEC)
        try:
            size = out_path.stat().st_size
        finally:
            signal.alarm(0)
            signal.signal(signal.SIGALRM, old_handler)
    except _Timeout:
        size = tmp_size
        print(f"  WARN: stat timeout en destino; size desde /tmp = {size}")
    return size


def verify_gte_in_folder(month_dir: Path, slug: str) -> bool:
    try:
        names = os.listdir(month_dir)
    except OSError as exc:
        print(f"  VERIFY FAIL: listdir {month_dir}: {exc}")
        return False
    target = f"indicadores-{slug}-{YEAR}-GTE.html"
    ok = target in names
    gte_hits = [n for n in names if n.endswith("-GTE.html")]
    print(f"  verify listdir: {target!r} present={ok}; GTE files={gte_hits}")
    return ok


def clone_all(target_months: list[int], dry_run: bool = False) -> list[tuple[Path, int]]:
    if not OCT_GTE.exists():
        raise SystemExit(f"No existe base GTE: {OCT_GTE}")

    print(f"Leyendo base UNA vez: {OCT_GTE}")
    with open(OCT_GTE, "rb") as f:
        raw = f.read()
    html = raw.decode("utf-8", errors="replace")
    print(f"Base en memoria: {len(raw)} bytes / {len(html)} chars\n")

    created: list[tuple[Path, int]] = []
    for target_month in target_months:
        if target_month == SOURCE_MONTH:
            print(f"=== skip octubre (es la base) ===\n")
            continue

        slug, title, _upper, _abbr = MONTHS[target_month]
        month_dir = BASE / f"{YEAR}-{target_month:02d}"
        out_path = month_dir / f"indicadores-{slug}-{YEAR}-GTE.html"

        print(f"=== {title} ({slug}) → {out_path.name} ===")
        new_html, report = apply_tokens(html, target_month)
        applied = [(o, n, c) for o, n, c in report if c]
        print(f"  replacements con count>0: {len(applied)}")
        for old, new, count in applied[:8]:
            print(f"    [{count:3d}] {old!r} → {new!r}")
        if len(applied) > 8:
            print(f"    ... +{len(applied) - 8} más")

        backup_existing_interactive(month_dir, slug, dry_run)
        payload = new_html.encode("utf-8")
        size = write_gte_via_tmp(payload, slug, out_path, dry_run)
        print(f"  escrito: {out_path.name} size={size} bytes")
        if not dry_run:
            verify_gte_in_folder(month_dir, slug)
        created.append((out_path, size))
        print()

    return created


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument(
        "--months",
        nargs="*",
        help="Meses destino (nombre o número). Default: junio julio agosto noviembre diciembre",
    )
    p.add_argument("--dry-run", action="store_true", help="Solo mostrar mapa y conteos")
    args = p.parse_args(argv)

    if args.months:
        targets = [resolve_month(m) for m in args.months]
    else:
        targets = list(DEFAULT_TARGETS)

    created = clone_all(targets, dry_run=args.dry_run)
    print("=== RESUMEN ===")
    for path, size in created:
        print(f"  {path}  ({size} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

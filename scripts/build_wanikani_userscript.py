#!/usr/bin/env python3
"""Bundle Kotoba's handwriting grid into an installable userscript."""

from pathlib import Path


root = Path(__file__).resolve().parents[1]
engine = (root / "dist" / "kanji-strokes.js").read_text(encoding="utf-8")
source = (root / "scripts" / "wanikani-writing.js").read_text(encoding="utf-8")
header, end, adapter = source.partition("// ==/UserScript==")
if not end:
    raise ValueError("The userscript metadata block is missing.")
output = root / "dist" / "wanikani-writing.user.js"
output.write_text(f"{header}{end}\n\n(() => {{\n{engine}\n{adapter.strip()}\n}})();\n", encoding="utf-8")

#!/usr/bin/env python3
"""Regenerate data/catalog.js from 健身房器械清单.json.

Edit 健身房器械清单.json first, then run this script from the gym folder:
    python3 scripts/build_catalog.py
"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "健身房器械清单.json"
TARGET = ROOT / "data" / "catalog.js"

data = json.loads(SOURCE.read_text(encoding="utf-8"))
items = data["equipment"]
TARGET.parent.mkdir(parents=True, exist_ok=True)
TARGET.write_text(
    "// 由 健身房器械清单.json 生成；改完清单后重新运行 scripts/build_catalog.py\n"
    "window.OFFLINE_ITEMS="
    + json.dumps(items, ensure_ascii=False, separators=(",", ":"))
    + ";\n",
    encoding="utf-8",
)
print(f"wrote {TARGET.relative_to(ROOT)} ({len(items)} items)")

"""Patch data/items.ts icons (and a few renamed display names) from set17-items.json."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ITEMS_JSON = Path(__file__).with_name("set17-items.json")
ITEMS_TS = ROOT / "data" / "items.ts"

NAME_OVERRIDES = {
    "statikk_shiv": "Gậy Hư Không (Void Staff)",
    "redemption": "Diện Mạo Tinh Linh",
}


def main() -> None:
    mapping = json.loads(ITEMS_JSON.read_text(encoding="utf-8"))
    text = ITEMS_TS.read_text(encoding="utf-8")

    for item_id, info in mapping.items():
        icon = info["icon"].replace("'", "\\'")
        pattern = re.compile(
            rf"(id:\s*'{re.escape(item_id)}',\s*\n\s*name:\s*)'(?:[^']*)'(\s*,\s*\n\s*icon:\s*)'(?:[^']*)'",
            re.MULTILINE,
        )
        name = NAME_OVERRIDES.get(item_id)
        if name:
            repl_name = name.replace("'", "\\'")
            text, n = pattern.subn(rf"\1'{repl_name}'\2'{icon}'", text, count=1)
        else:
            # keep existing Vietnamese name, only swap icon
            pattern_icon_only = re.compile(
                rf"(id:\s*'{re.escape(item_id)}',[\s\S]*?icon:\s*)'(?:[^']*)'",
                re.MULTILINE,
            )
            text, n = pattern_icon_only.subn(rf"\1'{icon}'", text, count=1)
        if n != 1:
            print(f"WARN not patched: {item_id}")
        else:
            print(f"OK {item_id}")

    ITEMS_TS.write_text(text, encoding="utf-8")
    print(f"Wrote {ITEMS_TS}")


if __name__ == "__main__":
    main()

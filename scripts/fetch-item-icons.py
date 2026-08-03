"""Map local item ids to CommunityDragon icon URLs from tftitems.json."""
from __future__ import annotations

import json
import re
import urllib.request
from pathlib import Path

URL = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftitems.json"
OUT = Path(__file__).with_name("set17-items.json")

# local id -> keywords to match against name_id / apiName / icon filename
LOCAL_ITEMS = {
    "bf_sword": ["bfsword", "bf_sword", "sword"],
    "recurve_bow": ["recurvebow", "recurve_bow", "bow"],
    "needlessly_large_rod": ["needlesslylargerod", "nlr", "rod"],
    "tear_of_the_goddess": ["tearofthegoddess", "tear"],
    "chain_vest": ["chainvest", "chain_vest"],
    "negatron_cloak": ["negatroncloak", "negatron"],
    "giant_belt": ["giantbelt", "giant_belt"],
    "sparring_gloves": ["sparringgloves", "gloves"],
    "spatula": ["spatula"],
    "infinity_edge": ["infinityedge"],
    "giant_slayer": ["giantslayer"],
    "bloodthirster": ["bloodthirster"],
    "deathblade": ["deathblade"],
    "guinsoos_rageblade": ["guinsoosrageblade", "rageblade"],
    "last_whisper": ["lastwhisper"],
    "titan_resolve": ["titansresolve", "titanresolve"],
    "spear_of_shojin": ["spearofshojin", "shojin"],
    "jeweled_gauntlet": ["jeweledgauntlet"],
    "rabadons_deathcap": ["rabadonsdeathcap", "rabadon"],
    "archangels_staff": ["archangelsstaff", "archangel"],
    "blue_buff": ["bluebuff"],
    "morellonomicon": ["morellonomicon", "morello"],
    "statikk_shiv": ["statikkshiv", "statikk"],
    "warmogs_armor": ["warmogsarmor", "warmog"],
    "bramble_vest": ["bramblevest"],
    "dragons_claw": ["dragonsclaw", "dragonclaw"],
    "gargoyle_stoneplate": ["gargoylestoneplate", "gargoyle"],
    "sunfire_cape": ["sunfirecape"],
    "redemption": ["redemption"],
    "crownguard": ["crownguard"],
    "hextech_gunblade": ["hextechgunblade", "gunblade"],
    "hand_of_justice": ["handofjustice"],
    "thiefs_gloves": ["thiefsgloves", "thievesgloves"],
    "quicksilver": ["quicksilver"],
    "edge_of_night": ["edgeofnight"],
}


def load():
    req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 TFT-Best-Suggestion"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def normalize(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def icon_to_cdn(icon_path: str) -> str:
    # /lol-game-data/assets/ASSETS/Maps/TFT/Icons/Items/Hexcore/BFSword.png
    # -> https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/bfsword.png
    rel = icon_path.split("/ASSETS/", 1)[-1] if "/ASSETS/" in icon_path else icon_path
    rel = rel.replace("\\", "/")
    # strip leading ASSETS/Maps style
    if rel.lower().startswith("maps/"):
        pass
    elif "Maps/" in icon_path or "maps/" in icon_path:
        idx = icon_path.lower().find("maps/")
        rel = icon_path[idx:]
    parts = rel.split("/")
    # lowercase path for cdragon raw
    lower_parts = [p.lower() if i < len(parts) - 1 else p for i, p in enumerate(parts)]
    # filename often lowercased on cdragon
    lower_parts[-1] = parts[-1].lower()
    return "https://raw.communitydragon.org/latest/game/assets/" + "/".join(lower_parts)


def main():
    data = load()
    # support list or dict
    items = data if isinstance(data, list) else list(data.values())

    # Build searchable records
    records = []
    for it in items:
        name_id = str(it.get("nameId") or it.get("name_id") or it.get("apiName") or it.get("name") or "")
        icon = str(it.get("squareIconPath") or it.get("iconPath") or it.get("icon_path") or "")
        display = str(it.get("name") or it.get("display_name") or name_id)
        if not icon:
            continue
        records.append(
            {
                "name_id": name_id,
                "display": display,
                "icon_path": icon,
                "norm": normalize(name_id + " " + display + " " + icon),
            }
        )

    print(f"Loaded {len(records)} items with icons")
    if records:
        print("sample:", records[0])

    mapping = {}
    for local_id, keys in LOCAL_ITEMS.items():
        best = None
        # Prefer exact TFT_Item_NameId style matches
        for rec in records:
            n = rec["norm"]
            nid = normalize(rec["name_id"])
            # strong match: tftitem + keyword
            for k in keys:
                kn = normalize(k)
                if nid == f"tftitem{kn}" or nid.endswith(kn) and "tftitem" in nid:
                    # skip radiant/ornn/artifact if possible
                    if any(x in nid for x in ["radiant", "ornn", "artifact", "support", "emblem"]):
                        continue
                    best = rec
                    break
            if best:
                break
        if not best:
            for rec in records:
                n = rec["norm"]
                if any(normalize(k) in n for k in keys) and "radiant" not in n and "ornn" not in n:
                    best = rec
                    break
        if best:
            mapping[local_id] = {
                "name_id": best["name_id"],
                "display": best["display"],
                "icon": icon_to_cdn(best["icon_path"]),
                "icon_path_raw": best["icon_path"],
            }
        else:
            print("MISS", local_id)

    OUT.write_text(json.dumps(mapping, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {OUT} ({len(mapping)}/{len(LOCAL_ITEMS)})")


if __name__ == "__main__":
    main()

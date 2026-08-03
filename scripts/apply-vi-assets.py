"""Apply Vietnamese trait names/icons and Set 17 champion portraits."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRAITS_JSON = Path(__file__).with_name("set17-traits.json")
TRAITS_TS = ROOT / "data" / "traits.ts"
CHAMPS_TS = ROOT / "data" / "champions.ts"

ASSET_KEYS = {
    "aatrox": "tft17_aatrox",
    "briar": "tft17_briar",
    "caitlyn": "tft17_caitlyn",
    "chogath": "tft17_chogath",
    "ezreal": "tft17_ezreal",
    "leona": "tft17_leona",
    "lissandra": "tft17_lissandra",
    "nasus": "tft17_nasus",
    "poppy": "tft17_poppy",
    "reksai": "tft17_reksai",
    "talon": "tft17_talon",
    "teemo": "tft17_teemo",
    "twisted_fate": "tft17_twistedfate",
    "veigar": "tft17_veigar",
    "akali": "tft17_akali",
    "belveth": "tft17_belveth",
    "gnar": "tft17_gnar",
    "gragas": "tft17_gragas",
    "gwen": "tft17_gwen",
    "jax": "tft17_jax",
    "jinx": "tft17_jinx",
    "meepsie": "tft17_ivernminion",
    "milio": "tft17_milio",
    "mordekaiser": "tft17_mordekaiser",
    "pantheon": "tft17_pantheon",
    "pyke": "tft17_pyke",
    "zoe": "tft17_zoe",
    "aurora": "tft17_aurora",
    "diana": "tft17_diana",
    "illaoi": "tft17_illaoi",
    "kaisa": "tft17_kaisa",
    "lulu": "tft17_lulu",
    "maokai": "tft17_maokai",
    "miss_fortune": "tft17_missfortune",
    "ornn": "tft17_ornn",
    "rhaast": "tft17_rhaast",
    "samira": "tft17_samira",
    "urgot": "tft17_urgot",
    "viktor": "tft17_viktor",
    "aurelion_sol": "tft17_aurelionsol",
    "corki": "tft17_corki",
    "karma": "tft17_karma",
    "kindred": "tft17_kindred",
    "leblanc": "tft17_leblanc",
    "master_yi": "tft17_masteryi",
    "nami": "tft17_nami",
    "nunu": "tft17_nunu",
    "riven": "tft17_riven",
    "tahm_kench": "tft17_tahmkench",
    "xayah": "tft17_xayah",
    "morgana": "tft17_morgana",
    "bard": "tft17_bard",
    "blitzcrank": "tft17_blitzcrank",
    "fiora": "tft17_fiora",
    "graves": "tft17_graves",
    "jhin": "tft17_jhin",
    "shen": "tft17_shen",
    "sona": "tft17_sona",
    "vex": "tft17_vex",
    "zed": "tft17_zed",
}


def square(key: str) -> str:
    k = key.lower()
    return f"https://raw.communitydragon.org/latest/game/assets/characters/{k}/hud/{k}_square.png"


def patch_traits() -> None:
    mapping = json.loads(TRAITS_JSON.read_text(encoding="utf-8"))
    text = TRAITS_TS.read_text(encoding="utf-8")

    for trait_id, info in mapping.items():
        # Replace name + icon inside the block that starts with id: 'trait_id'
        pattern = re.compile(
            rf"(id:\s*'{re.escape(trait_id)}',\s*\n\s*name:\s*)'(?:[^']*)'(\s*,\s*\n\s*icon:\s*)'(?:[^']*)'",
            re.MULTILINE,
        )
        name = info["name_vi"].replace("'", "\\'")
        icon = info["icon"].replace("'", "\\'")
        text, n = pattern.subn(rf"\1'{name}'\2'{icon}'", text, count=1)
        if n != 1:
            print(f"WARN trait not patched: {trait_id}")

    TRAITS_TS.write_text(text, encoding="utf-8")
    print("Patched traits.ts")


def patch_champions() -> None:
    text = CHAMPS_TS.read_text(encoding="utf-8")

    # Replace helper
    text = re.sub(
        r"const avatar = \(name: string\) =>\s*`https://ddragon\.leagueoflegends\.com/cdn/[^`]+`;",
        'const avatar = (key: string) =>\n'
        "  `https://raw.communitydragon.org/latest/game/assets/characters/${key}/hud/${key}_square.png`;",
        text,
        count=1,
    )

    # Replace each champion avatar assignment by matching id then avatar line nearby
    for champ_id, key in ASSET_KEYS.items():
        url = square(key)
        # match block starting at id: 'champ_id' and replace first avatar: '...'
        pattern = re.compile(
            rf"(id:\s*'{re.escape(champ_id)}',[\s\S]*?avatar:\s*)'(?:[^']*)'",
            re.MULTILINE,
        )
        text, n = pattern.subn(rf"\1'{url}'", text, count=1)
        if n != 1:
            print(f"WARN champ not patched: {champ_id}")

    # Remove unused avatar() calls if any remain like avatar('Xayah')
    # Already replaced absolute URLs above; clean leftover helper usages:
    text = re.sub(r"avatar:\s*avatar\('([^']+)'\)", lambda m: f"avatar: '{square('tft17_' + m.group(1).lower().replace(' ', ''))}'", text)

    CHAMPS_TS.write_text(text, encoding="utf-8")
    print("Patched champions.ts")


if __name__ == "__main__":
    patch_traits()
    patch_champions()

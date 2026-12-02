# -*- coding: utf-8 -*-
"""Build Set 19 unit JSON from Blitz roster + tactics.tools trait/skill scrape."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROSTER = {
    1: [
        "Elise", "Gnar", "Katarina", "Kayn", "Kennen", "Kobuko", "Lillia", "Neeko",
        "Olaf", "Sett", "Taric", "Varus", "Yunara", "Ziggs", "Zoe",
    ],
    2: [
        "Annie", "Ashe", "Camille", "Ezreal", "Gragas", "Illaoi", "Jax", "Karthus",
        "Lucian", "Lulu", "Lux", "Nasus", "Qiyana", "Renata Glasc", "Renekton",
        "Samira", "Seraphine", "Tristana",
    ],
    3: [
        "Amumu", "Bard", "Braum", "Briar", "Draven", "Ekko", "Evelynn", "Galio",
        "K'Sante", "Kai'Sa", "Malzahar", "Senna", "Swain", "Syndra", "Tibbers", "Viego",
    ],
    4: [
        "Ahri", "Alistar", "Alune", "Aurora", "Garen", "Graves", "Jhin", "Jinx",
        "Kayle", "Leona", "Locke", "Mel", "Shyvana", "Thresh", "Vayne", "Wukong",
        "Xayah", "Yasuo", "Yone", "Yorick", "Yuumi", "Zac",
    ],
    5: [
        "Akali (K/DA)", "Akali (True Damage)", "Aphelios", "Dr. Mundo", "Gwen",
        "Janna", "Lee Sin", "Miss Fortune", "Mordekaiser", "Nidalee", "Nunu & Willump",
        "Pyke", "Rell", "Taliyah", "Teemo", "Twisted Fate", "Vi", "Vladimir", "Zeri",
    ],
    7: ["Baron Nashor", "Rakan", "Smeech", "Sona"],
}

BANDS = {
    "ionic_spark": ["Annie", "Aurora", "Briar", "Elise", "Gwen", "Jinx", "Lux", "Shyvana", "Tibbers", "Yunara"],
    "kda": ["Ahri", "Akali (K/DA)", "Evelynn", "Gragas", "Kai'Sa", "Leona", "Lillia", "Neeko"],
    "beach_pop": ["Ashe", "Graves", "Renekton", "Syndra", "Taliyah", "Taric", "Zac", "Zoe"],
    "heartsteel": ["Alune", "Aphelios", "Ezreal", "K'Sante", "Kayn", "Sett", "Yone"],
    "pentakill": ["Gnar", "Karthus", "Kayle", "Mordekaiser", "Olaf", "Viego", "Yorick"],
    "classical": ["Jhin", "Katarina", "Nasus", "Renata Glasc", "Samira", "Thresh", "Vladimir"],
    "rock": ["Camille", "Locke", "Olaf", "Pyke", "Swain", "Varus", "Vayne"],
    "true_damage": ["Akali (True Damage)", "Ekko", "Kennen", "Qiyana", "Senna", "Yasuo"],
    "hyperpop": ["Kobuko", "Lulu", "Teemo", "Tristana", "Ziggs"],
    "gu_feng": ["Janna", "Lee Sin", "Wukong", "Xayah"],
    "illbeats": ["Braum", "Draven", "Illaoi", "Yuumi"],
    "jazz": ["Bard", "Galio", "Lucian", "Smeech"],
    "edm": ["Jax", "Vi"],
    "rb": ["Mel", "Rell"],
}

# Solo artists
SOLO = {
    "Seraphine": "indie",
    "Amumu": "emo",
    "Malzahar": "composer",
    "Alistar": "country",
    "Garen": "synthwave",
    "Akali (K/DA)": "freestyle",  # Freestyle is on True Damage Akali per overview - check
    "Akali (True Damage)": "freestyle",
    "Dr. Mundo": "record_mogul",
    "Gwen": "melodic_heart",
    "Janna": "windblessed",
    "Miss Fortune": "eight_bit",
    "Nidalee": "mariachi",
    "Nunu & Willump": "disco",
    "Rell": "beat_master",
    "Teemo": "hype_man",
    "Twisted Fate": "tango",
    "Zeri": "goth",
    "Baron Nashor": "one_monster_band",
    "Rakan": "boy_band",
    "Sona": "producer",
}

# Class assignments from official overview / reveal (best-effort; bands above are source of truth for origins)
CLASSES = {
    "Elise": "frontman", "Gnar": "trickshot", "Katarina": "renegade", "Kayn": "slayer",
    "Kennen": "bodyguard", "Kobuko": "juggernaut", "Lillia": "bodyguard", "Neeko": "encore",
    "Olaf": "juggernaut", "Sett": "frontman", "Taric": "choreographer", "Varus": "hitmaker",
    "Yunara": "prodigy", "Ziggs": "arcanist", "Zoe": "prodigy",
    "Annie": "arcanist", "Ashe": "swiftstriker", "Camille": "renegade", "Ezreal": "prodigy",
    "Gragas": "juggernaut", "Illaoi": "juggernaut", "Jax": "swiftstriker", "Karthus": "arcanist",
    "Lucian": "trickshot", "Lulu": "prodigy", "Lux": "arcanist", "Nasus": "frontman",
    "Qiyana": "slayer", "Renata Glasc": "manager", "Renekton": "juggernaut", "Samira": "renegade",
    "Seraphine": "prodigy", "Tristana": "hitmaker",
    "Amumu": "bodyguard", "Bard": "manager", "Braum": "bodyguard", "Briar": "slayer",
    "Draven": "hitmaker", "Ekko": "swiftstriker", "Evelynn": "renegade", "Galio": "frontman",
    "K'Sante": "bodyguard", "Kai'Sa": "hitmaker", "Malzahar": "arcanist", "Senna": "trickshot",
    "Swain": "arcanist", "Syndra": "arcanist", "Tibbers": "frontman", "Viego": "slayer",
    "Ahri": "arcanist", "Alistar": "frontman", "Alune": "prodigy", "Aurora": "arcanist",
    "Garen": "frontman", "Graves": "hitmaker", "Jhin": "trickshot", "Jinx": "hitmaker",
    "Kayle": "swiftstriker", "Leona": "bodyguard", "Locke": "slayer", "Mel": "arcanist",
    "Shyvana": "juggernaut", "Thresh": "manager", "Vayne": "swiftstriker", "Wukong": "juggernaut",
    "Xayah": "trickshot", "Yasuo": "slayer", "Yone": "slayer", "Yorick": "frontman",
    "Yuumi": "prodigy", "Zac": "juggernaut",
    "Akali (K/DA)": "renegade",
    "Akali (True Damage)": "slayer",
    "Aphelios": "hitmaker",
    "Dr. Mundo": "juggernaut",
    "Gwen": "slayer",
    "Janna": "manager",
    "Lee Sin": "swiftstriker",
    "Miss Fortune": "hitmaker",
    "Mordekaiser": "juggernaut",
    "Nidalee": "renegade",
    "Nunu & Willump": "frontman",
    "Pyke": "renegade",
    "Rell": "bodyguard",
    "Taliyah": "arcanist",
    "Teemo": "trickshot",
    "Twisted Fate": "trickshot",
    "Vi": "frontman",
    "Vladimir": "arcanist",
    "Zeri": "swiftstriker",
    "Baron Nashor": "frontman",
    "Rakan": "choreographer",
    "Smeech": "manager",
    "Sona": "prodigy",
}

text = Path(r"C:\Users\ADMIN\.cursor\projects\d-Personal-TFT-TFT-Best-Suggestion\agent-tools\2475b53c-2a7e-415e-9793-edf1fbe1d239.txt").read_text(encoding="utf-8")
m = re.search(r"## Units\n(.*?)## Traits", text, re.S)
units_text = m.group(1) if m else ""

# Map display name aliases used in dump
ALIAS = {
    "Akali (K/DA)": ["Akali"],  # two Akali blocks - handle carefully
    "Akali (True Damage)": ["Akali"],
    "Nunu & Willump": ["Nunu & Willump", "Nunu"],
    "Dr. Mundo": ["Dr. Mundo", "Dr Mundo"],
    "Renata Glasc": ["Renata Glasc", "Renata"],
    "Lee Sin": ["Lee Sin"],
    "Miss Fortune": ["Miss Fortune"],
    "Twisted Fate": ["Twisted Fate"],
    "K'Sante": ["K'Sante", "KSante"],
    "Kai'Sa": ["Kai'Sa", "Kaisa"],
    "Baron Nashor": ["Baron Nashor", "Baron"],
}

def find_block(name: str) -> tuple[str, str]:
    """Return (skill, desc) for champion name from dump."""
    # Prefer exact heading
    pat = rf"\n{re.escape(name)}\n\n(\d)\n\n(.*?)(?=\n\n[A-Z][^\n]*\n\n\d\n|\n## |\Z)"
    mm = re.search(pat, "\n" + units_text, re.S)
    if not mm:
        return "", ""
    body = mm.group(2)
    lines = [l.strip() for l in body.splitlines() if l.strip()]
    # skip traits/roles until skill-like line after a range number or after role
    skill = ""
    desc = ""
    i = 0
    # consume traits
    while i < len(lines) and (lines[i] in BANDS or True):
        # stop at role-ish or skill
        if lines[i] in {
            "Magic Tank", "Attack Tank", "Magic Caster", "Attack Caster", "Magic Fighter",
            "Attack Fighter", "Hybrid Specialist",
        }:
            i += 1
            if i < len(lines) and re.match(r"^\d+$", lines[i]):
                i += 1
            if i < len(lines):
                skill = lines[i]
                i += 1
            break
        # trait or unlock quest
        i += 1
        if i > 12:
            break
    # mana
    while i < len(lines) and re.match(r"^[\d./]+$", lines[i]):
        i += 1
    dlines = []
    while i < len(lines) and len(dlines) < 2:
        if lines[i].startswith("Damage") or lines[i].startswith("["):
            break
        dlines.append(lines[i])
        i += 1
    desc = " ".join(dlines)[:260]
    return skill, desc


def band_of(name: str) -> str | None:
    for bid, members in BANDS.items():
        if name in members:
            return bid
    return None


def slug(name: str) -> str:
    specials = {
        "Akali (K/DA)": "akali_kda",
        "Akali (True Damage)": "akali_td",
        "Nunu & Willump": "nunu",
        "Dr. Mundo": "drmundo",
        "Renata Glasc": "renata",
        "Lee Sin": "leesin",
        "Miss Fortune": "miss_fortune",
        "Twisted Fate": "twisted_fate",
        "K'Sante": "ksante",
        "Kai'Sa": "kaisa",
        "Baron Nashor": "baron",
        "Seraphine": "seraphine",
        "Wukong": "wukong",
    }
    if name in specials:
        return specials[name]
    return (
        name.lower()
        .replace(" ", "_")
        .replace("'", "")
        .replace(".", "")
        .replace("&", "and")
    )


def cdragon_champ_key(name: str) -> str:
    mapping = {
        "Akali (K/DA)": "Akali",
        "Akali (True Damage)": "Akali",
        "Nunu & Willump": "Nunu",
        "Dr. Mundo": "DrMundo",
        "Renata Glasc": "Renata",
        "Lee Sin": "LeeSin",
        "Miss Fortune": "MissFortune",
        "Twisted Fate": "TwistedFate",
        "K'Sante": "KSante",
        "Kai'Sa": "Kaisa",
        "Wukong": "MonkeyKing",
        "Baron Nashor": "ChoGath",  # placeholder until TFT asset; Baron not in LoL square
        "Smeech": "Gnar",  # yordle-like placeholder - better use a generic
        "Locke": "Pyke",  # unknown - may fail
        "Tibbers": "Annie",
        "Rell": "Rell",
        "Mel": "Mel",
        "Yunara": "Yunara",
        "Aurora": "Aurora",
        "Alune": "Alune",
        "Kobuko": "Kobuko",
        "Briar": "Briar",
        "Viego": "Viego",
        "Yone": "Yone",
        "Aphelios": "Aphelios",
        "Senna": "Senna",
        "Sett": "Sett",
        "Yuumi": "Yuumi",
        "Zac": "Zac",
        "Zeri": "Zeri",
        "Seraphine": "Seraphine",
        "Qiyana": "Qiyana",
        "Samira": "Samira",
        "Xayah": "Xayah",
        "Neeko": "Neeko",
        "Illaoi": "Illaoi",
        "Kai'Sa": "Kaisa",
    }
    return mapping.get(name, name.replace(" ", "").replace("'", "").replace(".", ""))


champs = []
for cost, names in ROSTER.items():
    for name in names:
        traits = []
        b = band_of(name)
        if b:
            traits.append(b)
        if name in SOLO:
            # Freestyle only on True Damage Akali per overview
            if name == "Akali (K/DA)":
                pass
            else:
                traits.append(SOLO[name])
        if name == "Akali (True Damage)":
            traits.append("freestyle")
        cls = CLASSES.get(name)
        if cls and cls not in traits:
            traits.append(cls)
        skill, desc = find_block(name if name not in ("Akali (K/DA)", "Akali (True Damage)") else "Akali")
        if not skill:
            skill = "Ability"
        if not desc:
            desc = f"Tướng {cost}-cost của Set 19 Prismatic Tour."
        key = cdragon_champ_key(name)
        avatar = f"https://cdn.communitydragon.org/latest/champion/{key}/square"
        champs.append(
            {
                "id": slug(name),
                "name": name,
                "cost": cost,
                "traits": traits,
                "skill": skill,
                "desc": desc,
                "avatar": avatar,
                "cdragonKey": key,
            }
        )

print("champs", len(champs))
missing_class = [c["name"] for c in champs if len(c["traits"]) < 1]
print("no traits", missing_class)
Path(r"d:/Personal/TFT/TFT-Best-Suggestion/scripts/set19_units_built.json").write_text(
    json.dumps(champs, indent=2, ensure_ascii=False), encoding="utf-8"
)

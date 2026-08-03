import json
import urllib.request
from pathlib import Path

TRAITS_VI = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/vi_vn/v1/tfttraits.json"
TRAITS_EN = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tfttraits.json"
CHAMPS = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftchampions.json"

ID_MAP = {
    "TFT17_AnimaSquad": "anima",
    "TFT17_ADMIN": "arbiter",
    "TFT17_DRX": "nova",
    "TFT17_Stargazer": "stargazer",
    "TFT17_SpaceGroove": "space_groove",
    "TFT17_DarkStar": "dark_star",
    "TFT17_Astronaut": "meeple",
    "TFT17_Mecha": "mecha",
    "TFT17_Primordian": "primordian",
    "TFT17_PsyOps": "psionic",
    "TFT17_SummonTrait": "shepherd",
    "TFT17_Timebreaker": "timebreaker",
    "TFT17_MissFortuneUniqueTrait": "gun_goddess",
    "TFT17_TahmKenchUniqueTrait": "oracle",
    "TFT17_MorganaUniqueTrait": "dark_lady",
    "TFT17_VexUniqueTrait": "doomer",
    "TFT17_GravesTrait": "factory_new",
    "TFT17_ZedUniqueTrait": "galaxy_hunter",
    "TFT17_RhaastUniqueTrait": "redeemer",
    "TFT17_ShenUniqueTrait": "bulwark",
    "TFT17_JhinUniqueTrait": "eradicator",
    "TFT17_ResistTank": "bastion",
    "TFT17_ShieldTank": "vanguard",
    "TFT17_HPTank": "brawler",
    "TFT17_ManaTrait": "conduit",
    "TFT17_RangedTrait": "sniper",
    "TFT17_ASTrait": "challenger",
    "TFT17_MeleeTrait": "marauder",
    "TFT17_AssassinTrait": "rogue",
    "TFT17_FlexTrait": "voyager",
    "TFT17_Fateweaver": "fateweaver",
    "TFT17_APTrait": "replicator",
    "TFT17_BlitzcrankUniqueTrait": "party_animal",
    "TFT17_FioraUniqueTrait": "divine_duelist",
    "TFT17_SonaUniqueTrait": "commander",
}


def load(url: str):
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 TFT-Best-Suggestion"},
    )
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def icon_cdn(icon_path: str) -> str:
    # /lol-game-data/assets/ASSETS/UX/TraitIcons/Trait_Icon_17_Stargazer.TFT_Set17.png
    # -> https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_17_stargazer.png
    name = icon_path.split("/")[-1]
    name = name.replace(".TFT_Set17", "").replace(".png", "")
    # CommunityDragon latest uses lowercase filenames without set suffix for many
    lower = name.lower() + ".png"
    return f"https://raw.communitydragon.org/latest/game/assets/ux/traiticons/{lower}"


def main():
    vi = {t["trait_id"]: t for t in load(TRAITS_VI) if t.get("set") == "TFTSet17"}
    en = {t["trait_id"]: t for t in load(TRAITS_EN) if t.get("set") == "TFTSet17"}

    out = {}
    for api, local_id in ID_MAP.items():
        v = vi.get(api) or en.get(api)
        e = en.get(api)
        if not v:
            continue
        icon_path = (e or v)["icon_path"]
        out[local_id] = {
            "name_vi": v["display_name"],
            "name_en": (e or v)["display_name"],
            "icon": icon_cdn(icon_path),
            "icon_path_raw": icon_path,
        }

    out_path = Path(__file__).with_name("set17-traits.json")
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {out_path} ({len(out)} traits)")

    # Champions
    champs = load(CHAMPS)
    # support multiple schema shapes
    if isinstance(champs, dict):
        champs = champs.get("data") or champs.get("champions") or list(champs.values())

    set17 = []
    for c in champs:
        cid = str(c.get("character_id") or c.get("apiName") or c.get("characterName") or "")
        if cid.startswith("TFT17_"):
            set17.append(c)

    lines = [f"# champions: {len(set17)}"]
    for c in sorted(set17, key=lambda x: str(x.get("character_id") or x.get("apiName") or "")):
        cid = str(c.get("character_id") or c.get("apiName"))
        name = c.get("display_name") or c.get("name") or cid
        lines.append(f"{cid}\t{name}")
    champ_path = Path(__file__).with_name("set17-champs.txt")
    champ_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {champ_path}")
    # preview keys from first champ
    if set17:
        print("sample keys:", sorted(set17[0].keys()))


if __name__ == "__main__":
    main()

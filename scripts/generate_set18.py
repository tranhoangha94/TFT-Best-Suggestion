# -*- coding: utf-8 -*-
"""Generate Set 18 data files for TFT-Best-Suggestion."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
LIB = ROOT / "lib"
SCRIPTS = Path(__file__).resolve().parent

CDRAGON_ASSETS = (
    "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default"
)

COST = {
    "Akali": 1,
    "Camille": 1,
    "Cinderling": 1,
    "Karma": 1,
    "Kobuko": 1,
    "Leona": 1,
    "Ornn": 1,
    "Pebbles": 1,
    "Rek'Sai": 1,
    "Rakan": 1,
    "Varus": 1,
    "Veigar": 1,
    "Xayah": 1,
    "Yorick": 1,
    "Alistar": 2,
    "Caitlyn": 2,
    "Elise": 2,
    "Gromp": 2,
    "Kayle": 2,
    "LeBlanc": 2,
    "Murkwolf": 2,
    "Scuttlecrab": 2,
    "Sejuani": 2,
    "Shen": 2,
    "Teemo": 2,
    "Warwick": 2,
    "Yunara": 2,
    "Azir": 3,
    "Cassiopeia": 3,
    "Diana": 3,
    "Fiddlesticks": 3,
    "Hecarim": 3,
    "Kha'Zix": 3,
    "Kog'Maw": 3,
    "Krug": 3,
    "Mama Beak": 3,
    "Master Yi": 3,
    "Rammus": 3,
    "Rengar": 3,
    "Tristana": 3,
    "Vi": 3,
    "Ahri": 4,
    "Amumu": 4,
    "Aphelios": 4,
    "Brambleback": 4,
    "Ezreal": 4,
    "Lillia": 4,
    "Malphite": 4,
    "Morgana": 4,
    "Nidalee": 4,
    "Sentinel": 4,
    "Sett": 4,
    "Sivir": 4,
    "Soraka": 4,
    "Zyra": 4,
    "Alune": 5,
    "Ashe": 5,
    "Draven": 5,
    "Elder Dragon": 5,
    "Gnar": 5,
    "Ivern": 5,
    "Kennen": 5,
    "Lux": 5,
    "Maokai": 5,
    "Taric": 5,
}

TRAITS_FROM_PARSE = {
    "Akali": ["inferno", "adaptor", "ravager"],
    "Camille": ["coven", "ravager"],
    "Cinderling": ["riftbeast", "hunter"],
    "Karma": ["blossom", "spellweaver"],
    "Kobuko": ["sprykin", "brawler"],
    "Leona": ["solar", "defender"],
    "Ornn": ["elderwood", "defender"],
    "Pebbles": ["riftbeast", "invoker"],
    "Rek'Sai": ["blackthorn", "brawler"],
    "Rakan": ["fae", "juggernaut", "vanguard"],
    "Varus": ["inferno", "rapidfire"],
    "Veigar": ["blackthorn", "sprykin", "spellweaver"],
    "Xayah": ["elderwood", "fae", "rapidfire"],
    "Yorick": ["blossom", "juggernaut", "summoner"],
    "Alistar": ["elderwood", "brawler"],
    "Caitlyn": ["coven", "hunter"],
    "Elise": ["coven", "vanguard"],
    "Gromp": ["riftbeast", "adaptor"],
    "Kayle": ["solar", "rapidfire"],
    "LeBlanc": ["elderwood", "spellweaver"],
    "Murkwolf": ["riftbeast", "ravager"],
    "Scuttlecrab": ["riftbeast", "juggernaut"],
    "Sejuani": ["solar", "juggernaut"],
    "Shen": ["inferno", "defender"],
    "Teemo": ["sprykin", "invoker"],
    "Warwick": ["blackthorn", "ravager"],
    "Yunara": ["blossom", "executioner"],
    "Azir": ["blackthorn", "executioner", "summoner"],
    "Cassiopeia": ["coven", "spellweaver"],
    "Diana": ["lunar", "ravager", "vanguard"],
    "Fiddlesticks": ["flora_fatalis", "defender", "spellweaver"],
    "Hecarim": ["elderwood", "vanguard"],
    "Kha'Zix": ["rival"],
    "Kog'Maw": ["caustic", "invoker", "adaptor"],
    "Krug": ["riftbeast", "brawler"],
    "Mama Beak": ["riftbeast", "summoner", "rapidfire"],
    "Master Yi": ["blossom", "adaptor"],
    "Rammus": ["sprykin", "defender"],
    "Rengar": ["rival"],
    "Tristana": ["fae", "sprykin", "hunter"],
    "Vi": ["primal", "juggernaut"],
    "Ahri": ["blossom", "spellweaver"],
    "Amumu": ["inferno", "juggernaut"],
    "Aphelios": ["lunar", "rapidfire"],
    "Brambleback": ["riftbeast", "ravager"],
    "Ezreal": ["elderwood", "executioner"],
    "Lillia": ["fae", "defender"],
    "Malphite": ["blackthorn", "monolith"],
    "Morgana": ["coven", "invoker"],
    "Nidalee": ["primal", "adaptor"],
    "Sentinel": ["riftbeast", "vanguard", "invoker"],
    "Sett": ["blossom", "brawler"],
    "Sivir": ["primal", "hunter"],
    "Soraka": ["flora_fatalis", "executioner"],
    "Zyra": ["thornmaiden", "summoner"],
    "Alune": ["attuned", "lunar", "spellweaver"],
    "Ashe": ["blossom", "hunter"],
    "Draven": ["bounty_seeker"],
    "Elder Dragon": ["riftbeast", "apex_predator"],
    "Gnar": ["elderwood", "sprykin", "brawler"],
    "Ivern": ["greenfather"],
    "Kennen": ["inferno", "executioner"],
    "Lux": ["avatar"],
    "Maokai": ["old_growth", "juggernaut"],
    "Taric": ["emerald_aspect", "vanguard"],
}

SKILLS = {
    "Akali": ("Kunai Strike", "Ném kunai gây sát thương vật lý; nếu đang Burning thì thêm damage. Adaptor: hạ gục thì cast lại."),
    "Camille": ("Defensive Sweep", "Chém mục tiêu gây sát thương vật lý và nhận Khiên ngắn."),
    "Cinderling": ("Razor Leaves", "Triệu hồi lá sắc hội tụ mục tiêu, Wound + Burn. Scarlet Buff tăng AD mỗi lần cast."),
    "Karma": ("Karmic Bond", "Trói mục tiêu gây sát thương phép rồi nổ AOE làm chậm."),
    "Kobuko": ("Dance of Life", "Tank Sprykin hồi máu và giữ frontline quanh Big Furry Friend."),
    "Leona": ("Shield Bash", "Đập khiên gây sát thương phép và tăng kháng cự suy giảm."),
    "Ornn": ("Bellows Breath", "Phun lửa. Quest: chặn sát thương đủ để forge Artifact Anvil (mạnh hơn khi 3★)."),
    "Pebbles": ("Azure Laser", "Bắn laser tiêu hao mana gây sát thương phép liên tục. Teal Buff tăng hiệu quả cast."),
    "Rek'Sai": ("Uproot", "Đào lên gây sát thương và hồi máu theo max HP."),
    "Rakan": ("Entrancing Dance", "Nhảy vào combat nhận khiên lớn; vừa Juggernaut vừa Vanguard."),
    "Varus": ("Piercing Arrow", "Bắn mũi tên xuyên thẳng gây sát thương vật lý theo đường thẳng."),
    "Veigar": ("Primordial Burst", "Nổ sát thương phép theo AP; hạ gục vĩnh viễn +AP."),
    "Xayah": ("Deadly Plumage", "Tăng AS rồi bắn bão lông vũ — opener Rageblade kinh điển."),
    "Yorick": ("Last Rites", "Đánh mạnh và triệu hồi Ghoul scale theo HP."),
    "Alistar": ("Triumphant Roar", "Hất tung / stun khu vực và hồi máu theo max HP."),
    "Caitlyn": ("Headshot", "Headshot mạnh vào mục tiêu xa — carry Hunter reroll."),
    "Elise": ("Spider Queen", "Triệu hồi nhện và tank bằng Vanguard."),
    "Gromp": ("Belchy Bubble", "Phun bọt làm chậm. Adaptor + Purple Buff theo thời gian."),
    "Kayle": ("Solar Judgement", "Thăng thiên theo sao: đòn đánh thêm sát thương phép và AOE khi lên cao."),
    "LeBlanc": ("Mirror Image", "Tạo ảnh ảo và nổ sát thương phép; có tỉ lệ nhân bản cast."),
    "Murkwolf": ("Rending Claws", "Cào xé vật lý. Grey Buff: Precision + AD."),
    "Scuttlecrab": ("Can You Dig It?", "Hỗ trợ đồng đội máu thấp hồi % HP (Green Buff)."),
    "Sejuani": ("Sun's Wrath", "Đập AOE và nhận khiên lớn."),
    "Shen": ("Ki Barrier", "Khiên bản thân và đồng đội gần — Defender Inferno."),
    "Teemo": ("Fungus Among Us", "Forage nấm đổi reroll / HP / XP tùy màu."),
    "Warwick": ("Jaws of The Beast", "Nhảy vào mục tiêu máu thấp, omnivamp mạnh."),
    "Yunara": ("Cultivation of Spirit", "Executioner Blossom — sát thương theo % máu thiếu của địch."),
    "Azir": ("Arise!", "Triệu hồi lính và bắn sát thương phép / vật lý."),
    "Cassiopeia": ("Noxious Blast", "Phun độc AOE; Spellweaver Coven carry mid-cost."),
    "Diana": ("Pale Barrier", "Khiên rồi lao vào gây sát thương vật lý — Lunar flex."),
    "Fiddlesticks": ("Harvest", "Sợ hãi / drain AOE; xương sống Flora Fatalis."),
    "Hecarim": ("Spirit of Dread", "AOE quanh bản thân hồi máu khi gây sát thương."),
    "Kha'Zix": ("Taste Their Fear", "Isolation burst. Rival — duel Rengar."),
    "Kog'Maw": ("Raining Artillery", "Bắn xa theo thời gian; Adaptor đổi kiểu damage."),
    "Krug": ("Rock and Roll", "Tank + khi chết tạo Kruglette shield đồng đội."),
    "Mama Beak": ("Flock Family", "Triệu hồi đàn và shred giáp (Orange Buff)."),
    "Master Yi": ("Wuju Style", "Double Strike mỗi 3 hit; Adaptor tăng sát thương crit."),
    "Rammus": ("Defensive Ball Curl", "Cuộn khiên lớn và phản damage."),
    "Rengar": ("Savagery", "Nhảy vào carry địch. Rival — duel Kha'Zix."),
    "Tristana": ("Explosive Charge", "Gắn bom rồi kích nổ; AS buff theo charge."),
    "Vi": ("Furious Fists", "Đấm liên hoàn hồi máu — Primal Juggernaut."),
    "Ahri": ("Spirit Bomb", "Charm / bom linh hồn AOE ưu tiên cụm — carry Blossom chính."),
    "Amumu": ("Tantrum", "Nổ AOE Burn và hồi máu theo max HP."),
    "Aphelios": ("Moonlight's Onslaught", "Bão đạn Lunar scale theo bonus AS — AD default mạnh."),
    "Brambleback": ("Crimson Fury", "Đánh kèm Burn; frontline/bruiser Riftbeast."),
    "Ezreal": ("Forest's Flurry", "Bắn nhiều phát Executioner — flex AD Elderwood."),
    "Lillia": ("Lilting Lullaby", "Ru ngủ / khiên hỗ trợ Fae."),
    "Malphite": ("Petrified Bark", "Khiên Monolith cực dày — tank Flora/Blackthorn."),
    "Morgana": ("Withering Curse", "Omnivamp + blast tối lên nhiều mục tiêu."),
    "Nidalee": ("Javelin Toss", "Ném lao; Adaptor biến thành cougar Assassin."),
    "Sentinel": ("Azure Shockwave", "Shockwave + Blue Buff tăng mana/AS đồng đội."),
    "Sett": ("Haymaker", "Punch lớn; dưới 40% HP lần đầu nhận full mana."),
    "Sivir": ("Boomerang Blade", "Boomerang xuyên hàng — Primal Hunter."),
    "Soraka": ("Starcall", "Sao rơi Executioner — cap Flora Fatalis."),
    "Zyra": ("Rampant Growth", "Triệu hồi cây; Thornmaiden unique."),
    "Alune": ("Moonfall", "AOE Lunar Spellweaver 5-cost."),
    "Ashe": ("Spirit Rift", "Bão tên làm chậm cả board — Blossom 5-cost."),
    "Draven": ("Whirling Death", "Rìu quay + Bounty Seeker quest kinh tế."),
    "Elder Dragon": ("Heat Without Equal", "Cleave AD; execute địch máu thấp. Chiếm 2 slot."),
    "Gnar": ("Rage Gene", "Nhảy vào và Mega transform — Elderwood/Sprykin."),
    "Ivern": ("Triggerseed", "Khiên crit được; Greenfather đổi hex địa hình."),
    "Kennen": ("Firestorm", "Bão lửa AOE + khiên — Inferno Executioner."),
    "Lux": ("Final Spark", "Avatar: chọn Origin (Blossom/Solar/...) và nhận bonus riêng."),
    "Maokai": ("Sow the Seeds", "Sapling scale theo thời gian trận — Old Growth tank."),
    "Taric": ("Emerald Radiance", "Khiên AOE Emerald Aspect — Vanguard legendary."),
}

ROLE = {
    "Akali": "Assassin / Diver",
    "Camille": "Assassin / Diver",
    "Cinderling": "Physical Carry",
    "Karma": "Magic Carry",
    "Kobuko": "Main Tank",
    "Leona": "Main Tank",
    "Ornn": "Main Tank",
    "Pebbles": "Magic Carry",
    "Rek'Sai": "Main Tank",
    "Rakan": "Main Tank",
    "Varus": "Physical Carry",
    "Veigar": "Magic Carry",
    "Xayah": "Physical Carry",
    "Yorick": "Main Tank",
    "Alistar": "Main Tank",
    "Caitlyn": "Physical Carry",
    "Elise": "Main Tank",
    "Gromp": "Magic Carry",
    "Kayle": "Magic Carry",
    "LeBlanc": "Magic Carry",
    "Murkwolf": "Assassin / Diver",
    "Scuttlecrab": "Main Tank",
    "Sejuani": "Main Tank",
    "Shen": "Main Tank",
    "Teemo": "Utility",
    "Warwick": "Assassin / Diver",
    "Yunara": "Physical Carry",
    "Azir": "Magic Carry",
    "Cassiopeia": "Magic Carry",
    "Diana": "Assassin / Diver",
    "Fiddlesticks": "Magic Carry",
    "Hecarim": "Main Tank",
    "Kha'Zix": "Assassin / Diver",
    "Kog'Maw": "Physical Carry",
    "Krug": "Main Tank",
    "Mama Beak": "Physical Carry",
    "Master Yi": "Physical Carry",
    "Rammus": "Main Tank",
    "Rengar": "Assassin / Diver",
    "Tristana": "Physical Carry",
    "Vi": "Main Tank",
    "Ahri": "Magic Carry",
    "Amumu": "Main Tank",
    "Aphelios": "Physical Carry",
    "Brambleback": "Assassin / Diver",
    "Ezreal": "Physical Carry",
    "Lillia": "Main Tank",
    "Malphite": "Main Tank",
    "Morgana": "Magic Carry",
    "Nidalee": "Magic Carry",
    "Sentinel": "Main Tank",
    "Sett": "Main Tank",
    "Sivir": "Physical Carry",
    "Soraka": "Magic Carry",
    "Zyra": "Utility",
    "Alune": "Magic Carry",
    "Ashe": "Physical Carry",
    "Draven": "Physical Carry",
    "Elder Dragon": "Physical Carry",
    "Gnar": "Main Tank",
    "Ivern": "Utility",
    "Kennen": "Magic Carry",
    "Lux": "Magic Carry",
    "Maokai": "Main Tank",
    "Taric": "Main Tank",
}

ITEMS_BY_ROLE = {
    "Physical Carry": ["infinity_edge", "last_whisper", "guinsoos_rageblade"],
    "Magic Carry": ["spear_of_shojin", "rabadons_deathcap", "jeweled_gauntlet"],
    "Main Tank": ["warmogs_armor", "gargoyle_stoneplate", "bramble_vest"],
    "Assassin / Diver": ["bloodthirster", "edge_of_night", "titan_resolve"],
    "Utility": ["spear_of_shojin", "morellonomicon", "archangels_staff"],
    "Sub Carry": ["guinsoos_rageblade", "infinity_edge", "giant_slayer"],
}

COST_BORDER = {
    1: "border-slate-400",
    2: "border-green-500",
    3: "border-blue-500",
    4: "border-purple-500",
    5: "border-amber-400",
}

ORIGIN_IDS = {
    "blossom",
    "riftbeast",
    "elderwood",
    "sprykin",
    "blackthorn",
    "coven",
    "inferno",
    "fae",
    "solar",
    "lunar",
    "eclipse",
    "primal",
    "flora_fatalis",
    "caustic",
    "avatar",
    "attuned",
    "bounty_seeker",
    "emerald_aspect",
    "greenfather",
    "old_growth",
    "thornmaiden",
    "rival",
    "monolith",
}


def slug(name: str) -> str:
    n = name.lower().replace(" ", "_").replace("'", "").replace(".", "")
    specials = {
        "kha_zix": "khazix",
        "kog_maw": "kogmaw",
        "reksai": "reksai",
        "mama_beak": "mama_beak",
        "elder_dragon": "elder_dragon",
        "master_yi": "master_yi",
        "leblanc": "leblanc",
    }
    return specials.get(n, n)


def trait_id_from_name(name: str) -> str:
    return (
        name.lower()
        .replace(" ", "_")
        .replace("'", "")
        .replace(".", "")
    )


def path_to_url(square_path: str) -> str:
    """Prefer game/assets/{folder}/{folder}_square.png (stable, no .tft_set18)."""
    p = square_path.replace("\\", "/")
    folder = None
    fname = p.split("/")[-1]
    for part in p.split("/"):
        if part.upper().startswith("TFT18_"):
            folder = part.lower()
            break
    if not folder:
        return f"{CDRAGON_ASSETS}/assets/{p.lower()}"

    # Special filenames (Lux variants / HUD paths)
    base_game = "https://raw.communitydragon.org/latest/game/assets/characters"
    simple = f"{base_game}/{folder}/{folder}_square.png"

    # Mama Beak / Raptor lives under plugins hud path
    if "raptor" in folder or "Raptor" in square_path or "raptor" in p.lower():
        return f"{CDRAGON_ASSETS}/assets/characters/tft18_raptor/hud/tft18_raptor_square.tft_set18.png"

    # Lux base may be under hud in plugins; game path has tft18_lux_square.png
    if folder == "tft18_lux" and "hud" in p.lower():
        return f"{base_game}/tft18_lux/tft18_lux_square.png"

    return simple


def trait_icon_url(icon_path: str) -> str:
    p = icon_path.replace("\\", "/")
    idx = p.find("/ASSETS/")
    if idx < 0:
        idx = p.upper().rfind("/ASSETS/")
    rel = p[idx + len("/ASSETS/") :] if idx >= 0 else p
    name = rel.split("/")[-1].lower().replace(".tft_set18.png", ".png")
    return f"https://raw.communitydragon.org/latest/game/assets/ux/traiticons/{name}"


def ts_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def gen_champions(raw_champs: list[dict]) -> str:
    by_name = {}
    for c in raw_champs:
        dn = c["displayName"]
        if dn.startswith("Lux ("):
            continue
        by_name[dn] = c

    lines = ["import { Champion } from '@/types';", "", "export const TFT_CHAMPIONS: Champion[] = ["]
    asset_map = {}

    for cost in range(1, 6):
        lines.append(f"  // COST {cost}")
        for dn, cost_v in sorted(COST.items(), key=lambda x: (x[1], x[0])):
            if cost_v != cost:
                continue
            c = by_name.get(dn)
            if not c:
                print("missing raw", dn)
                continue
            cid = slug(dn)
            traits = TRAITS_FROM_PARSE[dn]
            skill, desc = SKILLS[dn]
            role = ROLE[dn]
            items = ITEMS_BY_ROLE[role]
            # Prefer squareIconPath conversion; specials only if needed
            avatar = path_to_url(c["squareIconPath"])
            asset_map[cid] = avatar
            eng = None
            if dn == "Kha'Zix":
                eng = "KhaZix"
            elif dn == "Kog'Maw":
                eng = "KogMaw"
            elif dn == "Rek'Sai":
                eng = "RekSai"
            elif dn == "Mama Beak":
                eng = "MamaBeak"
            elif dn == "Elder Dragon":
                eng = "ElderDragon"
            elif dn == "Master Yi":
                eng = "MasterYi"
            eng_line = f"\n    engName: {ts_str(eng)}," if eng else ""
            lines.append(
                f"""  {{
    id: {ts_str(cid)},
    name: {ts_str(dn)},{eng_line}
    cost: {cost},
    traits: [{', '.join(ts_str(t) for t in traits)}],
    avatar: {ts_str(avatar)},
    role: {ts_str(role)},
    skillName: {ts_str(skill)},
    skillDescription:
      {ts_str(desc)},
    recommendedItems: [{', '.join(ts_str(i) for i in items)}],
    color: {ts_str(COST_BORDER[cost])},
  }},"""
            )
    lines.append("];")
    lines.append("")
    lines.append("export function getChampionById(id: string): Champion | undefined {")
    lines.append("  return TFT_CHAMPIONS.find((c) => c.id === id);")
    lines.append("}")
    lines.append("")
    return "\n".join(lines), asset_map


def strip_html(text: str) -> str:
    if not text:
        return ""
    t = re.sub(r"<[^>]+>", " ", text)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def gen_traits(raw_traits: list[dict]) -> str:
    colors = {
        "blossom": "from-pink-400 to-rose-700",
        "riftbeast": "from-emerald-500 to-teal-900",
        "elderwood": "from-lime-400 to-green-800",
        "sprykin": "from-amber-300 to-orange-600",
        "blackthorn": "from-violet-500 to-purple-900",
        "coven": "from-fuchsia-500 to-indigo-900",
        "inferno": "from-orange-500 to-red-800",
        "fae": "from-sky-300 to-blue-600",
        "solar": "from-yellow-300 to-amber-700",
        "lunar": "from-indigo-300 to-slate-800",
        "eclipse": "from-slate-400 to-zinc-900",
        "primal": "from-orange-400 to-stone-800",
        "flora_fatalis": "from-green-400 to-emerald-900",
        "caustic": "from-lime-500 to-yellow-800",
        "adaptor": "from-cyan-400 to-blue-700",
        "ravager": "from-red-400 to-rose-800",
        "brawler": "from-amber-500 to-orange-800",
        "defender": "from-sky-400 to-cyan-800",
        "vanguard": "from-blue-400 to-indigo-800",
        "juggernaut": "from-stone-400 to-stone-800",
        "invoker": "from-violet-400 to-purple-700",
        "spellweaver": "from-fuchsia-400 to-pink-700",
        "rapidfire": "from-yellow-400 to-orange-600",
        "hunter": "from-lime-400 to-green-700",
        "executioner": "from-rose-500 to-red-900",
        "summoner": "from-teal-400 to-cyan-800",
        "apex_predator": "from-red-500 to-black",
        "avatar": "from-yellow-200 to-amber-500",
        "attuned": "from-indigo-200 to-violet-600",
        "bounty_seeker": "from-amber-400 to-yellow-700",
        "emerald_aspect": "from-emerald-300 to-green-700",
        "greenfather": "from-green-300 to-lime-800",
        "old_growth": "from-stone-500 to-amber-900",
        "thornmaiden": "from-green-500 to-rose-800",
        "rival": "from-orange-500 to-red-700",
        "monolith": "from-slate-500 to-zinc-800",
    }

    lines = ["import { Trait } from '@/types';", "", "export const TFT_TRAITS: Trait[] = ["]
    for t in sorted(raw_traits, key=lambda x: (0 if trait_id_from_name(x["display_name"]) in ORIGIN_IDS else 1, x["display_name"])):
        dn = t["display_name"]
        tid = trait_id_from_name(dn)
        # normalize a few
        tid = {
            "apex_predator": "apex_predator",
            "flora_fatalis": "flora_fatalis",
            "bounty_seeker": "bounty_seeker",
            "emerald_aspect": "emerald_aspect",
            "old_growth": "old_growth",
        }.get(tid, tid)
        name_vi = t.get("display_name_vi") or dn
        tip = strip_html(t.get("tooltip_text") or "")
        if len(tip) > 320:
            tip = tip[:317] + "..."
        icon = trait_icon_url(t.get("icon_path") or "")
        # Thornmaiden icon file is zyraorigin
        if tid == "thornmaiden":
            icon = "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_zyraorigin.png"
        typ = "origin" if tid in ORIGIN_IDS else "class"
        bps = []
        for s in t.get("conditional_trait_sets") or []:
            mn = s.get("min_units")
            if mn is None:
                continue
            style = (s.get("style_name") or "").replace("k", "")
            consts = s.get("constants") or []
            bits = []
            for c in consts[:3]:
                name = c.get("name") or ""
                val = c.get("value")
                if isinstance(val, float) and 0 < val < 5:
                    bits.append(f"{name} {val*100:.0f}%".replace("ADAPGain", "AD/AP").replace("ADGain", "AD").replace("APGain", "AP"))
                elif val is not None:
                    bits.append(f"{name} {val}")
            effect = f"{style}: " + ", ".join(bits) if bits else (style or f"Mốc {mn}")
            bps.append((mn, effect))
        if not bps:
            for s in t.get("innate_trait_sets") or []:
                mn = s.get("min_units") or 1
                bps.append((mn, "Trait đặc trưng (1 đơn vị)"))
        if not bps:
            bps = [(1, "Kích hoạt trait")]
        # Prefer first sentence of tooltip as description; keep breakpoints compact
        tip_plain = strip_html(tip)
        # remove row noise
        tip_plain = re.sub(r"\(@MinUnits@\)[^.]{0,40}", "", tip_plain)
        tip_plain = re.sub(r"\s+", " ", tip_plain).strip()
        if len(tip_plain) > 320:
            tip_plain = tip_plain[:317] + "..."
        tip = tip_plain
        bp_lines = ",\n".join(
            f"      {{ count: {c}, description: {ts_str(d)} }}" for c, d in bps
        )
        lines.append(
            f"""  {{
    id: {ts_str(tid)},
    name: {ts_str(name_vi)},
    icon: {ts_str(icon)},
    type: {ts_str(typ)},
    description:
      {ts_str(tip or name_vi)},
    color: {ts_str(colors.get(tid, 'from-slate-400 to-slate-700'))},
    breakpoints: [
{bp_lines}
    ],
  }},"""
        )
    lines.append("];")
    lines.append("")
    lines.append("export function getTraitById(id: string): Trait | undefined {")
    lines.append("  return TFT_TRAITS.find((t) => t.id === id);")
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def gen_assets(asset_map: dict[str, str]) -> str:
    entries = ",\n".join(f"  {ts_str(k)}: {ts_str(v)}" for k, v in sorted(asset_map.items()))
    return f"""/** CommunityDragon asset helpers for TFT Set 18 (Enchanted Wilds). */

const CDRAGON_ASSETS =
  "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default";

export const CHAMPION_AVATARS: Record<string, string> = {{
{entries}
}};

export function getChampionAvatar(championId: string): string {{
  if (CHAMPION_AVATARS[championId]) return CHAMPION_AVATARS[championId];
  const key = championId.replace(/_/g, "");
  return `${{CDRAGON_ASSETS}}/assets/characters/tft18_${{key}}/tft18_${{key}}_square.tft_set18.png`;
}}
"""


def main() -> None:
    raw_champs = json.loads((SCRIPTS / "set18_champs_raw.json").read_text(encoding="utf-8"))
    raw_traits = json.loads((SCRIPTS / "set18_traits_raw.json").read_text(encoding="utf-8"))

    champs_ts, asset_map = gen_champions(raw_champs)
    traits_ts = gen_traits(raw_traits)
    assets_ts = gen_assets(asset_map)

    (DATA / "champions.ts").write_text(champs_ts, encoding="utf-8")
    (DATA / "traits.ts").write_text(traits_ts, encoding="utf-8")
    (LIB / "assets.ts").write_text(assets_ts, encoding="utf-8")
    print("Wrote champions:", champs_ts.count("id:"), "traits:", traits_ts.count("id:"))
    print("Sample avatar Ahri:", asset_map.get("ahri"))


if __name__ == "__main__":
    main()

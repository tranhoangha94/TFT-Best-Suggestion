# -*- coding: utf-8 -*-
"""Generate Set 19 TypeScript data files."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
LIB = ROOT / "lib"
units = json.loads((Path(__file__).parent / "set19_units_built.json").read_text(encoding="utf-8"))

# Avatar overrides when cdragon champion key fails
AVATAR_OVERRIDE = {
    "kobuko": "https://raw.communitydragon.org/latest/game/assets/characters/tft16_kobuko/hud/tft16_kobuko_square.png",
    "alune": "https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/tft11_alune_square.png",
    "smeech": "https://cdn.communitydragon.org/latest/champion/Gnar/square",
    "baron": "https://cdn.communitydragon.org/latest/champion/ChoGath/square",
    "tibbers": "https://cdn.communitydragon.org/latest/champion/Annie/square",
}

TRAIT_META = {
    # bands (origins)
    "beach_pop": ("Beach Pop", "Nhạc Beach Pop", "origin", "🏄", "from-cyan-300 to-amber-500",
                  "Nhạc cụ placeable buff đồng minh kề bên; Beach Pop nhận AS + Mana."),
    "classical": ("Classical", "Cổ Điển", "origin", "🎻", "from-amber-200 to-stone-700",
                  "Captivate địch; Damage Amp tăng theo số địch bị captivate."),
    "edm": ("EDM", "EDM", "origin", "🎧", "from-fuchsia-400 to-indigo-700",
                  "Kỹ năng EDM mạnh hơn / nhanh hơn / cứng hơn."),
    "gu_feng": ("Gu Feng", "Cổ Phong", "origin", "🧧", "from-red-400 to-amber-700",
                  "Chỉ số scale theo cấp người chơi; mốc 4 chọn Scroll (kể cả đường level 11)."),
    "heartsteel": ("Heartsteel", "Heartsteel", "origin", "💓", "from-rose-400 to-red-800",
                  "Buff đội; chọn Bias cường hóa kỹ năng ở mốc 3 và 5."),
    "hyperpop": ("Hyperpop", "Hyperpop", "origin", "🍭", "from-pink-300 to-violet-600",
                  "HP + AS; sau combat tạo Hype theo sao/hạ gục để nhận thưởng."),
    "illbeats": ("Illbeats", "Illbeats", "origin", "🎛️", "from-lime-400 to-emerald-800",
                  "Mixer Decibel phân bổ HP/AD/AP/vàng; cả đội hưởng một phần."),
    "ionic_spark": ("Ionic Spark", "Ionic Spark", "origin", "⚡", "from-yellow-300 to-orange-600",
                  "Fan mang quà mỗi vài giây; Ionic Spark nhận thêm Máu."),
    "jazz": ("Jazz", "Jazz", "origin", "🎷", "from-amber-400 to-fuchsia-700",
                  "Mỗi trait active (không unique) tăng Máu và Damage Amp cả đội."),
    "kda": ("K/DA", "K/DA", "origin", "🎤", "from-pink-400 to-purple-800",
                  "Phát hành bài hát theo tổng cấp sao K/DA; buff theo số bài."),
    "pentakill": ("Pentakill", "Pentakill", "origin", "🎸", "from-zinc-400 to-red-900",
                  "AD + AP; địch máu thấp bị execute và thay bằng ghoul đồng minh."),
    "rb": ("R&B", "R&B", "origin", "💜", "from-violet-300 to-indigo-800",
                  "Giảm sát thương skill nhận vào; Mel–Rell soul-link ở mốc 2."),
    "rock": ("Rock", "Rock", "origin", "🤘", "from-orange-500 to-stone-900",
                  "Triệu hồi Infernal Idol scale theo Rock champions."),
    "true_damage": ("True Damage", "True Damage", "origin", "💎", "from-cyan-300 to-blue-800",
                  "A-Side thắng / B-Side thua farm Bling; cash-out phần thưởng định kỳ."),
    # classes
    "arcanist": ("Arcanist", "Pháp Sư", "class", "🔮", "from-violet-400 to-indigo-700",
                 "Tăng AP cả đội, mạnh hơn trên Arcanist."),
    "bodyguard": ("Bodyguard", "Vệ Sĩ", "class", "🛡️", "from-sky-400 to-slate-700",
                  "Giáp/MR cả đội khi còn Bodyguard sống."),
    "choreographer": ("Choreographer", "Biên Đạo", "class", "💃", "from-pink-300 to-rose-700",
                      "Khiên 2 hàng trước; Damage Amp hàng sau."),
    "collab": ("Collab", "Collab", "class", "🤝", "from-teal-300 to-cyan-700",
               "AD/AP + copy tướng; danh sách Collab đổi mỗi ván."),
    "encore": ("Encore", "Encore", "class", "🔁", "from-fuchsia-300 to-pink-700",
               "Thêm projectile kỹ năng yếu hơn."),
    "frontman": ("Frontman", "Frontman", "class", "🧍", "from-amber-400 to-orange-800",
                 "Máu cả đội; mạnh hơn sau khi cast."),
    "hitmaker": ("Hitmaker", "Hitmaker", "class", "🎯", "from-yellow-400 to-red-600",
                 "AD; mạnh nhất trên unit nhiều đồ nhất."),
    "juggernaut": ("Juggernaut", "Dũng Sĩ", "class", "💪", "from-stone-400 to-stone-800",
                   "Durability tăng khi thiếu máu."),
    "manager": ("Manager", "Manager", "class", "📌", "from-lime-300 to-green-700",
                "Spotlight Hex buff tướng đứng trong ô."),
    "prodigy": ("Prodigy", "Thần Đồng", "class", "🌟", "from-cyan-300 to-blue-600",
                "Hồi Mana cả đội."),
    "renegade": ("Renegade", "Renegade", "class", "🗡️", "from-red-400 to-rose-900",
                 "Crit Chance + Crit Damage."),
    "slayer": ("Slayer", "Slayer", "class", "⚔️", "from-rose-500 to-red-900",
               "AS + Omnivamp."),
    "swiftstriker": ("Swiftstriker", "Swiftstriker", "class", "💨", "from-sky-300 to-indigo-600",
                     "AS cả đội; Swiftstriker cộng dồn thêm."),
    "trickshot": ("Trickshot", "Trickshot", "class", "🎱", "from-emerald-300 to-teal-700",
                  "Đòn đánh/kỹ năng ricochet."),
    # solo
    "indie": ("Indie", "Indie", "origin", "🎹", "from-violet-300 to-fuchsia-600",
              "Seraphine: sau combat nhận tướng; evolve khi 3★."),
    "emo": ("Emo", "Emo", "origin", "🖤", "from-zinc-500 to-black",
            "Amumu: Giáp/MR khi không có đồng minh kề."),
    "composer": ("Composer", "Composer", "origin", "🎼", "from-indigo-300 to-purple-800",
                 "Malzahar: Instrument trong shop; đủ 5 + damage → unlock Baron."),
    "country": ("Country", "Country", "origin", "🤠", "from-amber-400 to-yellow-800",
                "Alistar: Durability khi đủ bonus HP."),
    "synthwave": ("Synthwave", "Synthwave", "origin", "🌆", "from-pink-400 to-cyan-600",
                  "Garen: Khiên từ healing/shield đã nhận."),
    "freestyle": ("Freestyle", "Freestyle", "origin", "🕺", "from-yellow-300 to-fuchsia-700",
                  "Akali True Damage: vàng A-Side / hồi HP B-Side."),
    "record_mogul": ("Record Mogul", "Record Mogul", "origin", "📀", "from-amber-300 to-stone-800",
                     "Dr. Mundo: Record Contracts tăng Damage Amp."),
    "melodic_heart": ("Melodic Heart", "Melodic Heart", "origin", "💗", "from-rose-300 to-violet-700",
                      "Gwen: sương mù không thể bị auto nhắm."),
    "windblessed": ("Windblessed", "Windblessed", "origin", "🌪️", "from-sky-200 to-teal-600",
                    "Janna: lốc knock-up đầu combat."),
    "eight_bit": ("8-Bit", "8-Bit", "origin", "👾", "from-lime-300 to-green-800",
                  "Miss Fortune: phá high score sát thương nhận thưởng."),
    "mariachi": ("Mariachi", "Mariachi", "origin", "🎺", "from-orange-400 to-red-700",
                 "Nidalee: đổi form Người / Báo."),
    "disco": ("Disco", "Disco", "origin", "🪩", "from-pink-400 to-yellow-400",
              "Nunu: hồi máu đội rồi tăng AS."),
    "beat_master": ("Beat Master", "Beat Master", "origin", "🥁", "from-violet-400 to-indigo-900",
                    "Rell: mount up và full heal khi máu thấp."),
    "hype_man": ("Hype Man", "Hype Man", "origin", "📣", "from-yellow-300 to-pink-600",
                 "Teemo: thêm Hype Hyperpop từ sát thương."),
    "tango": ("Tango", "Tango", "origin", "💃", "from-red-400 to-rose-700",
              "Twisted Fate: partner nhận AS + Burn/Wound."),
    "goth": ("Goth", "Goth", "origin", "🦇", "from-zinc-400 to-purple-950",
             "Zeri: hút AD từ mục tiêu đầu tiên."),
    "one_monster_band": ("One Monster Band", "One Monster Band", "origin", "🐉", "from-green-600 to-black",
                         "Baron: chiếm 2 slot, cướp chỉ số địch."),
    "boy_band": ("Boy Band", "Boy Band", "origin", "👥", "from-sky-300 to-blue-700",
                 "Rakan: clone placeable copy đồ Completed/Radiant."),
    "producer": ("Producer", "Producer", "origin", "🎚️", "from-amber-300 to-violet-700",
                 "Sona: nhận trait của band bạn chọn."),
}

TRAIT_BPS = {
    "beach_pop": [(3, "1 nhạc cụ placeable"), (5, "2 nhạc cụ; buff mạnh hơn"), (7, "Ocean breeze heal + Mana")],
    "classical": [(2, "Captivate cơ bản"), (4, "Damage Amp mạnh hơn"), (6, "Captivate tối đa")],
    "edm": [(2, "EDM abilities tăng cường")],
    "gu_feng": [(2, "Stats theo level"), (3, "Stats mạnh hơn"), (4, "Chọn Scroll Heavenly / Beast")],
    "heartsteel": [(1, "Team bonus nhẹ"), (3, "Chọn Bias 1"), (5, "Chọn Bias 2"), (7, "Bias tối đa / Prismatic quest")],
    "hyperpop": [(2, "HP + AS; Hype x1.5"), (3, "Hype x3"), (4, "Hype cao hơn"), (5, "Hype tối đa")],
    "illbeats": [(2, "10 Decibel Mixer"), (3, "14 Decibel"), (4, "18 Decibel + mix mạnh hơn 50%")],
    "ionic_spark": [(3, "Fans mang quà"), (5, "Quà tốt hơn"), (7, "Thưởng vĩnh viễn"), (10, "Prismatic: fans rush sân khấu")],
    "jazz": [(2, "HP + DA theo trait"), (3, "Hệ số cao hơn"), (4, "Hệ số tối đa (~3.5% HP / 2% DA mỗi trait)")],
    "kda": [(3, "POP/STARS: -10% Mana skill"), (5, "Thêm song"), (7, "Thêm song"), (10, "Thêm song"), (13, "Thêm song"), (15, "Thêm song"), (21, "Prismatic: K/DA 4★")],
    "pentakill": [(3, "AD/AP + execute nhẹ"), (5, "Execute mạnh hơn"), (7, "Prismatic quest")],
    "rb": [(1, "Giảm sát thương skill nhận vào"), (2, "Soul-link Mel ↔ Rell")],
    "rock": [(3, "Summon Infernal Idol"), (4, "Idol mạnh hơn"), (5, "Heal từ Rock damage"), (7, "Blast định kỳ")],
    "true_damage": [(3, "A/B Side Bling"), (5, "Bling / heal / XP mạnh hơn")],
    "arcanist": [(2, "AP đội"), (4, "AP mạnh hơn"), (6, "AP tối đa")],
    "bodyguard": [(2, "Giáp/MR đội"), (4, "Kháng mạnh hơn"), (6, "Kháng tối đa")],
    "choreographer": [(2, "Khiên trước / DA sau"), (3, "Mạnh hơn"), (4, "Mạnh hơn"), (5, "Tối đa")],
    "collab": [(3, "AD/AP + copies"), (5, "Mạnh hơn")],
    "encore": [(2, "Thêm projectile"), (4, "Projectile mạnh hơn")],
    "frontman": [(2, "HP đội"), (4, "HP sau cast"), (6, "Tối đa")],
    "hitmaker": [(2, "AD"), (4, "AD mạnh cho unit nhiều đồ")],
    "juggernaut": [(2, "Durability thiếu máu"), (4, "Mạnh hơn"), (6, "Tối đa")],
    "manager": [(2, "Spotlight Hex"), (3, "Buff mạnh hơn"), (4, "Tối đa")],
    "prodigy": [(2, "Mana regen"), (3, "Mạnh hơn"), (4, "Mạnh hơn"), (5, "Tối đa")],
    "renegade": [(2, "Crit"), (3, "Crit mạnh hơn"), (4, "Mạnh hơn"), (5, "Tối đa")],
    "slayer": [(2, "AS + Omnivamp"), (4, "Mạnh hơn"), (6, "Tối đa")],
    "swiftstriker": [(2, "AS đội"), (3, "Stack Swiftstriker"), (4, "Mạnh hơn"), (5, "Tối đa")],
    "trickshot": [(2, "Ricochet"), (3, "Mạnh hơn"), (4, "Tối đa")],
}

SKILL_OVERRIDES = {
    "zeri": ("Goth Pulse", "Hút AD từ mục tiêu đầu; Swiftstriker carry Fast 9."),
    "drmundo": ("Record Deal", "Record Mogul contracts tăng Damage Amp — tank/bruiser Disco/Jazz."),
    "vi": ("Cease and Desist", "EDM Frontman — punch stun, pair Zeri Fast 9."),
    "zac": ("Elastic Party", "Beach Pop Juggernaut — blob split tank Fast 8."),
    "graves": ("Smoke Show", "Beach Pop Hitmaker AD carry."),
    "taliyah": ("Surf's Up", "Beach Pop Arcanist — unlock 5-cost AP."),
    "neeko": ("K/DA Fan Club", "Encore/Prodigy — confetti AP; xương sống K/DA reroll."),
    "gragas": ("Barrel Beat", "K/DA Juggernaut tank cho Rising Stars."),
    "seraphine": ("Indie Stage", "Indie Prodigy — sau combat nhận tướng; evolve theo 3★."),
    "akali_kda": ("POP/STARS Edge", "K/DA Renegade assassin — unlock bằng 12 sao K/DA."),
    "akali_td": ("Freestyle Drop", "True Damage Slayer — A-Side vàng / B-Side hồi HP."),
    "lulu": ("Hype Pix", "Hyperpop Prodigy — unlock sau 10 cast Hyperpop."),
    "teemo": ("Hype Man", "Hyperpop Trickshot 5-cost — farm Hype cực mạnh."),
    "kobuko": ("Pump It Up!", "Hyperpop Juggernaut — HP scale theo Hype."),
    "draven": ("Bass Drop Axes", "Illbeats Hitmaker — Mixer AD + Braum front."),
    "kaisa": ("Ichaival", "K/DA Hitmaker — duo Draven n Bass."),
    "braum": ("Unbreakable Beat", "Illbeats Bodyguard — tường chắn Draven line."),
    "jhin": ("Curtain Call", "Classical Trickshot — Captivate engine Fast 8/9."),
    "vladimir": ("Crimson Sonata", "Classical Arcanist — Blood and Thunder flex."),
    "jinx": ("Get Excited!", "Ionic Spark Hitmaker — Jazz Fusion / Ionic Fast 9."),
    "ahri": ("Spirit Idol", "K/DA Arcanist — Ahri's Groove Fast 8."),
}


def role_for(traits: list[str], name: str) -> str:
    if any(t in traits for t in ("bodyguard", "frontman", "juggernaut", "country", "synthwave", "disco", "emo")):
        if name in ("Zeri", "Jinx", "Jhin", "Draven", "Graves", "Vayne", "Kai'Sa", "Aphelios", "Miss Fortune", "Varus", "Lucian", "Ashe", "Tristana", "Senna", "Xayah"):
            return "Physical Carry"
        if name in ("Ahri", "Syndra", "Lux", "Karthus", "Aurora", "Mel", "Vladimir", "Seraphine", "Lulu", "Neeko", "Zoe", "Annie", "Taliyah", "Alune"):
            return "Magic Carry"
        return "Main Tank"
    if any(t in traits for t in ("renegade", "slayer", "goth", "freestyle")):
        return "Assassin / Diver"
    if any(t in traits for t in ("arcanist", "prodigy", "encore", "indie", "composer", "producer")):
        return "Magic Carry"
    if any(t in traits for t in ("hitmaker", "swiftstriker", "trickshot", "eight_bit", "tango")):
        return "Physical Carry"
    return "Utility"


ITEMS = {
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
    7: "border-rose-500",
}


def ts(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def gen_traits() -> str:
    lines = ["import { Trait } from '@/types';", "", "export const TFT_TRAITS: Trait[] = ["]
    # origins first
    for tid, meta in TRAIT_META.items():
        eng, vi, typ, icon, color, desc = meta
        bps = TRAIT_BPS.get(tid, [(1, "Trait đặc trưng")])
        bp = ",\n".join(f"      {{ count: {c}, description: {ts(d)} }}" for c, d in bps)
        lines.append(
            f"""  {{
    id: {ts(tid)},
    name: {ts(vi)},
    icon: {ts(icon)},
    type: {ts(typ)},
    description: {ts(desc)},
    color: {ts(color)},
    breakpoints: [
{bp}
    ],
  }},"""
        )
    lines += [
        "];",
        "",
        "export function getTraitById(id: string): Trait | undefined {",
        "  return TFT_TRAITS.find((t) => t.id === id);",
        "}",
        "",
    ]
    return "\n".join(lines)


def gen_champions() -> tuple[str, dict[str, str]]:
    lines = ["import { Champion } from '@/types';", "", "export const TFT_CHAMPIONS: Champion[] = ["]
    avatars: dict[str, str] = {}
    for cost in (1, 2, 3, 4, 5, 7):
        lines.append(f"  // COST {cost}")
        for u in [x for x in units if x["cost"] == cost]:
            cid = u["id"]
            traits = u["traits"]
            # clean freestyle on K/DA akali
            if cid == "akali_kda":
                traits = [t for t in traits if t != "freestyle"]
            role = role_for(traits, u["name"])
            skill, desc = SKILL_OVERRIDES.get(cid, (u["skill"] or "Ability", u["desc"]))
            if skill == "Ability":
                skill = u["name"] + " Performance"
            avatar = AVATAR_OVERRIDE.get(cid, u["avatar"])
            avatars[cid] = avatar
            items = ITEMS[role]
            # BiS overrides for meta carries
            if cid == "zeri":
                items = ["guinsoos_rageblade", "infinity_edge", "last_whisper"]
            elif cid == "jhin":
                items = ["infinity_edge", "last_whisper", "deathblade"]
            elif cid == "draven":
                items = ["infinity_edge", "guinsoos_rageblade", "bloodthirster"]
            elif cid in ("neeko", "seraphine", "ahri", "lulu"):
                items = ["spear_of_shojin", "rabadons_deathcap", "jeweled_gauntlet"]
            elif cid in ("zac", "drmundo", "braum", "gragas", "vi"):
                items = ["warmogs_armor", "gargoyle_stoneplate", "bramble_vest"]
            lines.append(
                f"""  {{
    id: {ts(cid)},
    name: {ts(u['name'])},
    cost: {cost},
    traits: [{', '.join(ts(t) for t in traits)}],
    avatar: {ts(avatar)},
    role: {ts(role)},
    skillName: {ts(skill)},
    skillDescription: {ts(desc)},
    recommendedItems: [{', '.join(ts(i) for i in items)}],
    color: {ts(COST_BORDER[cost])},
  }},"""
            )
    lines += [
        "];",
        "",
        "export function getChampionById(id: string): Champion | undefined {",
        "  return TFT_CHAMPIONS.find((c) => c.id === id);",
        "}",
        "",
    ]
    return "\n".join(lines), avatars


def gen_assets(avatars: dict[str, str]) -> str:
    entries = ",\n".join(f"  {ts(k)}: {ts(v)}" for k, v in sorted(avatars.items()))
    return f"""/** CommunityDragon / CDN asset helpers for TFT Set 19 (Prismatic Tour). */

export const CHAMPION_AVATARS: Record<string, string> = {{
{entries}
}};

export function getChampionAvatar(championId: string): string {{
  if (CHAMPION_AVATARS[championId]) return CHAMPION_AVATARS[championId];
  const key = championId.replace(/_/g, '');
  return `https://cdn.communitydragon.org/latest/champion/${{key[0].toUpperCase()}}${{key.slice(1)}}/square`;
}}
"""


def main() -> None:
    traits_ts = gen_traits()
    champs_ts, avatars = gen_champions()
    assets_ts = gen_assets(avatars)
    (DATA / "traits.ts").write_text(traits_ts, encoding="utf-8")
    (DATA / "champions.ts").write_text(champs_ts, encoding="utf-8")
    (LIB / "assets.ts").write_text(assets_ts, encoding="utf-8")
    print("traits", traits_ts.count("id:"), "champs", champs_ts.count("\n    id:"))


if __name__ == "__main__":
    main()

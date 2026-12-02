import { Trait } from '@/types';

export const TFT_TRAITS: Trait[] = [
  {
    id: "beach_pop",
    name: "Nhạc Beach Pop",
    icon: "🏄",
    type: "origin",
    description: "Nhạc cụ placeable buff đồng minh kề bên; Beach Pop nhận AS + Mana.",
    color: "from-cyan-300 to-amber-500",
    breakpoints: [
      { count: 3, description: "1 nhạc cụ placeable" },
      { count: 5, description: "2 nhạc cụ; buff mạnh hơn" },
      { count: 7, description: "Ocean breeze heal + Mana" }
    ],
  },
  {
    id: "classical",
    name: "Cổ Điển",
    icon: "🎻",
    type: "origin",
    description: "Captivate địch; Damage Amp tăng theo số địch bị captivate.",
    color: "from-amber-200 to-stone-700",
    breakpoints: [
      { count: 2, description: "Captivate cơ bản" },
      { count: 4, description: "Damage Amp mạnh hơn" },
      { count: 6, description: "Captivate tối đa" }
    ],
  },
  {
    id: "edm",
    name: "EDM",
    icon: "🎧",
    type: "origin",
    description: "Kỹ năng EDM mạnh hơn / nhanh hơn / cứng hơn.",
    color: "from-fuchsia-400 to-indigo-700",
    breakpoints: [
      { count: 2, description: "EDM abilities tăng cường" }
    ],
  },
  {
    id: "gu_feng",
    name: "Cổ Phong",
    icon: "🧧",
    type: "origin",
    description: "Chỉ số scale theo cấp người chơi; mốc 4 chọn Scroll (kể cả đường level 11).",
    color: "from-red-400 to-amber-700",
    breakpoints: [
      { count: 2, description: "Stats theo level" },
      { count: 3, description: "Stats mạnh hơn" },
      { count: 4, description: "Chọn Scroll Heavenly / Beast" }
    ],
  },
  {
    id: "heartsteel",
    name: "Heartsteel",
    icon: "💓",
    type: "origin",
    description: "Buff đội; chọn Bias cường hóa kỹ năng ở mốc 3 và 5.",
    color: "from-rose-400 to-red-800",
    breakpoints: [
      { count: 1, description: "Team bonus nhẹ" },
      { count: 3, description: "Chọn Bias 1" },
      { count: 5, description: "Chọn Bias 2" },
      { count: 7, description: "Bias tối đa / Prismatic quest" }
    ],
  },
  {
    id: "hyperpop",
    name: "Hyperpop",
    icon: "🍭",
    type: "origin",
    description: "HP + AS; sau combat tạo Hype theo sao/hạ gục để nhận thưởng.",
    color: "from-pink-300 to-violet-600",
    breakpoints: [
      { count: 2, description: "HP + AS; Hype x1.5" },
      { count: 3, description: "Hype x3" },
      { count: 4, description: "Hype cao hơn" },
      { count: 5, description: "Hype tối đa" }
    ],
  },
  {
    id: "illbeats",
    name: "Illbeats",
    icon: "🎛️",
    type: "origin",
    description: "Mixer Decibel phân bổ HP/AD/AP/vàng; cả đội hưởng một phần.",
    color: "from-lime-400 to-emerald-800",
    breakpoints: [
      { count: 2, description: "10 Decibel Mixer" },
      { count: 3, description: "14 Decibel" },
      { count: 4, description: "18 Decibel + mix mạnh hơn 50%" }
    ],
  },
  {
    id: "ionic_spark",
    name: "Ionic Spark",
    icon: "⚡",
    type: "origin",
    description: "Fan mang quà mỗi vài giây; Ionic Spark nhận thêm Máu.",
    color: "from-yellow-300 to-orange-600",
    breakpoints: [
      { count: 3, description: "Fans mang quà" },
      { count: 5, description: "Quà tốt hơn" },
      { count: 7, description: "Thưởng vĩnh viễn" },
      { count: 10, description: "Prismatic: fans rush sân khấu" }
    ],
  },
  {
    id: "jazz",
    name: "Jazz",
    icon: "🎷",
    type: "origin",
    description: "Mỗi trait active (không unique) tăng Máu và Damage Amp cả đội.",
    color: "from-amber-400 to-fuchsia-700",
    breakpoints: [
      { count: 2, description: "HP + DA theo trait" },
      { count: 3, description: "Hệ số cao hơn" },
      { count: 4, description: "Hệ số tối đa (~3.5% HP / 2% DA mỗi trait)" }
    ],
  },
  {
    id: "kda",
    name: "K/DA",
    icon: "🎤",
    type: "origin",
    description: "Phát hành bài hát theo tổng cấp sao K/DA; buff theo số bài.",
    color: "from-pink-400 to-purple-800",
    breakpoints: [
      { count: 3, description: "POP/STARS: -10% Mana skill" },
      { count: 5, description: "Thêm song" },
      { count: 7, description: "Thêm song" },
      { count: 10, description: "Thêm song" },
      { count: 13, description: "Thêm song" },
      { count: 15, description: "Thêm song" },
      { count: 21, description: "Prismatic: K/DA 4★" }
    ],
  },
  {
    id: "pentakill",
    name: "Pentakill",
    icon: "🎸",
    type: "origin",
    description: "AD + AP; địch máu thấp bị execute và thay bằng ghoul đồng minh.",
    color: "from-zinc-400 to-red-900",
    breakpoints: [
      { count: 3, description: "AD/AP + execute nhẹ" },
      { count: 5, description: "Execute mạnh hơn" },
      { count: 7, description: "Prismatic quest" }
    ],
  },
  {
    id: "rb",
    name: "R&B",
    icon: "💜",
    type: "origin",
    description: "Giảm sát thương skill nhận vào; Mel–Rell soul-link ở mốc 2.",
    color: "from-violet-300 to-indigo-800",
    breakpoints: [
      { count: 1, description: "Giảm sát thương skill nhận vào" },
      { count: 2, description: "Soul-link Mel ↔ Rell" }
    ],
  },
  {
    id: "rock",
    name: "Rock",
    icon: "🤘",
    type: "origin",
    description: "Triệu hồi Infernal Idol scale theo Rock champions.",
    color: "from-orange-500 to-stone-900",
    breakpoints: [
      { count: 3, description: "Summon Infernal Idol" },
      { count: 4, description: "Idol mạnh hơn" },
      { count: 5, description: "Heal từ Rock damage" },
      { count: 7, description: "Blast định kỳ" }
    ],
  },
  {
    id: "true_damage",
    name: "True Damage",
    icon: "💎",
    type: "origin",
    description: "A-Side thắng / B-Side thua farm Bling; cash-out phần thưởng định kỳ.",
    color: "from-cyan-300 to-blue-800",
    breakpoints: [
      { count: 3, description: "A/B Side Bling" },
      { count: 5, description: "Bling / heal / XP mạnh hơn" }
    ],
  },
  {
    id: "arcanist",
    name: "Pháp Sư",
    icon: "🔮",
    type: "class",
    description: "Tăng AP cả đội, mạnh hơn trên Arcanist.",
    color: "from-violet-400 to-indigo-700",
    breakpoints: [
      { count: 2, description: "AP đội" },
      { count: 4, description: "AP mạnh hơn" },
      { count: 6, description: "AP tối đa" }
    ],
  },
  {
    id: "bodyguard",
    name: "Vệ Sĩ",
    icon: "🛡️",
    type: "class",
    description: "Giáp/MR cả đội khi còn Bodyguard sống.",
    color: "from-sky-400 to-slate-700",
    breakpoints: [
      { count: 2, description: "Giáp/MR đội" },
      { count: 4, description: "Kháng mạnh hơn" },
      { count: 6, description: "Kháng tối đa" }
    ],
  },
  {
    id: "choreographer",
    name: "Biên Đạo",
    icon: "💃",
    type: "class",
    description: "Khiên 2 hàng trước; Damage Amp hàng sau.",
    color: "from-pink-300 to-rose-700",
    breakpoints: [
      { count: 2, description: "Khiên trước / DA sau" },
      { count: 3, description: "Mạnh hơn" },
      { count: 4, description: "Mạnh hơn" },
      { count: 5, description: "Tối đa" }
    ],
  },
  {
    id: "collab",
    name: "Collab",
    icon: "🤝",
    type: "class",
    description: "AD/AP + copy tướng; danh sách Collab đổi mỗi ván.",
    color: "from-teal-300 to-cyan-700",
    breakpoints: [
      { count: 3, description: "AD/AP + copies" },
      { count: 5, description: "Mạnh hơn" }
    ],
  },
  {
    id: "encore",
    name: "Encore",
    icon: "🔁",
    type: "class",
    description: "Thêm projectile kỹ năng yếu hơn.",
    color: "from-fuchsia-300 to-pink-700",
    breakpoints: [
      { count: 2, description: "Thêm projectile" },
      { count: 4, description: "Projectile mạnh hơn" }
    ],
  },
  {
    id: "frontman",
    name: "Frontman",
    icon: "🧍",
    type: "class",
    description: "Máu cả đội; mạnh hơn sau khi cast.",
    color: "from-amber-400 to-orange-800",
    breakpoints: [
      { count: 2, description: "HP đội" },
      { count: 4, description: "HP sau cast" },
      { count: 6, description: "Tối đa" }
    ],
  },
  {
    id: "hitmaker",
    name: "Hitmaker",
    icon: "🎯",
    type: "class",
    description: "AD; mạnh nhất trên unit nhiều đồ nhất.",
    color: "from-yellow-400 to-red-600",
    breakpoints: [
      { count: 2, description: "AD" },
      { count: 4, description: "AD mạnh cho unit nhiều đồ" }
    ],
  },
  {
    id: "juggernaut",
    name: "Dũng Sĩ",
    icon: "💪",
    type: "class",
    description: "Durability tăng khi thiếu máu.",
    color: "from-stone-400 to-stone-800",
    breakpoints: [
      { count: 2, description: "Durability thiếu máu" },
      { count: 4, description: "Mạnh hơn" },
      { count: 6, description: "Tối đa" }
    ],
  },
  {
    id: "manager",
    name: "Manager",
    icon: "📌",
    type: "class",
    description: "Spotlight Hex buff tướng đứng trong ô.",
    color: "from-lime-300 to-green-700",
    breakpoints: [
      { count: 2, description: "Spotlight Hex" },
      { count: 3, description: "Buff mạnh hơn" },
      { count: 4, description: "Tối đa" }
    ],
  },
  {
    id: "prodigy",
    name: "Thần Đồng",
    icon: "🌟",
    type: "class",
    description: "Hồi Mana cả đội.",
    color: "from-cyan-300 to-blue-600",
    breakpoints: [
      { count: 2, description: "Mana regen" },
      { count: 3, description: "Mạnh hơn" },
      { count: 4, description: "Mạnh hơn" },
      { count: 5, description: "Tối đa" }
    ],
  },
  {
    id: "renegade",
    name: "Renegade",
    icon: "🗡️",
    type: "class",
    description: "Crit Chance + Crit Damage.",
    color: "from-red-400 to-rose-900",
    breakpoints: [
      { count: 2, description: "Crit" },
      { count: 3, description: "Crit mạnh hơn" },
      { count: 4, description: "Mạnh hơn" },
      { count: 5, description: "Tối đa" }
    ],
  },
  {
    id: "slayer",
    name: "Slayer",
    icon: "⚔️",
    type: "class",
    description: "AS + Omnivamp.",
    color: "from-rose-500 to-red-900",
    breakpoints: [
      { count: 2, description: "AS + Omnivamp" },
      { count: 4, description: "Mạnh hơn" },
      { count: 6, description: "Tối đa" }
    ],
  },
  {
    id: "swiftstriker",
    name: "Swiftstriker",
    icon: "💨",
    type: "class",
    description: "AS cả đội; Swiftstriker cộng dồn thêm.",
    color: "from-sky-300 to-indigo-600",
    breakpoints: [
      { count: 2, description: "AS đội" },
      { count: 3, description: "Stack Swiftstriker" },
      { count: 4, description: "Mạnh hơn" },
      { count: 5, description: "Tối đa" }
    ],
  },
  {
    id: "trickshot",
    name: "Trickshot",
    icon: "🎱",
    type: "class",
    description: "Đòn đánh/kỹ năng ricochet.",
    color: "from-emerald-300 to-teal-700",
    breakpoints: [
      { count: 2, description: "Ricochet" },
      { count: 3, description: "Mạnh hơn" },
      { count: 4, description: "Tối đa" }
    ],
  },
  {
    id: "indie",
    name: "Indie",
    icon: "🎹",
    type: "origin",
    description: "Seraphine: sau combat nhận tướng; evolve khi 3★.",
    color: "from-violet-300 to-fuchsia-600",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "emo",
    name: "Emo",
    icon: "🖤",
    type: "origin",
    description: "Amumu: Giáp/MR khi không có đồng minh kề.",
    color: "from-zinc-500 to-black",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "composer",
    name: "Composer",
    icon: "🎼",
    type: "origin",
    description: "Malzahar: Instrument trong shop; đủ 5 + damage → unlock Baron.",
    color: "from-indigo-300 to-purple-800",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "country",
    name: "Country",
    icon: "🤠",
    type: "origin",
    description: "Alistar: Durability khi đủ bonus HP.",
    color: "from-amber-400 to-yellow-800",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "synthwave",
    name: "Synthwave",
    icon: "🌆",
    type: "origin",
    description: "Garen: Khiên từ healing/shield đã nhận.",
    color: "from-pink-400 to-cyan-600",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "freestyle",
    name: "Freestyle",
    icon: "🕺",
    type: "origin",
    description: "Akali True Damage: vàng A-Side / hồi HP B-Side.",
    color: "from-yellow-300 to-fuchsia-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "record_mogul",
    name: "Record Mogul",
    icon: "📀",
    type: "origin",
    description: "Dr. Mundo: Record Contracts tăng Damage Amp.",
    color: "from-amber-300 to-stone-800",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "melodic_heart",
    name: "Melodic Heart",
    icon: "💗",
    type: "origin",
    description: "Gwen: sương mù không thể bị auto nhắm.",
    color: "from-rose-300 to-violet-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "windblessed",
    name: "Windblessed",
    icon: "🌪️",
    type: "origin",
    description: "Janna: lốc knock-up đầu combat.",
    color: "from-sky-200 to-teal-600",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "eight_bit",
    name: "8-Bit",
    icon: "👾",
    type: "origin",
    description: "Miss Fortune: phá high score sát thương nhận thưởng.",
    color: "from-lime-300 to-green-800",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "mariachi",
    name: "Mariachi",
    icon: "🎺",
    type: "origin",
    description: "Nidalee: đổi form Người / Báo.",
    color: "from-orange-400 to-red-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "disco",
    name: "Disco",
    icon: "🪩",
    type: "origin",
    description: "Nunu: hồi máu đội rồi tăng AS.",
    color: "from-pink-400 to-yellow-400",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "beat_master",
    name: "Beat Master",
    icon: "🥁",
    type: "origin",
    description: "Rell: mount up và full heal khi máu thấp.",
    color: "from-violet-400 to-indigo-900",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "hype_man",
    name: "Hype Man",
    icon: "📣",
    type: "origin",
    description: "Teemo: thêm Hype Hyperpop từ sát thương.",
    color: "from-yellow-300 to-pink-600",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "tango",
    name: "Tango",
    icon: "💃",
    type: "origin",
    description: "Twisted Fate: partner nhận AS + Burn/Wound.",
    color: "from-red-400 to-rose-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "goth",
    name: "Goth",
    icon: "🦇",
    type: "origin",
    description: "Zeri: hút AD từ mục tiêu đầu tiên.",
    color: "from-zinc-400 to-purple-950",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "one_monster_band",
    name: "One Monster Band",
    icon: "🐉",
    type: "origin",
    description: "Baron: chiếm 2 slot, cướp chỉ số địch.",
    color: "from-green-600 to-black",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "boy_band",
    name: "Boy Band",
    icon: "👥",
    type: "origin",
    description: "Rakan: clone placeable copy đồ Completed/Radiant.",
    color: "from-sky-300 to-blue-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
  {
    id: "producer",
    name: "Producer",
    icon: "🎚️",
    type: "origin",
    description: "Sona: nhận trait của band bạn chọn.",
    color: "from-amber-300 to-violet-700",
    breakpoints: [
      { count: 1, description: "Trait đặc trưng" }
    ],
  },
];

export function getTraitById(id: string): Trait | undefined {
  return TFT_TRAITS.find((t) => t.id === id);
}

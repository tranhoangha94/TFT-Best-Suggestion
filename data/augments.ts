import { Augment } from '@/types';

export const TFT_AUGMENTS: Augment[] = [
  // SILVER
  {
    id: 'bac_tro_cap',
    name: 'Trợ Cấp',
    tier: 'silver',
    icon: '💰',
    description: 'Nhận ngay một ít vàng và lãi suất nhẹ để giữ nhịp econ đầu trận.',
    category: 'econ',
  },
  {
    id: 'bac_component_buffer',
    name: 'Kho Mảnh',
    tier: 'silver',
    icon: '🧩',
    description: 'Nhận thêm mảnh trang bị ngẫu nhiên — hữu ích cho bài item-strict như N.O.V.A. Akali.',
    category: 'combat',
  },
  {
    id: 'bac_anima_crest',
    name: 'Huy Hiệu Anima',
    tier: 'silver',
    icon: '🧬',
    description: 'Nhận Huy Hiệu Anima. Điều kiện vàng để force 5 Anima sớm.',
    category: 'emblem',
  },
  {
    id: 'bac_nova_crest',
    name: 'Huy Hiệu N.O.V.A.',
    tier: 'silver',
    icon: '☄️',
    description: 'Nhận Huy Hiệu N.O.V.A. — giúp chốt 5 N.O.V.A. sớm hơn mà không cần Kindred.',
    category: 'emblem',
  },
  {
    id: 'bac_stargazer_crest',
    name: 'Huy Hiệu Stargazer',
    tier: 'silver',
    icon: '✨',
    description: 'Nhận Huy Hiệu Stargazer để kích Constellation sớm quanh Xayah / Nunu.',
    category: 'emblem',
  },

  // GOLD
  {
    id: 'vang_concentration',
    name: 'Concentration',
    tier: 'gold',
    icon: '🎯',
    description:
      'Augment cột sống bài Zoe Reroll: mở tempo Conduit/Arbiter và itemization sớm. Bis cho Zoe line.',
    category: 'combat',
  },
  {
    id: 'vang_artifact_armory',
    name: 'Kho Artifact',
    tier: 'gold',
    icon: '🏺',
    description:
      'Nhận Artifact mạnh (Prowler\'s Claw, Silvermere Dawn...). Cực hợp N.O.V.A. Akali / Jax tank.',
    category: 'combat',
  },
  {
    id: 'vang_space_groove_crown',
    name: 'Vương Miện Space Groove',
    tier: 'gold',
    icon: '🪩',
    description: 'Cường hóa Groove và hỗ trợ chốt Nami / Blitzcrank nhanh hơn.',
    category: 'emblem',
  },
  {
    id: 'vang_conduit_heart',
    name: 'Trái Tim Conduit',
    tier: 'gold',
    icon: '⚡',
    description: 'Tăng sức mạnh Conduit — ưu tiên khi đi Zoe / Miss Fortune / Asol.',
    category: 'combat',
  },
  {
    id: 'vang_hang_cho_tien_hoa',
    name: 'Hàng Chờ Tiến Hóa',
    tier: 'gold',
    icon: '📦',
    description: 'Mỗi vòng có cơ hội nâng cấp tướng trên hàng chờ — mạnh cho slow-roll.',
    category: 'reroll',
  },
  {
    id: 'vang_tiep_suc',
    name: 'Tiếp Sức Combat',
    tier: 'gold',
    icon: '💉',
    description: 'Toàn đội nhận sát thương và máu nhẹ — lựa chọn an toàn khi thiếu emblem.',
    category: 'combat',
  },

  // PRISMATIC
  {
    id: 'kim_cuong_anima_soul',
    name: 'Linh Hồn Anima',
    tier: 'prismatic',
    icon: '💎',
    description:
      'Nhận Linh Hồn/Emblem Anima mạnh. Gần như chốt top nếu roll được 5 Anima trước Stage 4.',
    category: 'emblem',
  },
  {
    id: 'kim_cuong_khuyen_mai_2_1',
    name: 'Khuyến Mãi 2-1',
    tier: 'prismatic',
    icon: '🏷️',
    description: 'Shop giảm giá mạnh — hỗ trợ Fast 8/9 hoặc 3 sao mid-cost.',
    category: 'econ',
  },
  {
    id: 'kim_cuong_hero_zed',
    name: 'Invader Zed',
    tier: 'prismatic',
    icon: '🗡️',
    description:
      'Hero Augment mở Zed Galaxy Hunter (clone vô hạn). Bài situational — chỉ chơi khi hit đúng setup.',
    category: 'combat',
  },
  {
    id: 'kim_cuong_constellation',
    name: 'Chòm Sao Định Mệnh',
    tier: 'prismatic',
    icon: '🌌',
    description: 'Cường hóa Constellation Stargazer và hex buff — nâng ceiling bài Xayah / Vex Fast 9.',
    category: 'combat',
  },
];

export function getAugmentById(id: string): Augment | undefined {
  return TFT_AUGMENTS.find((a) => a.id === id);
}

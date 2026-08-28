import { Augment } from '@/types';

export const TFT_AUGMENTS: Augment[] = [
  // SILVER
  {
    id: 'bac_tro_cap',
    name: 'Trợ Cấp',
    tier: 'silver',
    icon: '💰',
    description: 'Nhận vàng sớm và hỗ trợ lãi suất — quan trọng vì shop xen kẽ Wisp.',
    category: 'econ',
  },
  {
    id: 'bac_component_buffer',
    name: 'Kho Mảnh',
    tier: 'silver',
    icon: '🧩',
    description: 'Thêm mảnh trang bị ngẫu nhiên để slam tempo Stage 2–3.',
    category: 'combat',
  },
  {
    id: 'bac_blossom_crest',
    name: 'Huy Hiệu Hoa Linh',
    tier: 'silver',
    icon: '🌸',
    description: 'Nhận Huy Hiệu Hoa Linh — giúp chốt 5/7 Blossom và Wisp nâng cấp sớm.',
    category: 'emblem',
  },
  {
    id: 'bac_riftbeast_crest',
    name: 'Huy Hiệu Quái Rừng',
    tier: 'silver',
    icon: '🦖',
    description: 'Nhận Huy Hiệu Quái Rừng — Alpha Mark / vertical Riftbeast linh hoạt hơn.',
    category: 'emblem',
  },
  {
    id: 'bac_coven_crest',
    name: 'Huy Hiệu Tiên Hắc Ám',
    tier: 'silver',
    icon: '🕯️',
    description: 'Nhận Huy Hiệu Coven — hỗ trợ line Cassiopeia / Flora / Morgana.',
    category: 'emblem',
  },
  {
    id: 'bac_solar_crest',
    name: 'Huy Hiệu Mặt Trời',
    tier: 'silver',
    icon: '☀️',
    description: 'Nhận Huy Hiệu Solar — mạnh cho Kayle reroll và Eclipse flex.',
    category: 'emblem',
  },

  // GOLD
  {
    id: 'vang_wisp_rebate',
    name: 'Wisp Rebate',
    tier: 'gold',
    icon: '✨',
    description:
      'Hoàn vàng khi mua Wisp — BiS gần như tuyệt đối trên Hoa Linh Ahri / vertical Blossom.',
    category: 'econ',
  },
  {
    id: 'vang_artifact_armory',
    name: 'Kho Artifact',
    tier: 'gold',
    icon: '🏺',
    description: 'Nhận Artifact (kiểm tra tooltip Set 18 — pool đã đổi). Hỗ trợ AD/AP flex.',
    category: 'combat',
  },
  {
    id: 'vang_tiep_suc',
    name: 'Tiếp Sức',
    tier: 'gold',
    icon: '⚡',
    description: 'Combat augment linh hoạt — ưu tiên khi đã có item core cho carry.',
    category: 'combat',
  },
  {
    id: 'vang_hang_cho_tien_hoa',
    name: 'Hàng Chờ Tiến Hóa',
    tier: 'gold',
    icon: '📈',
    description: 'Hỗ trợ econ / XP hướng Fast 8–9 (Ahri, Aphelios, Draven).',
    category: 'econ',
  },
  {
    id: 'vang_birthday',
    name: 'Birthday Reunion',
    tier: 'gold',
    icon: '🎂',
    description:
      'Rework 18.1: 2★ 2-cost → component lúc level 6 → 2★ 5-cost lúc level 9. Mạnh cho Fast 9.',
    category: 'econ',
  },

  // PRISMATIC
  {
    id: 'kim_cuong_khuyen_mai_2_1',
    name: 'Khuyến Mãi 2-1',
    tier: 'prismatic',
    icon: '💎',
    description: 'Econ prismatic mạnh — giữ nhịp mua Wisp và level.',
    category: 'econ',
  },
  {
    id: 'kim_cuong_level_up',
    name: 'Level Up',
    tier: 'prismatic',
    icon: '🚀',
    description: 'BiS cho Draven / Elder Fast 9 — ép lên 9 đúng nhịp 5-1/5-2.',
    category: 'econ',
  },
];

export function getAugmentById(id: string): Augment | undefined {
  return TFT_AUGMENTS.find((a) => a.id === id);
}

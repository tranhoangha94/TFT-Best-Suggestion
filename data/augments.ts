import { Augment } from '@/types';

export const TFT_AUGMENTS: Augment[] = [
  {
    id: 'bac_tro_cap',
    name: 'Trợ Cấp',
    tier: 'silver',
    icon: '💰',
    description: 'Vàng sớm — quan trọng vì Unlockable cần item/tempo Stage 2.',
    category: 'econ',
  },
  {
    id: 'bac_component_buffer',
    name: 'Kho Mảnh',
    tier: 'silver',
    icon: '🧩',
    description: 'Thêm component — slam sớm vừa thắng combat vừa mở unlock quest.',
    category: 'combat',
  },
  {
    id: 'bac_beach_crest',
    name: 'Huy Hiệu Beach Pop',
    tier: 'silver',
    icon: '🏄',
    description: 'Huy Hiệu Beach Pop — chốt 5/7 Beach và unlock Zac/Ashe dễ hơn.',
    category: 'emblem',
  },
  {
    id: 'bac_kda_crest',
    name: 'Huy Hiệu K/DA',
    tier: 'silver',
    icon: '🎤',
    description: 'Huy Hiệu K/DA — tăng tổng sao / song stack cho Rising Stars.',
    category: 'emblem',
  },
  {
    id: 'vang_star_power',
    name: 'Star Power',
    tier: 'gold',
    icon: '⭐',
    description: 'Nhận Lillia + Neeko; mỗi lần 2★ K/DA nhận thêm 1 K/DA miễn phí. BiS Rising Stars.',
    category: 'reroll',
  },
  {
    id: 'vang_tiep_suc',
    name: 'Tiếp Sức',
    tier: 'gold',
    icon: '⚡',
    description: 'Combat augment linh hoạt khi đã có đồ core cho carry.',
    category: 'combat',
  },
  {
    id: 'vang_hang_cho_tien_hoa',
    name: 'Hàng Chờ Tiến Hóa',
    tier: 'gold',
    icon: '📈',
    description: 'Econ/XP hỗ trợ Fast 8–9 (Zeri, Jhin, Beach) hoặc ổn định reroll.',
    category: 'econ',
  },
  {
    id: 'vang_artifact_armory',
    name: 'Kho Artifact',
    tier: 'gold',
    icon: '🏺',
    description: 'Artifact mạnh — đẩy Yi-style / AD carries lên một bậc.',
    category: 'combat',
  },
  {
    id: 'vang_birthday',
    name: 'Birthday Reunion',
    tier: 'gold',
    icon: '🎂',
    description: '2★ 2-cost → component level 6 → 2★ 5-cost level 9. Mạnh Fast 9.',
    category: 'econ',
  },
  {
    id: 'kim_cuong_khuyen_mai_2_1',
    name: 'Khuyến Mãi 2-1',
    tier: 'prismatic',
    icon: '💎',
    description: 'Econ prismatic — giữ nhịp unlock + level.',
    category: 'econ',
  },
  {
    id: 'kim_cuong_level_up',
    name: 'Level Up',
    tier: 'prismatic',
    icon: '🚀',
    description: 'BiS Fast 9 (Zeri Disco / Classical cap / Gu Feng level 11 path).',
    category: 'econ',
  },
];

export function getAugmentById(id: string): Augment | undefined {
  return TFT_AUGMENTS.find((a) => a.id === id);
}

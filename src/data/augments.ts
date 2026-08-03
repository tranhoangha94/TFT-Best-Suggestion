import { Augment } from '../types';

export const TFT_AUGMENTS: Augment[] = [
  // SILVER (BẠC)
  {
    id: 'bac_tro_cap',
    name: 'Trợ Cấp Bạc',
    tier: 'silver',
    icon: '🪙',
    description: 'Nhận ngay 12 Vàng.',
    category: 'econ',
  },
  {
    id: 'bac_ve_noi',
    name: 'Vé Nối Lõi',
    tier: 'silver',
    icon: '🎟️',
    description: 'Mỗi lần đổi lại hàng chờ (Roll) có 30% cơ hội miễn phí.',
    category: 'reroll',
  },
  {
    id: 'bac_chinh_phuc_huy_hieu',
    name: 'Huy Hiệu Chinh Phục',
    tier: 'silver',
    icon: '🚩',
    description: 'Nhận 1 Ấn Chinh Phục và 1 tướng Draven.',
    category: 'emblem',
  },
  {
    id: 'bac_tai_che_huy_hieu',
    name: 'Huy Hiệu Tái Chế',
    tier: 'silver',
    icon: '⚙️',
    description: 'Nhận 1 Ấn Tái Chế và 1 tướng Tristana.',
    category: 'emblem',
  },
  {
    id: 'bac_ap_thap',
    name: 'Áp Tháp Tiên Phong',
    tier: 'silver',
    icon: '🛡️',
    description: 'Tướng hàng đầu nhận thêm 200 Máu và 15 Giáp.',
    category: 'combat',
  },

  // GOLD (VÀNG)
  {
    id: 'vang_hang_cho_tien_hoa',
    name: 'Hàng Chờ Tiến Hóa',
    tier: 'gold',
    icon: '🧬',
    description: 'Ở mỗi đầu vòng đấu, các tướng trên hàng chờ nâng cấp lên 1 tướng ngẫu nhiên có giá tiền cao hơn 1 vàng.',
    category: 'econ',
  },
  {
    id: 'vang_khuyen_mai_danh_sach',
    name: 'Khuyến Mãi Danh Sách',
    tier: 'gold',
    icon: '🏷️',
    description: 'Mỗi khi lên cấp, nhận lại 4 lượt roll miễn phí.',
    category: 'reroll',
  },
  {
    id: 'vang_chinh_phuc_vuong_mien',
    name: 'Vương Miện Chinh Phục',
    tier: 'gold',
    icon: '👑',
    description: 'Nhận 1 Ấn Chinh Phục, 1 Huyết Kiếm và 1 Ambessa.',
    category: 'emblem',
  },
  {
    id: 'vang_duong_duong_phat',
    name: 'Đường Đường Phát Tài',
    tier: 'gold',
    icon: '💰',
    description: 'Nhận 25 Vàng ngay lập tức. Lợi tức tối đa tăng lên 7 Vàng (Khi tích 70 Vàng).',
    category: 'econ',
  },
  {
    id: 'vang_tiep_suc',
    name: 'Tiếp Sức Combat',
    tier: 'gold',
    icon: '⚔️',
    description: 'Toàn đội nhận thêm 10% Tốc Độ Đánh và 15% Sát Thương Sát Thương Phép/Vật Lý.',
    category: 'combat',
  },
  {
    id: 'vang_bi_mat_hoa_ky',
    name: 'Bí Mật Hóa Kỹ',
    tier: 'gold',
    icon: '🧪',
    description: 'Tướng Hóa Kỹ hồi thêm 30% Máu khi sử dụng kỹ năng và tích lũy Độc Tố nhanh gấp đôi.',
    category: 'combat',
  },

  // PRISMATIC (KIM CƯƠNG)
  {
    id: 'kim_cuong_khuyen_mai_2_1',
    name: 'Khuyến Mãi Lên Cấp Prismatic',
    tier: 'prismatic',
    icon: '⭐',
    description: 'Khi mua kinh nghiệm, nhận thêm 3 XP. Nhận ngay 16 XP ngay lập tức.',
    category: 'econ',
  },
  {
    id: 'kim_cuong_ve_chong_sao',
    name: 'Vé Vàng Roll Không Giới Hạn',
    tier: 'prismatic',
    icon: '🎰',
    description: 'Mỗi lượt Roll nhận 50% cơ hội miễn phí lượt roll tiếp theo.',
    category: 'reroll',
  },
  {
    id: 'kim_cuong_chinh_phuc_linh_hon',
    name: 'Linh Hồn Chinh Phục',
    tier: 'prismatic',
    icon: '🔥',
    description: 'Đội hình của bạn luôn được tính thêm +2 mốc Chinh Phục. Nhận 1 Ambessa và 1 Quyền Nay Thần Trận.',
    category: 'emblem',
  },
  {
    id: 'kim_cuong_tai_che_hoan_hao',
    name: 'Tái Chế Thần Thoại',
    tier: 'prismatic',
    icon: '✨',
    description: 'Đội hình luôn được tính +2 mốc Tái Chế. Mọi Mảnh trang bị Tái Chế biến thành Trang Bị Ánh Sáng.',
    category: 'emblem',
  },
];

export function getAugmentById(id: string): Augment | undefined {
  return TFT_AUGMENTS.find((a) => a.id === id);
}

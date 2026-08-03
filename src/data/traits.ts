import { Trait } from '../types';

export const TFT_TRAITS: Trait[] = [
  // ORIGINS (TỘC)
  {
    id: 'chinh_phuc',
    name: 'Chinh Phục',
    icon: '🚩',
    type: 'origin',
    description: 'Tướng Chinh Phục nhận thêm Sát Thương Vật Lý và Sát Thương Phép. Khi tham gia hạ gục, họ nhận thêm điểm Uy Hùng cộng dồn.',
    color: 'from-amber-600 to-red-600',
    breakpoints: [
      { count: 2, description: '+18% AD & AP, 1 điểm Uy Hùng khi hạ gục' },
      { count: 4, description: '+35% AD & AP, 3 điểm Uy Hùng khi hạ gục' },
      { count: 6, description: '+65% AD & AP, 6 điểm Uy Hùng khi hạ gục + Hút máu 15%' },
      { count: 9, description: '+120% AD & AP, Uy Hùng x2 + Miễn khống chế 8s' },
    ],
  },
  {
    id: 'tai_che',
    name: 'Tái Chế',
    icon: '⚙️',
    type: 'origin',
    description: 'Bắt đầu giao tranh, các thành phần trang bị dở dang trên tướng Tái Chế biến thành trang bị hoàn chỉnh ngẫu nhiên. Toàn đội nhận Lá Chắn theo số trang bị.',
    color: 'from-yellow-500 to-amber-700',
    breakpoints: [
      { count: 2, description: '1 Mảnh trang bị biến thành Đồ Hoàn Chỉnh, +25 Lá Chắn mỗi món' },
      { count: 4, description: '3 Mảnh trang bị biến thành Đồ Hoàn Chỉnh, +45 Lá Chắn mỗi món' },
      { count: 6, description: 'Tất cả Mảnh biến thành Đồ Hoàn Chỉnh, +75 Lá Chắn mỗi món' },
      { count: 9, description: 'Biến đồ Ánh Sáng ngẫu nhiên + 120 Lá Chắn mỗi món' },
    ],
  },
  {
    id: 'vung_duoi',
    name: 'Vùng Dưới',
    icon: '🌃',
    type: 'origin',
    description: 'Tướng Vùng Dưới được gia tăng Máu tối đa và Hút Máu Toàn Phần. Khi dưới 50% Máu, nhận thêm Giáp và Kháng Phép.',
    color: 'from-emerald-600 to-teal-800',
    breakpoints: [
      { count: 2, description: '+150 HP, +10% Hút Máu' },
      { count: 4, description: '+350 HP, +20% Hút Máu, +25 Giáp/MR khi Máu thấp' },
      { count: 6, description: '+700 HP, +35% Hút Máu, +60 Giáp/MR khi Máu thấp' },
    ],
  },
  {
    id: 'hoa_ky',
    name: 'Hóa Kỹ',
    icon: '🧪',
    type: 'origin',
    description: 'Tích lũy Độc Tố Hóa Kỹ mỗi vòng đấu. Khi đạt mốc Độc Tố, nhận các hòm trang bị Chế Tạo Độc Nhất và tăng mạnh chỉ số toàn đội.',
    color: 'from-green-500 to-lime-700',
    breakpoints: [
      { count: 3, description: 'Tích 15 Độc Tố/vòng, mở Hòm Hóa Kỹ Cấp 1' },
      { count: 5, description: 'Tích 30 Độc Tố/vòng, nhận Trang Bị Hóa Kỹ Thật +15% Sát thương' },
      { count: 7, description: 'Tích 60 Độc Tố/vòng, Trang Bị Hóa Kỹ Thần Thoại +40% Sát thương' },
    ],
  },
  {
    id: 'thap_sang',
    name: 'Tháp Sáng / Viện Hàn Lâm',
    icon: '🏛️',
    type: 'origin',
    description: 'Viện Hàn Lâm bảo hộ các trang bị Thần Thoại. Tướng trang bị đồ Thần Thoại nhận x2 chỉ số và cung cấp Năng Lượng cho đồng minh.',
    color: 'from-blue-500 to-indigo-700',
    breakpoints: [
      { count: 3, description: '+20% AD/AP cho tướng Viện Hàn Lâm, nhận 1 Trang Bị Thần Thoại' },
      { count: 5, description: '+45% AD/AP, nhận 2 Trang Bị Thần Thoại + 5 Mana/s' },
      { count: 7, description: '+80% AD/AP, nhận 3 Trang Bị Thần Thoại + x2 Chỉ số' },
    ],
  },
  {
    id: 'pha_cach',
    name: 'Phá Cách',
    icon: '⚡',
    type: 'origin',
    description: 'Các tướng Phá Cách di chuyển cực nhanh và lướt sau lưng mục tiêu xa nhất khi tung chiêu.',
    color: 'from-cyan-500 to-blue-600',
    breakpoints: [
      { count: 2, description: 'Tăng 25% Tốc độ di chuyển, 15% Tốc độ đánh' },
      { count: 3, description: 'Lướt gây Sát Thương Phép diện rộng và gây hiệu ứng Giảm Tốc' },
      { count: 4, description: 'Lướt liên tục sau mỗi kill và nhận lá chắn 300 HP' },
    ],
  },

  // CLASSES (HỆ)
  {
    id: 'dau_si',
    name: 'Đấu Sĩ',
    icon: '💪',
    type: 'class',
    description: 'Toàn đội nhận thêm Máu tối đa. Các tướng Đấu Sĩ nhận thêm x2 Máu tối đa.',
    color: 'from-orange-600 to-red-700',
    breakpoints: [
      { count: 2, description: 'Toàn đội +100 HP. Đấu Sĩ nhận +20% Max HP' },
      { count: 4, description: 'Toàn đội +200 HP. Đấu Sĩ nhận +45% Max HP' },
      { count: 6, description: 'Toàn đội +400 HP. Đấu Sĩ nhận +80% Max HP' },
    ],
  },
  {
    id: 'phap_su',
    name: 'Pháp Sư',
    icon: '🔮',
    type: 'class',
    description: 'Toàn đội nhận thêm Sức Mạnh Phép Thuật. Tướng Pháp Sư nhận thêm x2 AP và hồi Năng Lượng nhanh hơn.',
    color: 'from-purple-600 to-violet-800',
    breakpoints: [
      { count: 2, description: '+20 AP cho toàn đội. Pháp Sư nhận +30 AP' },
      { count: 4, description: '+45 AP cho toàn đội. Pháp Sư nhận +70 AP' },
      { count: 6, description: '+80 AP cho toàn đội. Pháp Sư nhận +120 AP' },
    ],
  },
  {
    id: 'ho_ve',
    name: 'Hộ Vệ',
    icon: '🛡️',
    type: 'class',
    description: 'Hộ Vệ nhận thêm Giáp và Kháng Phép. Khi sử dụng kỹ năng, họ tạo Lá Chắn cho bản thân và đồng minh thấp máu nhất.',
    color: 'from-slate-600 to-zinc-800',
    breakpoints: [
      { count: 2, description: '+25 Giáp & MR, Lá Chắn 15% Max HP' },
      { count: 4, description: '+55 Giáp & MR, Lá Chắn 30% Max HP' },
      { count: 6, description: '+100 Giáp & MR, Lá Chắn 50% Max HP' },
    ],
  },
  {
    id: 'ban_manh',
    name: 'Bắn Mảnh',
    icon: '🏹',
    type: 'class',
    description: 'Bắn Mảnh gia tăng Tốc Độ Đánh và Sát Thương Chí Mạng dựa trên khoảng cách tới mục tiêu.',
    color: 'from-rose-500 to-red-700',
    breakpoints: [
      { count: 2, description: '+15% AS, +7% Sát thương mỗi ô khoảng cách' },
      { count: 4, description: '+35% AS, +15% Sát thương mỗi ô khoảng cách' },
      { count: 6, description: '+70% AS, +25% Sát thương mỗi ô khoảng cách' },
    ],
  },
  {
    id: 'sat_thu',
    name: 'Sát Thủ / Diver',
    icon: '🗡️',
    type: 'class',
    description: 'Sát Thủ nhảy ra tuyến sau của kẻ địch vào đầu giao tranh. Kỹ năng của họ có thể gây Chí Mạng.',
    color: 'from-fuchsia-600 to-pink-800',
    breakpoints: [
      { count: 2, description: '+15% Tỷ lệ Chí Mạng & +20% Sát thương Chí Mạng' },
      { count: 4, description: '+35% Tỷ lệ Chí Mạng & +45% Sát thương Chí Mạng + Hút máu 15%' },
    ],
  },
  {
    id: 'phuc_kich',
    name: 'Phục Kích',
    icon: '🎯',
    type: 'class',
    description: 'Tướng Phục Kích gây thêm sát thương lên các kẻ địch bị khống chế hoặc dưới 40% Máu.',
    color: 'from-amber-500 to-orange-600',
    breakpoints: [
      { count: 2, description: '+20% Sát thương kết liễu' },
      { count: 4, description: '+45% Sát thương kết liễu & Hồi 20 Mana khi tiêu diệt' },
    ],
  },
];

export function getTraitById(id: string): Trait | undefined {
  return TFT_TRAITS.find((t) => t.id === id);
}

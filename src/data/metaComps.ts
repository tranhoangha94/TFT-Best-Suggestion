import { MetaComp } from '../types';

export const META_COMPS: MetaComp[] = [
  {
    id: 'ambessa_chinh_phuc',
    name: 'Ambessa Chinh Phục Cường Bộ',
    subtitle: 'Ambessa 3 Sao / Mordekaiser Fast 8 - Sát Thương Vật Lý Bùng Nổ',
    tier: 'S+',
    playstyle: 'Fast 8',
    difficulty: 'Trung Bình',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Đội hình lấy Ambessa làm chủ lực gánh team với lượng hút máu toàn phần khủng khiếp và khả năng càn quét tuyến sau. Mordekaiser và Swain làm dàn chắn cực kỳ vững chắc.',
    stats: {
      winRate: 19.8,
      top4Rate: 61.2,
      pickRate: 1.12,
      avgPlacement: 3.38,
      trend: 'up',
    },
    coreChampionIds: ['ambessa', 'mordekaiser', 'swain', 'draven', 'leblanc', 'zoe'],
    positions: [
      // Row 0: Frontline
      { row: 0, col: 1, championId: 'swain', starLevel: 2, items: ['crownguard', 'sunfire_cape', 'warmogs_armor'], isMainTank: true },
      { row: 0, col: 3, championId: 'mordekaiser', starLevel: 2, items: ['bramble_vest', 'dragons_claw', 'gargoyle_stoneplate'] },
      { row: 0, col: 5, championId: 'ambessa', starLevel: 3, items: ['bloodthirster', 'titan_resolve', 'infinity_edge'], isMainCarry: true },
      // Row 1: Sub Tank / Diver
      { row: 1, col: 2, championId: 'violet', starLevel: 2, items: [] },
      // Row 3: Backline
      { row: 3, col: 0, championId: 'draven', starLevel: 2, items: ['last_whisper'] },
      { row: 3, col: 3, championId: 'zoe', starLevel: 2, items: ['spear_of_shojin', 'morellonomicon'], isSubCarry: true },
      { row: 3, col: 6, championId: 'leblanc', starLevel: 2, items: ['blue_buff', 'jeweled_gauntlet'] },
    ],
    activeTraits: [
      { traitId: 'chinh_phuc', count: 6 },
      { traitId: 'dau_si', count: 2 },
      { traitId: 'phap_su', count: 2 },
      { traitId: 'sat_thu', count: 2 },
    ],
    componentPriority: ['bf_sword', 'recurve_bow', 'chain_vest', 'sparring_gloves', 'giant_belt'],
    augments: {
      silver: ['bac_chinh_phuc_huy_hieu', 'bac_ap_thap', 'bac_tro_cap'],
      gold: ['vang_chinh_phuc_vuong_mien', 'vang_tiep_suc', 'vang_duong_duong_phat'],
      prismatic: ['kim_cuong_chinh_phuc_linh_hon', 'kim_cuong_khuyen_mai_2_1'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Khởi đầu với Chinh Phục Early',
        boardOverview: 'Dùng Draven + Powder + Violet + Singed kích mốc 2 Chinh Phục + 2 Vùng Dưới.',
        recommendedUnits: ['draven', 'powder', 'violet', 'singed'],
        earlyItems: ['bloodthirster', 'sunfire_cape'],
        actionPlan: 'Giữ chuỗi thắng hoặc chuỗi thua tích 50 vàng ở vòng 2-7. Ép đồ Huyết Kiếm cho Draven gánh sớm.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Xoay sang khung 4 Chinh Phục',
        boardOverview: 'Kẹp thêm Swain + Zoe vào sân. Tích tiền đẩy nhanh Level 8 ở Stage 4-1.',
        recommendedUnits: ['draven', 'swain', 'zoe', 'violet', 'powder', 'ambessa'],
        earlyItems: ['titan_resolve', 'infinity_edge'],
        actionPlan: 'Nếu thấy Ambessa xuất hiện ở level 7 thì mua ngay. Ghép chuẩn Quyền Nay Thần Trận + Huyết Kiếm.',
      },
      {
        stage: 'Stage 4 (Lvl 8)',
        title: 'Xả Vàng tìm Ambessa 2-3 sao & Mordekaiser 2 sao',
        boardOverview: 'Chốt khung 6 Chinh Phục + 2 Đấu Sĩ + 2 Pháp Sư. Tối ưu đồ cho Ambessa.',
        recommendedUnits: ['ambessa', 'mordekaiser', 'swain', 'draven', 'leblanc', 'zoe', 'violet'],
        earlyItems: ['bramble_vest', 'dragons_claw'],
        actionPlan: 'Roll xuống 20-30 vàng để tìm Ambessa 2 sao. Nếu dư nhiều tiền và không bị nhà khác bắt bài, Slow Roll Lvl 8 bắt Ambessa 3 sao.',
      },
    ],
    positioningTips: [
      {
        title: 'Xếp vị trí Ambessa',
        content: 'Đặt Ambessa ở mép ngoài cùng hàng đầu (Hàng 0, ô 5 hoặc ô 1) để cô ấy nhanh chóng lướt qua tanker địch và tiếp cận thẳng vào Carry góc sân của đối phương.',
      },
      {
        title: 'Bảo vệ Draven & Zoe',
        content: 'Xếp Draven và Zoe ở hai góc đối diện hàng cuối cùng để tránh bị kỹ năng diện rộng của tướng địch như Viktor hay Silco tiêu diệt cùng lúc.',
      },
    ],
    counters: ['Hóa Kỹ Silco', 'Siêu Linh Phản Kháng'],
    weaknesses: ['Vanguard Hộ Vệ Cứng', 'Tái Chế Jinx khi Jinx có Áo Mới Bóng Đêm'],
  },
  {
    id: 'jinx_tai_che',
    name: 'Jinx & Sevika Tái Chế Mới',
    subtitle: 'Jinx 4 Vàng Carry / Sevika 5 Vàng Sub Carry - Tái Chế 6 Món Đồ',
    tier: 'S+',
    playstyle: 'Fast 8',
    difficulty: 'Dễ',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Đội hình công thủ toàn diện cực kỳ dễ chơi! Cơ chế Tái Chế tự động chuyển các Mảnh Trang Bị chưa ghép thành Trang Bị Hoàn Chỉnh và cấp Lá Chắn ảo cực lớn cho cả đội.',
    stats: {
      winRate: 21.4,
      top4Rate: 64.8,
      pickRate: 1.35,
      avgPlacement: 3.25,
      trend: 'up',
    },
    coreChampionIds: ['jinx', 'sevika', 'gangplank', 'tristana', 'vi', 'vander'],
    positions: [
      // Row 0: Frontline
      { row: 0, col: 1, championId: 'vander', starLevel: 2, items: ['warmogs_armor', 'bramble_vest', 'sunfire_cape'], isMainTank: true },
      { row: 0, col: 3, championId: 'vi', starLevel: 2, items: ['gargoyle_stoneplate', 'crownguard'] },
      { row: 0, col: 5, championId: 'sevika', starLevel: 2, items: ['infinity_edge', 'bloodthirster', 'titan_resolve'], isSubCarry: true },
      // Row 1: Sub Tank
      { row: 1, col: 2, championId: 'singed', starLevel: 2, items: [] },
      // Row 3: Backline
      { row: 3, col: 0, championId: 'tristana', starLevel: 2, items: ['bf_sword'] },
      { row: 3, col: 2, championId: 'gangplank', starLevel: 2, items: ['recurve_bow'] },
      { row: 3, col: 6, championId: 'jinx', starLevel: 2, items: ['infinity_edge', 'last_whisper', 'guinsoos_rageblade'], isMainCarry: true },
    ],
    activeTraits: [
      { traitId: 'tai_che', count: 6 },
      { traitId: 'ban_manh', count: 2 },
      { traitId: 'dau_si', count: 2 },
      { traitId: 'ho_ve', count: 2 },
    ],
    componentPriority: ['bf_sword', 'recurve_bow', 'sparring_gloves', 'giant_belt', 'chain_vest'],
    augments: {
      silver: ['bac_tai_che_huy_hieu', 'bac_tro_cap'],
      gold: ['vang_khuyen_mai_danh_sach', 'vang_duong_duong_phat'],
      prismatic: ['kim_cuong_tai_che_hoan_hao', 'kim_cuong_ve_chong_sao'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Giữ máu bằng Tái Chế Early',
        boardOverview: 'Tristana + Powder + Singed + Trundle. Để lẻ 2 mảnh trang bị trên người Tristana & Singed.',
        recommendedUnits: ['tristana', 'powder', 'singed', 'violet'],
        earlyItems: ['infinity_edge', 'warmogs_armor'],
        actionPlan: 'Tận dụng lá chắn Tái Chế giữ chuỗi thắng dễ dàng.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Kẹp thêm Gangplank & Vi',
        boardOverview: 'Bộ khung 4 Tái Chế + 2 Đấu Sĩ. Tích trên 50 vàng.',
        recommendedUnits: ['tristana', 'gangplank', 'vi', 'vander', 'powder'],
        earlyItems: ['last_whisper', 'bramble_vest'],
        actionPlan: 'Giữ kinh tế tốt, không tốn tiền roll ở stage 3. Lên Level 8 ở 4-1 hoặc 4-2.',
      },
      {
        stage: 'Stage 4 (Lvl 8)',
        title: 'Xả tiền tìm Jinx 2 sao & Sevika',
        boardOverview: 'Chốt 6 Tái Chế + 2 Bắn Mảnh. Tối ưu 3 món chuẩn cho Jinx.',
        recommendedUnits: ['jinx', 'sevika', 'gangplank', 'tristana', 'vi', 'vander', 'singed'],
        earlyItems: ['guinsoos_rageblade'],
        actionPlan: 'Đảm bảo mỗi tướng phụ (Gangplank, Tristana) mang 1 mảnh thành phần lẻ để Tái Chế biến thành đồ hoàn chỉnh.',
      },
    ],
    positioningTips: [
      {
        title: 'Đặt Jinx góc an toàn',
        content: 'Đặt Jinx ở Hàng 3 góc bên phải (Ô 6). Đặt Tristana/Gangplank bên cạnh để chống đòn đánh móc câu hoặc sát thủ lướt vào.',
      },
      {
        title: 'Sevika gánh đòn phụ',
        content: 'Sevika xếp ở hàng 0 ô 5 cạnh Vi để tung chiêu càn quét đội hình địch nhanh chóng.',
      },
    ],
    counters: ['Chinh Phục Ambessa', 'Pháp Sư Heimerdinger'],
    weaknesses: ['Sát Thủ Ekko Phá Cách'],
  },
  {
    id: 'silco_hoa_ky',
    name: 'Silco & Heimerdinger Hóa Kỹ Shimmer',
    subtitle: 'Silco 4 Vàng / Heimerdinger / Singed 3 Sao - Độc Tố Sát Thương Rồng',
    tier: 'S',
    playstyle: 'Fast 8',
    difficulty: 'Khó',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Đội hình Pháp Sư Hóa Kỹ gây sát thương phép thiêu đốt diện rộng khổng lồ! Hòm độc tố Hóa Kỹ mang lại các trang bị biến đổi độc nhất cho dàn tank.',
    stats: {
      winRate: 17.5,
      top4Rate: 56.4,
      pickRate: 0.88,
      avgPlacement: 3.62,
      trend: 'stable',
    },
    coreChampionIds: ['silco', 'heimerdinger', 'singed', 'renata', 'vi', 'viktor'],
    positions: [
      // Row 0: Frontline
      { row: 0, col: 2, championId: 'singed', starLevel: 2, items: ['bramble_vest', 'dragons_claw', 'warmogs_armor'], isMainTank: true },
      { row: 0, col: 4, championId: 'vi', starLevel: 2, items: ['gargoyle_stoneplate', 'crownguard'] },
      // Row 1: Sub Tank
      { row: 1, col: 3, championId: 'renata', starLevel: 2, items: ['morellonomicon'] },
      // Row 3: Backline Mages
      { row: 3, col: 0, championId: 'heimerdinger', starLevel: 2, items: ['blue_buff', 'jeweled_gauntlet', 'rabadons_deathcap'], isSubCarry: true },
      { row: 3, col: 3, championId: 'silco', starLevel: 2, items: ['spear_of_shojin', 'jeweled_gauntlet', 'statikk_shiv'], isMainCarry: true },
      { row: 3, col: 6, championId: 'viktor', starLevel: 1, items: ['spear_of_shojin'] },
    ],
    activeTraits: [
      { traitId: 'hoa_ky', count: 5 },
      { traitId: 'phap_su', count: 4 },
      { traitId: 'thap_sang', count: 2 },
      { traitId: 'ho_ve', count: 2 },
    ],
    componentPriority: ['needlessly_large_rod', 'tear_of_the_goddess', 'bf_sword', 'giant_belt', 'chain_vest'],
    augments: {
      silver: ['bac_tro_cap', 'bac_ve_noi'],
      gold: ['vang_bi_mat_hoa_ky', 'vang_tiep_suc'],
      prismatic: ['kim_cuong_ve_chong_sao', 'kim_cuong_khuyen_mai_2_1'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Tích Độc Tố Hóa Kỹ Early',
        boardOverview: 'Singed + Renata + Powder + Amumu.',
        recommendedUnits: ['singed', 'renata', 'powder', 'amumu'],
        earlyItems: ['spear_of_shojin', 'bramble_vest'],
        actionPlan: 'Chơi 3 Hóa Kỹ sớm để tích độc tố mở hòm đồ Hóa Kỹ ở Stage 3.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Kẹp Pháp Sư gánh mid game',
        boardOverview: 'Renata + Singed + Zoe + Heimerdinger.',
        recommendedUnits: ['singed', 'renata', 'zoe', 'heimerdinger', 'vi'],
        earlyItems: ['jeweled_gauntlet', 'blue_buff'],
        actionPlan: 'Tối ưu Nước Mắt & Gậy Quá Khổ ghép Shojin/Bùa Xanh + Găng Bảo Thạch.',
      },
      {
        stage: 'Stage 4 (Lvl 8 - 9)',
        title: 'Hoàn thiện Silco 2 sao & Viktor',
        boardOverview: 'Chốt 5 Hóa Kỹ + 4 Pháp Sư.',
        recommendedUnits: ['silco', 'heimerdinger', 'singed', 'renata', 'vi', 'viktor'],
        earlyItems: ['statikk_shiv'],
        actionPlan: 'Bơm lọ Shimmer của Silco vào giữa đội hình địch. Viktor xả bão năng lượng quét sạch.',
      },
    ],
    positioningTips: [
      {
        title: 'Góc xả kỹ năng của Silco',
        content: 'Xếp Silco ở chính giữa hàng cuối (Ô 3, Hàng 3) để tầm tung chiêu bao phủ cả đội hình đối phương.',
      },
    ],
    counters: ['Hộ Vệ Tiên Phong', 'Vùng Dưới Bruisers'],
    weaknesses: ['Ambessa Chinh Phục khi có Áo Mới Choạng (QSS)'],
  },
  {
    id: 'underground_vander',
    name: 'Violet & Vander Dưới Cùng (Reroll Lvl 6)',
    subtitle: 'Vander 3 Sao / Violet 3 Sao / Powder - Trâu Bò Vùng Dưới',
    tier: 'S',
    playstyle: 'Reroll Lvl 6',
    difficulty: 'Dễ',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Chiến thuật Reroll ở Cấp 6 nhằm dát vàng Vander 3 sao và Violet 3 sao! Đội hình siêu trâu bò khó bị hạ gục nhờ lượng Máu tối đa khổng lồ và Hút Máu toàn phần từ Tộc Vùng Dưới.',
    stats: {
      winRate: 16.8,
      top4Rate: 59.1,
      pickRate: 0.92,
      avgPlacement: 3.52,
      trend: 'stable',
    },
    coreChampionIds: ['vander', 'violet', 'powder', 'scar', 'gangplank', 'vi'],
    positions: [
      // Row 0: Frontline
      { row: 0, col: 2, championId: 'vander', starLevel: 3, items: ['warmogs_armor', 'bramble_vest', 'dragons_claw'], isMainTank: true },
      { row: 0, col: 4, championId: 'violet', starLevel: 3, items: ['bloodthirster', 'titan_resolve', 'hand_of_justice'], isMainCarry: true },
      { row: 0, col: 5, championId: 'vi', starLevel: 2, items: ['sunfire_cape'] },
      // Row 1
      { row: 1, col: 3, championId: 'scar', starLevel: 2, items: [] },
      // Row 3
      { row: 3, col: 1, championId: 'powder', starLevel: 3, items: ['spear_of_shojin', 'last_whisper'], isSubCarry: true },
      { row: 3, col: 5, championId: 'gangplank', starLevel: 2, items: [] },
    ],
    activeTraits: [
      { traitId: 'vung_duoi', count: 4 },
      { traitId: 'dau_si', count: 4 },
      { traitId: 'phuc_kich', count: 2 },
    ],
    componentPriority: ['giant_belt', 'chain_vest', 'bf_sword', 'negatron_cloak', 'sparring_gloves'],
    augments: {
      silver: ['bac_ve_noi', 'bac_ap_thap'],
      gold: ['vang_hang_cho_tien_hoa', 'vang_khuyen_mai_danh_sach'],
      prismatic: ['kim_cuong_ve_chong_sao'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Tích 50 Vàng không mua XP',
        boardOverview: 'Chơi 4 Vùng Dưới / Đấu Sĩ sớm.',
        recommendedUnits: ['vander', 'violet', 'powder', 'singed'],
        earlyItems: ['warmogs_armor', 'bloodthirster'],
        actionPlan: 'Tích 50 Vàng nhanh nhất có thể. Không mua kinh nghiệm để tự nhiên lên cấp 6.',
      },
      {
        stage: 'Stage 3 (Lvl 6)',
        title: 'Slow Roll ở Cấp 6',
        boardOverview: 'Bắt tất cả Vander, Violet và Powder xuất hiện trong cửa hàng.',
        recommendedUnits: ['vander', 'violet', 'powder', 'scar', 'gangplank', 'singed'],
        earlyItems: ['titan_resolve', 'bramble_vest'],
        actionPlan: 'Mỗi vòng đấu roll duy trì trên 50 vàng cho đến khi Vander và Violet đạt 3 sao.',
      },
      {
        stage: 'Stage 4 (Lvl 7 - 8)',
        title: 'Đẩy cấp độ chốt thêm Vi & Sevika',
        boardOverview: 'Đẩy level 7/8 kẹp Vi để kích 4 Đấu Sĩ + 4 Vùng Dưới.',
        recommendedUnits: ['vander', 'violet', 'powder', 'scar', 'gangplank', 'vi'],
        earlyItems: ['dragons_claw'],
        actionPlan: 'Cho Vander gánh mọi sát thương frontline, Violet 3 sao càn quét đối thủ.',
      },
    ],
    positioningTips: [
      {
        title: 'Xếp Vander & Violet kề nhau',
        content: 'Để Vander đứng ô giữa (Ô 2) thu hút toàn bộ đòn đánh địch, Violet đứng ngay cạnh (Ô 4) để cản đòn và tung cú đấm sát thương bùng nổ.',
      },
    ],
    counters: ['Sát Thủ Ekko', 'Jinx Tái Chế'],
    weaknesses: ['Diệt Khổng Lồ (Giant Slayer) từ Carry đối phương'],
  },
  {
    id: 'viktor_academy',
    name: 'Viktor & Jayce Viện Hàn Lâm Tối Thượng',
    subtitle: 'Viktor 5 Vàng / Jayce / Heimerdinger / Loris - Cực Khống Cực Dame',
    tier: 'S+',
    playstyle: 'Fast 9',
    difficulty: 'Khó',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Đội hình Exodia siêu cấp đắt đỏ về late game! Sức mạnh trang bị Thần Thoại từ Tộc Viện Hàn Lâm kết hợp với lượng sát thương phép siêu vũ trụ của Viktor 5 vàng.',
    stats: {
      winRate: 23.1,
      top4Rate: 67.5,
      pickRate: 0.78,
      avgPlacement: 3.12,
      trend: 'up',
    },
    coreChampionIds: ['viktor', 'jayce', 'heimerdinger', 'loris', 'amumu', 'leblanc'],
    positions: [
      // Row 0: Frontline
      { row: 0, col: 2, championId: 'jayce', starLevel: 2, items: ['warmogs_armor', 'dragons_claw', 'bramble_vest'], isMainTank: true },
      { row: 0, col: 4, championId: 'loris', starLevel: 2, items: ['gargoyle_stoneplate', 'crownguard'] },
      // Row 1
      { row: 1, col: 3, championId: 'amumu', starLevel: 2, items: [] },
      // Row 3: Backline
      { row: 3, col: 0, championId: 'leblanc', starLevel: 2, items: ['blue_buff'] },
      { row: 3, col: 3, championId: 'viktor', starLevel: 2, items: ['spear_of_shojin', 'rabadons_deathcap', 'jeweled_gauntlet'], isMainCarry: true },
      { row: 3, col: 6, championId: 'heimerdinger', starLevel: 2, items: ['spear_of_shojin', 'statikk_shiv'], isSubCarry: true },
    ],
    activeTraits: [
      { traitId: 'thap_sang', count: 5 },
      { traitId: 'phap_su', count: 4 },
      { traitId: 'ho_ve', count: 2 },
    ],
    componentPriority: ['needlessly_large_rod', 'tear_of_the_goddess', 'giant_belt', 'negatron_cloak', 'chain_vest'],
    augments: {
      silver: ['bac_tro_cap'],
      gold: ['vang_duong_duong_phat', 'vang_tiep_suc'],
      prismatic: ['kim_cuong_khuyen_mai_2_1', 'kim_cuong_ve_chong_sao'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Đánh chuỗi thắng với Amumu & Loris',
        boardOverview: 'Amumu + Loris + Powder + Zoe.',
        recommendedUnits: ['amumu', 'loris', 'powder', 'zoe'],
        earlyItems: ['spear_of_shojin', 'warmogs_armor'],
        actionPlan: 'Đánh giữ máu mạnh nhất có thể để Fast 8/Fast 9.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Giữ 50 Vàng đẩy level 8 ở 4-2',
        boardOverview: 'Kẹp Heimerdinger gánh giữa trận.',
        recommendedUnits: ['amumu', 'loris', 'zoe', 'heimerdinger', 'swain'],
        earlyItems: ['jeweled_gauntlet', 'dragons_claw'],
        actionPlan: 'Không dừng lại roll lãng phí, tập trung tích tiền lên level 9.',
      },
      {
        stage: 'Stage 4 (Lvl 8 - 9)',
        title: 'Up Level 9 săn Viktor 2 & Jayce 2',
        boardOverview: 'Hoàn thiện 5 Viện Hàn Lâm + 4 Pháp Sư.',
        recommendedUnits: ['viktor', 'jayce', 'heimerdinger', 'loris', 'amumu', 'leblanc'],
        earlyItems: ['rabadons_deathcap'],
        actionPlan: 'Kích hoạt 3 đồ Thần Thoại cho Jayce, Viktor, Heimerdinger.',
      },
    ],
    positioningTips: [
      {
        title: 'Cổng tăng tốc của Jayce',
        content: 'Đặt Jayce hàng đầu ở Ô 2 để Cổng Tăng Tốc chiếu thẳng vào vị trí Viktor & Heimerdinger ở góc dưới.',
      },
    ],
    counters: ['Mọi đội hình Meta khác khi Viktor lên 2 sao'],
    weaknesses: ['Sát Thủ lướt tiếp cận góc sớm nếu xếp sai vị trí'],
  },
  {
    id: 'ekko_pha_cach',
    name: 'Ekko & Scar Phá Cách Sát Thủ',
    subtitle: 'Ekko 4 Vàng / Scar 3 Sao / Ambessa - Sát Thương Nhảy Tuyến Sau',
    tier: 'A+',
    playstyle: 'Fast 8',
    difficulty: 'Trung Bình',
    patchVersion: 'Set 13 - Patch 14.24',
    description: 'Đội hình cơ động cực cao! Ekko lướt qua toàn bộ dàn tank và đáp ngay xuống lưng gánh team của đối phương, xóa sổ carry trong 1 nốt nhạc.',
    stats: {
      winRate: 15.8,
      top4Rate: 54.2,
      pickRate: 0.85,
      avgPlacement: 3.78,
      trend: 'stable',
    },
    coreChampionIds: ['ekko', 'scar', 'ambessa', 'vi', 'violet', 'gangplank'],
    positions: [
      // Row 0
      { row: 0, col: 2, championId: 'scar', starLevel: 2, items: ['crownguard', 'sunfire_cape', 'warmogs_armor'], isMainTank: true },
      { row: 0, col: 4, championId: 'vi', starLevel: 2, items: ['gargoyle_stoneplate'] },
      // Row 1
      { row: 1, col: 1, championId: 'ekko', starLevel: 2, items: ['bloodthirster', 'hand_of_justice', 'jeweled_gauntlet'], isMainCarry: true },
      { row: 1, col: 5, championId: 'ambessa', starLevel: 2, items: ['bloodthirster', 'titan_resolve'], isSubCarry: true },
      // Row 3
      { row: 3, col: 3, championId: 'gangplank', starLevel: 2, items: [] },
      { row: 3, col: 6, championId: 'powder', starLevel: 2, items: [] },
    ],
    activeTraits: [
      { traitId: 'pha_cach', count: 3 },
      { traitId: 'sat_thu', count: 4 },
      { traitId: 'dau_si', count: 2 },
    ],
    componentPriority: ['sparring_gloves', 'bf_sword', 'tear_of_the_goddess', 'needlessly_large_rod', 'chain_vest'],
    augments: {
      silver: ['bac_tro_cap', 'bac_ve_noi'],
      gold: ['vang_tiep_suc', 'vang_duong_duong_phat'],
      prismatic: ['kim_cuong_ve_chong_sao'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Khởi đầu với Sát Thủ Early',
        boardOverview: 'Powder + Violet + Scar + Trundle.',
        recommendedUnits: ['powder', 'violet', 'scar', 'singed'],
        earlyItems: ['hand_of_justice', 'sunfire_cape'],
        actionPlan: 'Chơi Phá Cách giữ máu.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Gom Scar & Ambessa',
        boardOverview: 'Scar + Violet + Ambessa + Gangplank.',
        recommendedUnits: ['scar', 'violet', 'ambessa', 'gangplank', 'vi'],
        earlyItems: ['bloodthirster', 'jeweled_gauntlet'],
        actionPlan: 'Tích tiền lên Level 8 sớm.',
      },
      {
        stage: 'Stage 4 (Lvl 8)',
        title: 'Chốt Ekko 2 sao',
        boardOverview: '3 Phá Cách + 4 Sát Thủ.',
        recommendedUnits: ['ekko', 'scar', 'ambessa', 'vi', 'violet', 'gangplank'],
        earlyItems: ['jeweled_gauntlet'],
        actionPlan: 'Soi nhà đối phương để xếp Ekko nhảy đúng góc Carry chính của kẻ địch.',
      },
    ],
    positioningTips: [
      {
        title: 'Bắt bài vị trí Carry địch',
        content: 'Nhìn bản đồ đối phương mỗi vòng đấu: Nếu Carry địch xếp góc bên phải, xếp Ekko ở ô Hàng 1 bên trái để cú lướt đáp thẳng vào góc đó.',
      },
    ],
    counters: ['Bắn Mảnh Jinx', 'Pháp Sư Silco'],
    weaknesses: ['Hộ Vệ Vander trâu bò bao bọc góc tốt'],
  },
];

export function getMetaCompById(id: string): MetaComp | undefined {
  return META_COMPS.find((c) => c.id === id);
}

import { MetaComp } from '@/types';

const PATCH = 'Set 17 - Patch 17.8';

export const META_COMPS: MetaComp[] = [
  {
    id: 'anima_fiora',
    name: '5 Siêu Thú Fiora',
    subtitle: 'Lose-streak farm Linh Kiện → Fiora / Jinx / Aurora cap cực mạnh',
    tier: 'S+',
    playstyle: 'Fast 8',
    difficulty: 'Khó',
    patchVersion: PATCH,
    description:
      'Anima farm Tech từ thua trận và hạ gục, cash-out Anima Weapon liên tục. Hit 5 Anima trước Stage 4 (cần emblem hoặc Fiora sớm) gần như chốt game. Board flex quanh Fiora, Jinx 3 hoặc Aurora 3.',
    stats: {
      winRate: 18.4,
      top4Rate: 59.2,
      pickRate: 0.42,
      avgPlacement: 3.95,
      trend: 'up',
    },
    coreChampionIds: ['fiora', 'jinx', 'aurora', 'illaoi', 'briar', 'tahm_kench'],
    positions: [
      { row: 0, col: 1, championId: 'illaoi', starLevel: 2, items: ['warmogs_armor', 'sunfire_cape', 'gargoyle_stoneplate'], isMainTank: true },
      { row: 0, col: 3, championId: 'tahm_kench', starLevel: 2, items: ['bramble_vest', 'dragons_claw'] },
      { row: 0, col: 5, championId: 'briar', starLevel: 2, items: [] },
      { row: 2, col: 2, championId: 'jinx', starLevel: 2, items: ['infinity_edge', 'last_whisper'], isSubCarry: true },
      { row: 3, col: 0, championId: 'aurora', starLevel: 2, items: ['spear_of_shojin', 'jeweled_gauntlet'] },
      { row: 3, col: 5, championId: 'fiora', starLevel: 2, items: ['edge_of_night', 'infinity_edge', 'bloodthirster'], isMainCarry: true },
    ],
    activeTraits: [
      { traitId: 'anima', count: 5 },
      { traitId: 'vanguard', count: 2 },
      { traitId: 'challenger', count: 2 },
      { traitId: 'brawler', count: 2 },
    ],
    componentPriority: ['bf_sword', 'chain_vest', 'sparring_gloves', 'recurve_bow', 'giant_belt'],
    augments: {
      silver: ['bac_anima_crest', 'bac_tro_cap', 'bac_component_buffer'],
      gold: ['vang_hang_cho_tien_hoa', 'vang_tiep_suc', 'vang_artifact_armory'],
      prismatic: ['kim_cuong_anima_soul', 'kim_cuong_khuyen_mai_2_1'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Mở Anima / chuẩn bị emblem',
        boardOverview: 'Giữ Briar + Jinx + tank rẻ. Nếu có Huy Hiệu Anima thì chuẩn bị roll 3-2.',
        recommendedUnits: ['briar', 'jinx', 'illaoi', 'leona'],
        earlyItems: ['edge_of_night', 'sunfire_cape'],
        actionPlan:
          'Ưu tiên lose-streak có kiểm soát để farm Tech. Không force nếu thiếu emblem / Fiora sớm.',
      },
      {
        stage: 'Stage 3 (Lvl 6 - 7)',
        title: 'Roll 5 Anima nếu đủ điều kiện',
        boardOverview: 'Hit 5 Anima càng sớm càng thắng. Flex tank bằng Illaoi / Tahm.',
        recommendedUnits: ['briar', 'jinx', 'aurora', 'illaoi', 'fiora'],
        earlyItems: ['infinity_edge', 'bloodthirster'],
        actionPlan:
          'Có emblem → roll 3-2 tìm 5 Anima. Thấy Fiora sớm cũng có thể pivot. Cash-out Weapon khi tiện, đừng greed quá.',
      },
      {
        stage: 'Stage 4-5 (Lvl 8 - 9)',
        title: 'Cap 5-cost & Weapon',
        boardOverview: 'Giữ 5 Anima, thay unit rẻ bằng Fiora / Graves / Blitz linh hoạt theo cash-out.',
        recommendedUnits: ['fiora', 'jinx', 'aurora', 'illaoi', 'tahm_kench', 'graves'],
        earlyItems: ['last_whisper', 'warmogs_armor'],
        actionPlan: 'Lên 9 chơi 5-cost. Scout lobby, chơi phòng nếu có 3 sao 4/5 vàng.',
      },
    ],
    positioningTips: [
      {
        title: 'Fiora đối diện carry',
        content:
          'Đặt Fiora mép để dash Vital vào carry đối phương. Illaoi/Tahm đứng giữa hút sát thương.',
      },
      {
        title: 'Flex theo Weapon',
        content:
          'Anima Weapon có thể đổi vai trò backline/frontline — luôn ưu tiên item hóa đúng unit vừa cash-out.',
      },
    ],
    counters: ['Bài thiếu anti-heal trước Fiora', 'Lobby chậm Fast 9'],
    weaknesses: ['Thiếu emblem / Fiora sớm', 'Bị contest Anima nặng', 'Win-streak ép không farm Tech'],
  },

  {
    id: 'zoe_conduit_reroll',
    name: 'Zoe Dẫn Truyền Reroll',
    subtitle: 'Zoe 3 + Leona / Morde frontline — Concentration = S+',
    tier: 'S+',
    playstyle: 'Reroll Lvl 6',
    difficulty: 'Dễ',
    patchVersion: PATCH,
    description:
      'Slow-roll cấp 6 quanh Zoe + Leona + Mordekaiser. Concentration augment đẩy bài lên S+. Late game hướng 5 Conduit với Viktor / Aurelion Sol / Morgana.',
    stats: {
      winRate: 16.8,
      top4Rate: 60.1,
      pickRate: 0.85,
      avgPlacement: 3.88,
      trend: 'up',
    },
    coreChampionIds: ['zoe', 'leona', 'mordekaiser', 'viktor', 'gragas', 'morgana'],
    positions: [
      { row: 0, col: 1, championId: 'leona', starLevel: 3, items: ['gargoyle_stoneplate', 'warmogs_armor', 'gargoyle_stoneplate'], isMainTank: true },
      { row: 0, col: 3, championId: 'mordekaiser', starLevel: 2, items: ['dragons_claw', 'bramble_vest'] },
      { row: 0, col: 5, championId: 'gragas', starLevel: 2, items: [] },
      { row: 3, col: 0, championId: 'viktor', starLevel: 2, items: ['spear_of_shojin'], isSubCarry: true },
      { row: 3, col: 3, championId: 'zoe', starLevel: 3, items: ['rabadons_deathcap', 'morellonomicon', 'archangels_staff'], isMainCarry: true },
      { row: 3, col: 6, championId: 'morgana', starLevel: 2, items: ['warmogs_armor'] },
    ],
    activeTraits: [
      { traitId: 'arbiter', count: 2 },
      { traitId: 'conduit', count: 3 },
      { traitId: 'vanguard', count: 4 },
      { traitId: 'psionic', count: 2 },
    ],
    componentPriority: ['needlessly_large_rod', 'tear_of_the_goddess', 'giant_belt', 'negatron_cloak', 'chain_vest'],
    augments: {
      silver: ['bac_tro_cap', 'bac_component_buffer', 'bac_anima_crest'],
      gold: ['vang_concentration', 'vang_conduit_heart', 'vang_hang_cho_tien_hoa'],
      prismatic: ['kim_cuong_khuyen_mai_2_1', 'kim_cuong_anima_soul'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Tempo Zoe + Leona',
        boardOverview: 'Mở mạnh quanh Zoe / Leona / Morde. Tránh lose-streak trừ khi có điều kiện đặc biệt.',
        recommendedUnits: ['zoe', 'leona', 'mordekaiser', 'nasus'],
        earlyItems: ['rabadons_deathcap', 'gargoyle_stoneplate'],
        actionPlan: 'Giữ HP. Concentration là tín hiệu force mạnh nhất.',
      },
      {
        stage: 'Stage 3 (Lvl 6)',
        title: 'Slow-roll ổn định',
        boardOverview: '3-2 roll xuống ổn định Zoe 2 / Morde 2, hướng Zoe 3 + Leona 3.',
        recommendedUnits: ['zoe', 'leona', 'mordekaiser', 'viktor', 'gragas'],
        earlyItems: ['morellonomicon', 'archangels_staff'],
        actionPlan: 'Slow-roll cấp 6. 4 Vanguard + 3 Conduit giữ streak Stage 3.',
      },
      {
        stage: 'Stage 4-5 (Lvl 7 - 8)',
        title: 'Viktor 3 hoặc 5 Conduit',
        boardOverview: 'Hit Zoe 3 rồi level lấy Morgana / Asol / 5 Conduit.',
        recommendedUnits: ['zoe', 'viktor', 'morgana', 'aurelion_sol', 'leona'],
        earlyItems: ['spear_of_shojin', 'warmogs_armor'],
        actionPlan: 'Đủ copy thì săn Viktor 3. Không thì lên 8–9 chốt 5 Conduit càng sớm càng tốt.',
      },
    ],
    positioningTips: [
      {
        title: 'Zoe cùng phía carry địch',
        content: 'Xếp Zoe (và Viktor) cùng phía carry đối phương để Paddle Star / Psionic Storm snipe.',
      },
      {
        title: 'Leona ôm giữa',
        content: 'Leona tank chính giữa hoặc hơi lệch về phía carry để giữ Zoe sống lâu.',
      },
    ],
    counters: ['Lobby thiếu AP contest', 'Có Concentration sớm'],
    weaknesses: ['Thiếu 2 bộ đồ carry + tank', 'Bị contest Zoe nặng', 'Late thiếu 5 Conduit'],
  },

  {
    id: 'nova_akali',
    name: 'N.O.V.A. Akali Kindred',
    subtitle: 'Akali 3 stall DoT — bắt buộc Hextech Gunblade',
    tier: 'S+',
    playstyle: 'Reroll Lvl 6',
    difficulty: 'Trung Bình',
    patchVersion: PATCH,
    description:
      'Bài stall chứ không phải burst. Damage chính đến từ N.O.V.A. Strike + bleed của Akali. Cần Gunblade + AD multiplier + tank chất lượng cho Jax/Morgana. Hit 5 N.O.V.A. càng sớm càng mạnh.',
    stats: {
      winRate: 12.3,
      top4Rate: 58.3,
      pickRate: 0.6,
      avgPlacement: 4.1,
      trend: 'stable',
    },
    coreChampionIds: ['akali', 'kindred', 'jax', 'aatrox', 'caitlyn', 'maokai', 'morgana'],
    positions: [
      { row: 0, col: 0, championId: 'jax', starLevel: 3, items: ['gargoyle_stoneplate', 'gargoyle_stoneplate', 'crownguard'], isMainTank: true },
      { row: 0, col: 2, championId: 'maokai', starLevel: 2, items: ['warmogs_armor'] },
      { row: 0, col: 4, championId: 'aatrox', starLevel: 2, items: [] },
      { row: 1, col: 5, championId: 'akali', starLevel: 3, items: ['hextech_gunblade', 'deathblade', 'titan_resolve'], isMainCarry: true },
      { row: 3, col: 0, championId: 'caitlyn', starLevel: 2, items: [] },
      { row: 3, col: 3, championId: 'kindred', starLevel: 2, items: ['guinsoos_rageblade'], isSubCarry: true },
      { row: 3, col: 6, championId: 'morgana', starLevel: 2, items: [] },
    ],
    activeTraits: [
      { traitId: 'nova', count: 5 },
      { traitId: 'bastion', count: 2 },
      { traitId: 'marauder', count: 2 },
      { traitId: 'challenger', count: 2 },
      { traitId: 'brawler', count: 2 },
    ],
    componentPriority: ['bf_sword', 'negatron_cloak', 'sparring_gloves', 'chain_vest', 'recurve_bow'],
    augments: {
      silver: ['bac_nova_crest', 'bac_component_buffer', 'bac_tro_cap'],
      gold: ['vang_artifact_armory', 'vang_tiep_suc', 'vang_hang_cho_tien_hoa'],
      prismatic: ['kim_cuong_khuyen_mai_2_1', 'kim_cuong_anima_soul'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2 (Lvl 4 - 5)',
        title: 'Opener Akali + item check',
        boardOverview: 'Chỉ commit khi nhìn thấy đường đến Gunblade + AD item + tank items.',
        recommendedUnits: ['akali', 'aatrox', 'caitlyn', 'jax'],
        earlyItems: ['hextech_gunblade', 'gargoyle_stoneplate'],
        actionPlan: 'Item-strict. Sai itemization = D-tier — sẵn sàng pivot.',
      },
      {
        stage: 'Stage 3 (Lvl 6)',
        title: 'Slow-roll Akali / Jax',
        boardOverview: '3-2 ổn định rồi slow-roll Akali 3 + Jax 3.',
        recommendedUnits: ['akali', 'jax', 'aatrox', 'caitlyn', 'maokai'],
        earlyItems: ['deathblade', 'titan_resolve'],
        actionPlan: 'Chậm nhất 4-1 phải có đủ item Akali. Có 5 N.O.V.A. + Akali 3 là mạnh Stage 4.',
      },
      {
        stage: 'Stage 4-5',
        title: '5 N.O.V.A. + Kindred / Morgana',
        boardOverview: 'Level lấy Kindred; emblem N.O.V.A. cho phép bỏ Caitlyn sớm.',
        recommendedUnits: ['akali', 'kindred', 'jax', 'morgana', 'maokai', 'belveth'],
        earlyItems: ['crownguard', 'guinsoos_rageblade'],
        actionPlan:
          'Giữ Akali sống lâu để DoT tick. Không cần anti-heal (Wound từ N.O.V.A. Strike).',
      },
    ],
    positioningTips: [
      {
        title: 'Akali tránh carry chính diện',
        content:
          'Đặt Akali phía đối diện carry địch, tank chính đứng chắn phía carry — mục tiêu là stall đến giây thứ 6+.',
      },
      {
        title: 'Aatrox shred/sunder',
        content: 'N.O.V.A. buff của Aatrox đã shred/sunder — không cần Last Whisper / Morello trên Akali.',
      },
    ],
    counters: ['Đủ Gunblade + Deathblade sớm', 'Artifact Prowler\'s / Silvermere'],
    weaknesses: ['Sai item (thiếu Gunblade)', 'Bị burst trước N.O.V.A. Strike', 'Contest Akali'],
  },

  {
    id: 'stargazer_xayah',
    name: 'Chiêm Tinh Xayah',
    subtitle: 'The Mountain — Xayah Fast 8 + hex Chòm Sao',
    tier: 'S',
    playstyle: 'Fast 8',
    difficulty: 'Trung Bình',
    patchVersion: PATCH,
    description:
      'Fast 8 chuẩn quanh Xayah Sniper + frontline Nunu / Shen / Rhaast / Morde. Stargazer Constellation buff hex — xếp đúng ô là tăng ceiling rõ. Một trong những bài 1-trick ổn định Patch 17.8.',
    stats: {
      winRate: 23.1,
      top4Rate: 56.0,
      pickRate: 0.08,
      avgPlacement: 4.06,
      trend: 'up',
    },
    coreChampionIds: ['xayah', 'nunu', 'riven', 'jhin', 'shen', 'rhaast', 'jax', 'mordekaiser'],
    positions: [
      { row: 0, col: 1, championId: 'nunu', starLevel: 2, items: ['warmogs_armor', 'gargoyle_stoneplate', 'sunfire_cape'], isMainTank: true },
      { row: 0, col: 3, championId: 'shen', starLevel: 2, items: ['bramble_vest', 'dragons_claw'] },
      { row: 0, col: 5, championId: 'rhaast', starLevel: 2, items: ['titan_resolve'] },
      { row: 1, col: 2, championId: 'jax', starLevel: 2, items: [] },
      { row: 1, col: 4, championId: 'mordekaiser', starLevel: 2, items: [] },
      { row: 3, col: 0, championId: 'riven', starLevel: 2, items: ['bloodthirster'] },
      { row: 3, col: 3, championId: 'jhin', starLevel: 1, items: [] },
      { row: 3, col: 6, championId: 'xayah', starLevel: 2, items: ['guinsoos_rageblade', 'infinity_edge', 'last_whisper'], isMainCarry: true },
    ],
    activeTraits: [
      { traitId: 'stargazer', count: 5 },
      { traitId: 'bastion', count: 2 },
      { traitId: 'vanguard', count: 2 },
      { traitId: 'sniper', count: 2 },
      { traitId: 'timebreaker', count: 2 },
    ],
    componentPriority: ['recurve_bow', 'bf_sword', 'sparring_gloves', 'giant_belt', 'chain_vest'],
    augments: {
      silver: ['bac_stargazer_crest', 'bac_tro_cap', 'bac_component_buffer'],
      gold: ['vang_tiep_suc', 'vang_hang_cho_tien_hoa', 'vang_artifact_armory'],
      prismatic: ['kim_cuong_constellation', 'kim_cuong_khuyen_mai_2_1'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2-3',
        title: 'Stargazer opener',
        boardOverview: 'Talon / Twisted Fate / Jax giữ nhịp; slam AD cho holder rồi chuyển Xayah.',
        recommendedUnits: ['talon', 'twisted_fate', 'jax', 'lulu'],
        earlyItems: ['guinsoos_rageblade', 'sunfire_cape'],
        actionPlan: 'Econ chuẩn Fast 8. Quan sát Constellation để xếp hex sớm.',
      },
      {
        stage: 'Stage 4 (Lvl 8)',
        title: 'Roll Xayah 2 + Nunu 2',
        boardOverview: 'Chốt 5 Stargazer + frontline dày. Jhin / Shen là cap cao.',
        recommendedUnits: ['xayah', 'nunu', 'riven', 'jax', 'mordekaiser', 'shen'],
        earlyItems: ['infinity_edge', 'last_whisper'],
        actionPlan: '4-1/4-2 roll ổn định. Ưu tiên Xayah 2 trước khi tham lam 5-cost.',
      },
      {
        stage: 'Stage 5 (Lvl 9)',
        title: 'Jhin / Vex flex',
        boardOverview: 'Thêm Jhin hoặc Vex tùy đồ; giữ Xayah làm carry chính nếu AD.',
        recommendedUnits: ['xayah', 'jhin', 'shen', 'nunu', 'vex'],
        earlyItems: ['deathblade', 'gargoyle_stoneplate'],
        actionPlan: 'Lên 9 khi ổn định. Đứng đúng hex Constellation là ưu tiên số 1.',
      },
    ],
    positioningTips: [
      {
        title: 'Xayah góc xa',
        content: 'Sniper amp theo khoảng cách — để Xayah góc xa frontline, cách tank 3–4 hex nếu có thể.',
      },
      {
        title: 'Hex Constellation',
        content: 'Mỗi ván pattern hex khác nhau. Scout board trước combat và đứng đúng ô buff.',
      },
    ],
    counters: ['Lobby ít AD contest', 'Hit crest Stargazer'],
    weaknesses: ['Constellation xấu + xếp sai hex', 'Thiếu tank item', 'Assassin dig góc'],
  },

  {
    id: 'space_groove_nami',
    name: 'Hành Tinh Nami',
    subtitle: 'Nami Fast 8 + Ornn / Blitzcrank engine Phiêu',
    tier: 'S',
    playstyle: 'Fast 8',
    difficulty: 'Khó',
    patchVersion: PATCH,
    description:
      'Bài Space Groove lấy Nami làm carry phép, Ornn forge đồ/Radiant, Blitzcrank và Nasus giữ Groove. Cần hiểu nhịp The Groove và vị trí knock-up để Samira/Nami nổ.',
    stats: {
      winRate: 16.4,
      top4Rate: 56.1,
      pickRate: 0.31,
      avgPlacement: 4.16,
      trend: 'stable',
    },
    coreChampionIds: ['nami', 'ornn', 'blitzcrank', 'riven', 'shen', 'tahm_kench', 'gwen', 'pantheon'],
    positions: [
      { row: 0, col: 1, championId: 'ornn', starLevel: 2, items: ['bramble_vest', 'dragons_claw', 'gargoyle_stoneplate'], isMainTank: true },
      { row: 0, col: 3, championId: 'tahm_kench', starLevel: 2, items: ['warmogs_armor'] },
      { row: 0, col: 5, championId: 'blitzcrank', starLevel: 2, items: ['sunfire_cape'], isSubCarry: true },
      { row: 1, col: 2, championId: 'pantheon', starLevel: 2, items: [] },
      { row: 1, col: 4, championId: 'shen', starLevel: 2, items: [] },
      { row: 3, col: 0, championId: 'gwen', starLevel: 2, items: [] },
      { row: 3, col: 3, championId: 'riven', starLevel: 2, items: ['bloodthirster'] },
      { row: 3, col: 6, championId: 'nami', starLevel: 2, items: ['spear_of_shojin', 'rabadons_deathcap', 'jeweled_gauntlet'], isMainCarry: true },
    ],
    activeTraits: [
      { traitId: 'space_groove', count: 5 },
      { traitId: 'bastion', count: 2 },
      { traitId: 'vanguard', count: 2 },
      { traitId: 'rogue', count: 2 },
      { traitId: 'brawler', count: 2 },
    ],
    componentPriority: ['tear_of_the_goddess', 'needlessly_large_rod', 'sparring_gloves', 'chain_vest', 'negatron_cloak'],
    augments: {
      silver: ['bac_tro_cap', 'bac_component_buffer', 'bac_stargazer_crest'],
      gold: ['vang_space_groove_crown', 'vang_tiep_suc', 'vang_conduit_heart'],
      prismatic: ['kim_cuong_khuyen_mai_2_1', 'kim_cuong_constellation'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2-3',
        title: 'Groove opener',
        boardOverview: 'Nasus / Teemo / Gwen giữ Space Groove sớm; slam tank cho Ornn holder.',
        recommendedUnits: ['nasus', 'teemo', 'gwen', 'ornn'],
        earlyItems: ['spear_of_shojin', 'bramble_vest'],
        actionPlan: 'Fast 8 chuẩn. Ưu tiên AP components cho Nami.',
      },
      {
        stage: 'Stage 4 (Lvl 8)',
        title: 'Nami 2 + Ornn 2',
        boardOverview: 'Chốt 5 Space Groove. Blitzcrank là unit thắng combat quan trọng.',
        recommendedUnits: ['nami', 'ornn', 'riven', 'tahm_kench', 'gwen', 'pantheon'],
        earlyItems: ['rabadons_deathcap', 'jeweled_gauntlet'],
        actionPlan: 'Roll Nami 2. Ornn forge giúp ổn định item mid-fight.',
      },
      {
        stage: 'Stage 5',
        title: 'Blitzcrank / Shen cap',
        boardOverview: 'Thêm Blitz + Shen; có thể flex Samira nếu dư AD.',
        recommendedUnits: ['nami', 'blitzcrank', 'shen', 'ornn', 'samira'],
        earlyItems: ['warmogs_armor', 'archangels_staff'],
        actionPlan: 'Lên 9 khi econ cho phép. Giữ Nami góc an toàn khỏi dig.',
      },
    ],
    positioningTips: [
      {
        title: 'Nami góc + Blitz giữa clump',
        content: 'Blitz muốn đập vào cụm địch; Nami đứng góc xa để Bubble Pop không bị dig sớm.',
      },
      {
        title: 'Tận dụng knock-up',
        content: 'Samira/Nami hưởng lợi khi có knock-up — đừng tách Blitz quá xa frontline.',
      },
    ],
    counters: ['Hit Ornn forge đẹp', 'Lobby ít magic shred'],
    weaknesses: ['Khó chơi cho người mới', 'Nami bị dig', 'Thiếu AP item'],
  },

  {
    id: 'conduit_miss_fortune',
    name: 'Dẫn Truyền Miss Fortune',
    subtitle: 'MF Mode Dẫn Truyền — roll cấp 7 cùng Viktor / Ornn / Rhaast',
    tier: 'S',
    playstyle: 'Reroll Lvl 7',
    difficulty: 'Dễ',
    patchVersion: PATCH,
    description:
      'Theo MetaTFT Patch 17.8, Conduit Miss Fortune đang top Avg Placement. Chọn Mode Conduit cho MF, ổn định cấp 7 với Viktor, Ornn, Maokai, Rhaast, Gragas, Aatrox — bài dễ vào và winrate ổn.',
    stats: {
      winRate: 14.8,
      top4Rate: 58.8,
      pickRate: 0.18,
      avgPlacement: 4.02,
      trend: 'up',
    },
    coreChampionIds: ['miss_fortune', 'viktor', 'ornn', 'maokai', 'rhaast', 'gragas', 'aatrox'],
    positions: [
      { row: 0, col: 1, championId: 'ornn', starLevel: 2, items: ['bramble_vest', 'dragons_claw', 'gargoyle_stoneplate'], isMainTank: true },
      { row: 0, col: 3, championId: 'maokai', starLevel: 2, items: ['warmogs_armor'] },
      { row: 0, col: 5, championId: 'rhaast', starLevel: 2, items: ['titan_resolve'] },
      { row: 1, col: 2, championId: 'gragas', starLevel: 2, items: [] },
      { row: 1, col: 4, championId: 'aatrox', starLevel: 2, items: [] },
      { row: 3, col: 1, championId: 'viktor', starLevel: 2, items: ['spear_of_shojin'], isSubCarry: true },
      { row: 3, col: 5, championId: 'miss_fortune', starLevel: 2, items: ['guinsoos_rageblade', 'last_whisper', 'infinity_edge'], isMainCarry: true },
    ],
    activeTraits: [
      { traitId: 'gun_goddess', count: 1 },
      { traitId: 'conduit', count: 2 },
      { traitId: 'bastion', count: 2 },
      { traitId: 'brawler', count: 2 },
      { traitId: 'nova', count: 2 },
      { traitId: 'psionic', count: 2 },
    ],
    componentPriority: ['recurve_bow', 'bf_sword', 'sparring_gloves', 'chain_vest', 'giant_belt'],
    augments: {
      silver: ['bac_tro_cap', 'bac_component_buffer', 'bac_nova_crest'],
      gold: ['vang_conduit_heart', 'vang_hang_cho_tien_hoa', 'vang_tiep_suc'],
      prismatic: ['kim_cuong_khuyen_mai_2_1', 'kim_cuong_constellation'],
    },
    levelingRoadmap: [
      {
        stage: 'Stage 2-3',
        title: 'MF opener + tank',
        boardOverview: 'Giữ Miss Fortune sớm, slam Rageblade/IE. Frontline Aatrox / Gragas / Ornn.',
        recommendedUnits: ['miss_fortune', 'aatrox', 'gragas', 'ornn'],
        earlyItems: ['guinsoos_rageblade', 'bramble_vest'],
        actionPlan: 'Chọn Mode Conduit. Econ hướng level 7 ổn định.',
      },
      {
        stage: 'Stage 4 (Lvl 7)',
        title: 'Roll MF 2 / Viktor 2',
        boardOverview: 'Ổn định 7 unit: MF + Viktor + dàn tank Conduit/Bastion/Brawler.',
        recommendedUnits: ['miss_fortune', 'viktor', 'ornn', 'maokai', 'rhaast', 'gragas', 'aatrox'],
        earlyItems: ['infinity_edge', 'last_whisper'],
        actionPlan: 'Slow-roll hoặc roll ổn định cấp 7. Ưu tiên MF 2 trước.',
      },
      {
        stage: 'Stage 5 (Lvl 8+)',
        title: 'Thêm cap Conduit',
        boardOverview: 'Lên 8 lấy Asol / Morgana nếu cần ceiling cao hơn.',
        recommendedUnits: ['miss_fortune', 'viktor', 'aurelion_sol', 'ornn', 'morgana'],
        earlyItems: ['deathblade', 'warmogs_armor'],
        actionPlan: 'Khi đã ổn định Top 4 tempo, level lấy 5-cost flex.',
      },
    ],
    positioningTips: [
      {
        title: 'MF góc Sniper-style',
        content: 'Dù Mode Conduit, MF vẫn muốn khoảng cách — đặt góc, tank dày phía trước.',
      },
      {
        title: 'Viktor cùng phía',
        content: 'Psionic Storm của Viktor đi theo cụm địch — xếp hỗ trợ phía MF đang aim.',
      },
    ],
    counters: ['Item AD đẹp sớm', 'Lobby ít gunner contest'],
    weaknesses: ['Quên chọn Mode Conduit', 'Frontline mỏng', 'Bị dig góc'],
  },
];

export function getMetaCompById(id: string): MetaComp | undefined {
  return META_COMPS.find((c) => c.id === id);
}

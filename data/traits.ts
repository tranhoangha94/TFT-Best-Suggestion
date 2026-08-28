import { Trait } from '@/types';

export const TFT_TRAITS: Trait[] = [
  {
    id: "attuned",
    name: "Hòa Hợp",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_attuned.png",
    type: "origin",
    description:
      "Alune mạnh nhất của bạn sẽ chuyển sang một pha trăng mới sau mỗi lần thi triển. Khi mặt trăng ở pha bán nguyệt hoặc khuyết hơn, đội của bạn nhận @Durability*100@% Chống Chịu. Khi ở những pha còn lại, đội của bạn nhận @DamageAmp*100@% Khuếch Đại Sát Thương.",
    color: "from-indigo-200 to-violet-600",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "avatar",
    name: "Thế Thần",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_avatar.png",
    type: "origin",
    description:
      "Sở hữu một tướng Thế Thần sẽ biến mọi tướng Thế Thần khác trong cửa hàng của bạn về Tộc/Hệ của tướng Thế Thần đó. Tộc/Hệ được chọn của tướng Thế Thần sẽ được tính gấp đôi cho các mốc thưởng Tộc/Hệ.",
    color: "from-yellow-200 to-amber-500",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "blackthorn",
    name: "Gai Đen",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_oldgod.png",
    type: "origin",
    description:
      "Đồng minh trên ô Gai Đen sẽ bị hiến tế trước khi giao tranh, tăng Máu cho các tướng của bạn. Tướng Gai Đen nhận thêm chỉ số dựa trên Vai Trò, Cấp Sao và Giá của vật tế. Health@ %i:scaleHealth%; Hiệu ứng cộng thêm mạnh hơn @StatMultiplier*100@% ...",
    color: "from-violet-500 to-purple-900",
    breakpoints: [
      { count: 2, description: "Bronze: Health 175.0" },
      { count: 4, description: "Silver: Health 300.0, StatMultiplier 30%" },
      { count: 6, description: "Gold: Health 550.0, StatMultiplier 60%" }
    ],
  },
  {
    id: "blossom",
    name: "Hoa Linh",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_blossom.png",
    type: "origin",
    description:
      "Sau giao tranh, các Tinh Linh của bạn được cường hóa. Tướng Hoa Linh nhận thêm Sức Mạnh Công Kích, Sức Mạnh Phép Thuật và @BonusHealth*100@% Máu tối đa. :scaleAD%%i:scaleAP% @ADAP*100@% %i:scaleAD%%i:scaleAP% (@M...",
    color: "from-pink-400 to-rose-700",
    breakpoints: [
      { count: 3, description: "Bronze: ADAP 12%" },
      { count: 5, description: "Silver: ADAP 30%" },
      { count: 7, description: "Gold: ADAP 40%, GoldPerCharmPurchased 400%" },
      { count: 9, description: "Gold: ADAP 45%" },
      { count: 11, description: "Chromatic: ADAP 100%" }
    ],
  },
  {
    id: "bounty_seeker",
    name: "Săn Thưởng",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_bountyseeker.png",
    type: "origin",
    description:
      "Chọn một nhiệm vụ. Draven mạnh nhất của bạn có thể hoàn thành nhiệm vụ săn thưởng để nhận phần thưởng tương ứng. Sau khi hoàn thành một nhiệm vụ săn thưởng, hãy chọn nhiệm vụ tiếp theo.",
    color: "from-amber-400 to-yellow-700",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "caustic",
    name: "Ăn Mòn",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_caustic.png",
    type: "origin",
    description:
      "Sát thương Ăn Mòn sẽ Cào Xé và Phân Tách kẻ địch @ShredPercent@% trong @ShredDuration@ giây. Cào Xé: giảm Kháng Phép Phân Tách: giảm Giáp",
    color: "from-lime-500 to-yellow-800",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "coven",
    name: "Tiên Hắc Ám",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_coven.png",
    type: "origin",
    description:
      "Nhận Tinh Hoa khi hạ gục tướng, và nhận thêm khi thua giao tranh người chơi. Bắt đầu từ mốc @EssenceForRitualTooltip@ Tinh Hoa, bạn có thể chọn chuyển đổi Tinh Hoa thành phần thưởng hoặc tiếp tục tích lũy. Mỗi phần thưởng yêu cầu lượng Tinh Hoa tăng dần. gục, @Esse...",
    color: "from-fuchsia-500 to-indigo-900",
    breakpoints: [
      { count: 3, description: "Bronze: EssencePerDeath 200%, EssencePerLoss 18.0" },
      { count: 4, description: "Silver: EssencePerDeath 200%, EssencePerLoss 25.0" },
      { count: 5, description: "Silver: EssencePerDeath 300%, EssencePerLoss 32.0" },
      { count: 7, description: "Gold: EssencePerDeath 10.0, EssencePerLoss 60.0" }
    ],
  },
  {
    id: "eclipse",
    name: "Thiên Thực",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_eclipse.png",
    type: "origin",
    description:
      "Sau @DelaySeconds@ giây giao tranh, tướng Thiên Thực sẽ hạ gục kẻ địch có lượng Máu thấp nhất, lặp lại sau mỗi @EclipseBeamPeriod@ giây.",
    color: "from-slate-400 to-zinc-900",
    breakpoints: [
      { count: 0, description: "Bronze" }
    ],
  },
  {
    id: "elderwood",
    name: "Thần Rừng",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_elderwood.png",
    type: "origin",
    description:
      "Nhận các cây Thần Rừng có thể đặt được. ts@) Cây Vỏ Đá thứ hai & các Cây Vỏ Đá được tăng @StonebarkTreeBonusHealth@ Máu thành 2 sao c hình thành",
    color: "from-lime-400 to-green-800",
    breakpoints: [
      { count: 3, description: "Bronze" },
      { count: 5, description: "Silver: StonebarkTreeBonusHealth 200.0" },
      { count: 7, description: "Gold" },
      { count: 9, description: "Gold" },
      { count: 11, description: "Chromatic" }
    ],
  },
  {
    id: "emerald_aspect",
    name: "Lục Bảo",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_emeraldaspect.png",
    type: "origin",
    description:
      "Kéo một đồng minh vào Taric mạnh nhất của bạn để ghép đôi họ, ban cho đồng minh các hiệu ứng mạnh mẽ từ Kỹ Năng của Taric.",
    color: "from-emerald-300 to-green-700",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "fae",
    name: "Tiên Linh",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_fae.png",
    type: "origin",
    description:
      "Sát thương, hồi máu và tạo lá chắn của đội bạn sẽ thu hút các Pix. Mỗi Pix sẽ tăng Sức Mạnh Công Kích và Sức Mạnh Phép Thuật cho các tướng Tiên Linh, và sau khi họ tụt xuống dưới @HealThreshold*100@% Máu, họ sẽ hồi máu với mỗi Pix. . . Sau...",
    color: "from-sky-300 to-blue-600",
    breakpoints: [
      { count: 2, description: "Bronze: ADAP 5.0, Heal 200%" },
      { count: 4, description: "Gold: ADAP 8.0, Heal 400%" }
    ],
  },
  {
    id: "flora_fatalis",
    name: "Thực Vật",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_florafatalis.png",
    type: "origin",
    description:
      "Các tướng Thực Vật thu hoạch kẻ địch khi tham gia hạ gục, nhận: ời hồi lại @PercentHeal*100@% Máu tối đa cho đồng minh có lượng Máu thấp nhất.",
    color: "from-green-400 to-emerald-900",
    breakpoints: [
      { count: 1, description: "Bronze: Mana 10.0" },
      { count: 2, description: "Gold: PercentHeal 8%" }
    ],
  },
  {
    id: "greenfather",
    name: "Thụ Thần",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_greenfather.png",
    type: "origin",
    description:
      "Nhận @SeedsPerCast@ hạt giống khi Ivern mạnh nhất của bạn thi triển, cộng thêm @CombatStartSeeds@ mỗi giao tranh. Ivern dùng @SeedsToGrowHex@ hạt giống để nuôi lớn 1 ô trên bàn đấu của bạn, trao hiệu ứng cộng thêm cho đơn vị đứng trên ô đó. Hạt Giống: 0 / @SeedsToGrowHex@ Hệ Sinh Thái Hiện Tại:",
    color: "from-green-300 to-lime-800",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "inferno",
    name: "Hỏa Ngục",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_inferno.png",
    type: "origin",
    description:
      "Sát thương từ tướng Hỏa Ngục sẽ gây Thiêu Đốt và Vết Thương Sâu lên kẻ địch trong @Duration@ giây. Thiêu Đốt từ Hỏa Ngục cộng dồn với các hiệu ứng Thiêu Đốt khác. g Sâu @WoundPercent@% hàng không chứa tướng Hỏa Ng...",
    color: "from-orange-500 to-red-800",
    breakpoints: [
      { count: 2, description: "Bronze: HPBurnPerSecond 100%, WoundPercent 33.0" },
      { count: 3, description: "Silver: LuckySlotCount 100%" },
      { count: 5, description: "Gold: HPBurnPerSecond 200%, LuckySlotCount 200%" },
      { count: 7, description: "Gold: HPBurnPerSecond 300%, LuckySlotCount 400%" }
    ],
  },
  {
    id: "lunar",
    name: "Mặt Trăng",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_lunar.png",
    type: "origin",
    description:
      "Các tướng Mặt Trăng và đồng minh liền kề nhận Tốc Độ Đánh và Sức Mạnh Phép Thuật. Các tướng Mặt Trăng nhận thêm @LunarMultiplier*100@%. yPower*100@% %i:scaleAP% yPower*100@% %i:scaleAP% ...",
    color: "from-indigo-300 to-slate-800",
    breakpoints: [
      { count: 2, description: "Bronze: AbilityPower 7%, AttackSpeed 7%" },
      { count: 3, description: "Silver: AbilityPower 10%, AttackSpeed 10%" },
      { count: 4, description: "Silver: AbilityPower 14%, AttackSpeed 14%" },
      { count: 5, description: "Gold: AbilityPower 18%, AttackSpeed 18%" }
    ],
  },
  {
    id: "monolith",
    name: "Cự Thạch",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_monolith.png",
    type: "origin",
    description:
      "Tướng Cự Thạch tăng @Resists@ Giáp và Kháng Phép với mỗi kẻ địch đang nhắm vào họ.",
    color: "from-slate-500 to-zinc-800",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "old_growth",
    name: "Cổ Thụ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_oldgrowth.png",
    type: "origin",
    description:
      "Mỗi khi một kẻ địch trong @UniqueTraitHexRange@ ô bị hạ gục, tướng Cổ Thụ mạnh nhất của bạn nhận @UniqueTraitHealthPerStack@ Máu tối đa vĩnh viễn. Hiện tại: 0",
    color: "from-stone-500 to-amber-900",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "primal",
    name: "Nguyên Sinh",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_primal.png",
    type: "origin",
    description:
      "Chọn 1 trong 4 Phước Lành Nguyên Sinh.",
    color: "from-orange-400 to-stone-800",
    breakpoints: [
      { count: 2, description: "Bronze" },
      { count: 4, description: "Gold" }
    ],
  },
  {
    id: "riftbeast",
    name: "Quái Rừng",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_riftbeast.png",
    type: "origin",
    description:
      "độc nhất cho một tướng Quái Rừng ng tiếp theo của bạn sẽ tràn ngập tướng Quái Rừng. , tướng Quái Rừng tăng trưởng và nhận @CapstoneAD*100@% %i:scaleAD% @Capstone...",
    color: "from-emerald-500 to-teal-900",
    breakpoints: [
      { count: 3, description: "Bronze" },
      { count: 5, description: "Silver: OverrunCombats 300%" },
      { count: 7, description: "Gold: CapstoneAD 6%, CapstoneAP 6%, CapstoneArmor 5.0" },
      { count: 10, description: "Gold: TeamSize 200%" }
    ],
  },
  {
    id: "rival",
    name: "Khắc Tinh",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_rival.png",
    type: "origin",
    description:
      "ắc Tinh. Tướng Khắc Tinh thu thập điểm tham gia hạ gục, nhận 3 điểm nếu tham gia hạ gục một tướng Khắc Tinh khác. hạ gục, nhận 3 điểm nếu tham gia hạ gục một tướng Khắc Tinh khác. Tham gia hạ gục sẽ tiến hóa Kha'Z...",
    color: "from-orange-500 to-red-700",
    breakpoints: [
      { count: 1, description: "Gold" },
      { count: 1, description: "Bronze: RengarADPerStack 0%, RengarADStackReq 30.0, RengarGold 200%" },
      { count: 2, description: "Gold" }
    ],
  },
  {
    id: "solar",
    name: "Mặt Trời",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_solar.png",
    type: "origin",
    description:
      "Ratio*100@% Máu tối đa và gây @BonusMagicDamage*100@% sát thương phép cộng thêm. Nhận thêm hiệu ứng bổ sung với mỗi tướng 3 sao độc nhất: 1: Tăng lá chắn và sát thương phép thêm @PercentIncreasePer3Star*100@% với mỗi tướng 3 sao. @NumThreeStarThreshold1@: @Threshol...",
    color: "from-yellow-300 to-amber-700",
    breakpoints: [
      { count: 3, description: "Gold: BonusMagicDamage 7%, NumThreeStarThreshold1 300%, NumThreeStarThreshold2 5.0" }
    ],
  },
  {
    id: "sprykin",
    name: "Tinh Nghịch",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_sprykin.png",
    type: "origin",
    description:
      "Nhận Lông Xù Khổng Lồ. Thả một tướng Tinh Nghịch lên LXKL để chọn làm Kỵ Sĩ. i:scaleHealth% và @AttackSpeedIncrease*100@% %i:scaleAS% AttackSpeedIncrease*100@% %i:scaleAS%, và @TeamwideRatio*100@% Kỹ năng của LXKL...",
    color: "from-amber-300 to-orange-600",
    breakpoints: [
      { count: 3, description: "Bronze: AttackSpeedIncrease 15%, HealthIncrease 15%" },
      { count: 5, description: "Silver: AttackSpeedIncrease 35%, HealthIncrease 40%, TeamwideRatio 50%" },
      { count: 7, description: "Gold: AttackSpeedIncrease 45%, HealthIncrease 45%, TeamwideRatio 100%" }
    ],
  },
  {
    id: "thornmaiden",
    name: "Vườn Gai",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_zyraorigin.png",
    type: "origin",
    description:
      "Đội của bạn nhận @BaseDurability*100@% Chống Chịu, tăng lên thành @IncreasedDurability*100@% nếu có tối thiểu @PlantNumThreshold@ cây của Zyra đang còn sống.",
    color: "from-green-500 to-rose-800",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "adaptor",
    name: "Thích Ứng",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_adaptor.png",
    type: "class",
    description:
      "Thiên Phú: Kỹ năng của tướng Thích Ứng sẽ thay đổi tùy theo việc Sức Mạnh Công Kích hay Sức Mạnh Phép Thuật của họ cao hơn. Tướng Thích Ứng nhận thêm Sức Mạnh Phép Thuật hoặc Sức Mạnh Công Kích, tùy vào chỉ số nào cao hơn. Gain*100@% HOẶC ...",
    color: "from-cyan-400 to-blue-700",
    breakpoints: [
      { count: 2, description: "Bronze: AD/AP 25%" },
      { count: 3, description: "Silver: AD/AP 35%" },
      { count: 4, description: "Gold: AD/AP 50%" }
    ],
  },
  {
    id: "apex_predator",
    name: "Bá Chủ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_apexpredator.png",
    type: "class",
    description:
      "Rồng Ngàn Tuổi chiếm 2 vị trí đội hình và tăng thêm 2 mốc vào tộc/hệ Quái Rừng.",
    color: "from-red-500 to-black",
    breakpoints: [
      { count: 1, description: "Unique" }
    ],
  },
  {
    id: "brawler",
    name: "Đấu Sĩ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_brawler.png",
    type: "class",
    description:
      "Đội của bạn nhận thêm @BrawlerTeamHealth@ Máu tối đa. Tướng Đấu Sĩ nhận được nhiều hơn. lth% lth% lth%",
    color: "from-amber-500 to-orange-800",
    breakpoints: [
      { count: 2, description: "Bronze: BrawlerHealthPercent 25%" },
      { count: 4, description: "Silver: BrawlerHealthPercent 40%" },
      { count: 6, description: "Gold: BrawlerHealthPercent 65%" }
    ],
  },
  {
    id: "defender",
    name: "Vệ Quân",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_defender.png",
    type: "class",
    description:
      "Đội của bạn nhận @NonDefenderDefenseGain@ Giáp và Kháng Phép. Tướng Vệ Quân nhận được nhiều hơn. enderDefenseGain@",
    color: "from-sky-400 to-cyan-800",
    breakpoints: [
      { count: 2, description: "Bronze: DefenderDefenseGain 25.0" },
      { count: 4, description: "Silver: DefenderDefenseGain 60.0" },
      { count: 6, description: "Gold: DefenderDefenseGain 120.0" }
    ],
  },
  {
    id: "executioner",
    name: "Đao Phủ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_executioner.png",
    type: "class",
    description:
      "ritChance*100@% Tỉ Lệ Chí Mạng. thêm @BonusBleedPercent*100@% sát thương chuẩn trong @BleedDuration@ giây. eedPercent*100@%.",
    color: "from-rose-500 to-red-900",
    breakpoints: [
      { count: 2, description: "Bronze: CritChance 15%" },
      { count: 3, description: "Silver: BleedDuration 300%, BonusBleedPercent 30%" },
      { count: 4, description: "Gold: BonusBleedPercent 40%" }
    ],
  },
  {
    id: "hunter",
    name: "Thợ Săn",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_hunter.png",
    type: "class",
    description:
      "Tướng Thợ Săn nhận Sức Mạnh Công Kích. Nếu tướng Thợ Săn không đổi mục tiêu trong @HunterDuration@ giây, họ nhận thêm @DamageAmp*100@% Khuếch Đại Sát Thương. ) @HunterAD*100@% %i:scaleAD% ) @HunterAD*100@% %i:scal...",
    color: "from-lime-400 to-green-700",
    breakpoints: [
      { count: 2, description: "Bronze: HunterAD 20%" },
      { count: 3, description: "Silver: HunterAD 30%" },
      { count: 4, description: "Silver: HunterAD 45%" },
      { count: 5, description: "Gold: HunterAD 65%" }
    ],
  },
  {
    id: "invoker",
    name: "Thuật Sĩ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_invoker.png",
    type: "class",
    description:
      "Đội của bạn được tăng Hồi Năng Lượng, tướng Thuật Sĩ nhận được nhiều hơn. nvokerManaBonus@ %i:scaleManaRegen% nvokerManaBonus@ %i:scaleManaRegen% nvokerManaBonus...",
    color: "from-violet-400 to-purple-700",
    breakpoints: [
      { count: 2, description: "Bronze: InvokerManaBonus 300%, TeamManaRegen 100%" },
      { count: 3, description: "Silver: InvokerManaBonus 400%, TeamManaRegen 100%" },
      { count: 4, description: "Silver: InvokerManaBonus 6.0, TeamManaRegen 200%" },
      { count: 5, description: "Gold: InvokerManaBonus 9.0, TeamManaRegen 200%" }
    ],
  },
  {
    id: "juggernaut",
    name: "Dũng Sĩ",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_juggernaut.png",
    type: "class",
    description:
      "Đội của bạn nhận Chống Chịu. Tướng Dũng Sĩ nhận được nhiều hơn. @JuggernautDurability*100@% %i:scaleDR% @JuggernautDurability*100@% %i:scaleDR% @JuggernautDurabi...",
    color: "from-stone-400 to-stone-800",
    breakpoints: [
      { count: 2, description: "Bronze: JuggernautDurability 20%, TeamDurability 4%" },
      { count: 4, description: "Silver: JuggernautDurability 30%, TeamDurability 6%" },
      { count: 6, description: "Gold: JuggernautDurability 40%, TeamDurability 8%" }
    ],
  },
  {
    id: "rapidfire",
    name: "Liên Kích",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_rapidfire.png",
    type: "class",
    description:
      "Đội của bạn nhận @TeamAS*100@% Tốc Độ Đánh. Các tướng Liên Kích nhận thêm sau mỗi đòn đánh, tối đa @MaxStacks@ cộng dồn. Đánh Đánh Đánh ...",
    color: "from-yellow-400 to-orange-600",
    breakpoints: [
      { count: 2, description: "Bronze: ASPerAttack 3%" },
      { count: 3, description: "Silver: ASPerAttack 5%" },
      { count: 4, description: "Silver: ASPerAttack 9%" },
      { count: 5, description: "Gold: ASPerAttack 15%" }
    ],
  },
  {
    id: "ravager",
    name: "Tàn Phá",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_ravager.png",
    type: "class",
    description:
      "Tướng Tàn Phá nhận @Omnivamp*100@% Hút Máu Toàn Phần. Ngoài ra, tướng Tàn Phá sẽ gây thêm sát thương, tăng gấp đôi khi tấn công kẻ địch còn dưới @EnemyHealthThreshold*100@% Máu. g Cộng Thêm g Cộng Thêm (@MinUnits@...",
    color: "from-red-400 to-rose-800",
    breakpoints: [
      { count: 2, description: "Bronze: BonusDamagePercentBase 12%" },
      { count: 4, description: "Silver: BonusDamagePercentBase 25%" },
      { count: 6, description: "Gold: BonusDamagePercentBase 40%" }
    ],
  },
  {
    id: "spellweaver",
    name: "Thuật Sư",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_spellweaver.png",
    type: "class",
    description:
      "Đội của bạn nhận @TeamwideAP*100@% Sức Mạnh Phép Thuật. Các tướng Thuật Sư nhận được nhiều hơn, và nhận thêm Sức Mạnh Phép Thuật mỗi khi một tướng Thuật Sư thi triển Kỹ Năng. erCast*100@% %i:scaleAP% mỗi lần thi triển ...",
    color: "from-fuchsia-400 to-pink-700",
    breakpoints: [
      { count: 2, description: "Bronze: APPerCast 1%, SpellweaverAP 10%" },
      { count: 4, description: "Silver: APPerCast 1%, SpellweaverAP 30%" },
      { count: 6, description: "Gold: APPerCast 2%, SpellweaverAP 55%" }
    ],
  },
  {
    id: "summoner",
    name: "Triệu Hồi",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_summoner.png",
    type: "class",
    description:
      "Tướng Triệu Hồi cường hóa các đơn vị triệu hồi của mình theo nhiều cách khác nhau. Yorick: +@HealthMult*100@% Máu Azir: +@DamageMult*100@% Sát Thương Chim Mẹ: +@DamageMult*100@% Sát Thương Zyra: +@NumExtraAttacks@ Đòn Đánh Từ Cây Tăng mỗi hiệu ứng thêm 50%",
    color: "from-teal-400 to-cyan-800",
    breakpoints: [
      { count: 2, description: "Bronze" },
      { count: 3, description: "Gold" }
    ],
  },
  {
    id: "vanguard",
    name: "Tiên Phong",
    icon: "https://raw.communitydragon.org/latest/game/assets/ux/traiticons/trait_icon_18_vanguard.png",
    type: "class",
    description:
      "Khi Bắt đầu giao tranh và khi xuống dưới @HealthThreshold*100@% Máu , tướng Tiên Phong nhận Lá Chắn theo Máu tối đa trong @ShieldDuration@ giây. Units@) @MaxHealthShield*100@% Máu tối đa . Tăng @DurabilityIncrease*100@%...",
    color: "from-blue-400 to-indigo-800",
    breakpoints: [
      { count: 2, description: "Bronze: MaxHealthShield 18%" },
      { count: 4, description: "Silver: MaxHealthShield 32%" },
      { count: 6, description: "Gold: DurabilityIncrease 5%, MaxHealthShield 42%" }
    ],
  },
];

export function getTraitById(id: string): Trait | undefined {
  return TFT_TRAITS.find((t) => t.id === id);
}

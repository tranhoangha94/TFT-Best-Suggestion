export type TierType = 'S+' | 'S' | 'A+' | 'A' | 'B';

export type PlaystyleType =
  | 'Fast 8'
  | 'Fast 9'
  | 'Reroll Lvl 5'
  | 'Reroll Lvl 6'
  | 'Reroll Lvl 7'
  | 'Hyperroll'
  | 'Lên Cấp Tiêu Chuẩn';

export type DifficultyType = 'Dễ' | 'Trung Bình' | 'Khó';

export type RoleType = 'Physical Carry' | 'Magic Carry' | 'Main Tank' | 'Sub Carry' | 'Utility' | 'Assassin / Diver';

export interface Champion {
  id: string;
  name: string;
  engName?: string;
  cost: 1 | 2 | 3 | 4 | 5 | 7;
  traits: string[]; // trait IDs
  avatar: string; // URL or SVG identifier
  role: RoleType;
  skillName: string;
  skillDescription: string;
  recommendedItems: string[]; // item IDs
  color: string; // Tailwind color class or hex for borders
}

export interface ItemComponent {
  id: string;
  name: string;
  icon: string;
  statBonus: string;
}

export interface Item {
  id: string;
  name: string;
  icon: string;
  isComponent: boolean;
  recipe?: [string, string]; // component IDs
  description: string;
  stats: string;
  category: 'physical' | 'magic' | 'tank' | 'utility' | 'radiant' | 'emblem' | 'component';
}

export interface TraitBreakpoint {
  count: number;
  description: string;
  styleClass?: string;
}

export interface Trait {
  id: string;
  name: string;
  icon: string;
  type: 'origin' | 'class'; // Tộc hoặc Hệ
  description: string;
  breakpoints: TraitBreakpoint[];
  color: string;
}

export interface Augment {
  id: string;
  name: string;
  tier: 'silver' | 'gold' | 'prismatic';
  icon: string;
  description: string;
  category?: 'combat' | 'econ' | 'emblem' | 'reroll';
}

export interface HexPosition {
  row: number; // 0 to 3
  col: number; // 0 to 6
  championId: string;
  starLevel: 1 | 2 | 3;
  items: string[]; // item IDs (up to 3)
  isMainCarry?: boolean;
  isMainTank?: boolean;
  isSubCarry?: boolean;
}

export interface StageGuide {
  stage: string; // e.g. "Stage 2 (Lvl 4 - 5)"
  title: string;
  boardOverview: string; // Tóm tắt khung bài
  recommendedUnits: string[]; // Champion IDs
  earlyItems: string[]; // Items to slam early
  actionPlan: string; // Hướng dẫn hành động vàng & xoay bài
}

export interface MetaComp {
  id: string;
  name: string;
  subtitle: string;
  tier: TierType;
  playstyle: PlaystyleType;
  difficulty: DifficultyType;
  patchVersion: string;
  description: string;
  stats: {
    winRate: number; // e.g. 18.5 (%)
    top4Rate: number; // e.g. 58.2 (%)
    pickRate: number; // e.g. 0.94
    avgPlacement: number; // e.g. 3.42
    trend: 'up' | 'down' | 'stable';
  };
  coreChampionIds: string[];
  positions: HexPosition[];
  activeTraits: { traitId: string; count: number }[];
  componentPriority: string[]; // Component IDs (Carousel order)
  augments: {
    silver: string[]; // Augment IDs or names
    gold: string[];
    prismatic: string[];
  };
  levelingRoadmap: StageGuide[];
  positioningTips: {
    title: string;
    content: string;
  }[];
  counters: string[]; // Comps that this comp beats
  weaknesses: string[]; // Comps that counter this comp
}

export interface CustomBoard {
  name: string;
  positions: HexPosition[];
  notes?: string;
}

export interface AICoachState {
  stage: string;
  hp: string;
  gold: string;
  currentBoard: string;
  benchItems: string;
  augmentChoices: string;
  userQuestion: string;
}

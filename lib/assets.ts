/** CommunityDragon asset helpers for TFT Set 17 (Space Gods). */

const CDRAGON = "https://raw.communitydragon.org/latest/game/assets";

/** Champion square portrait, e.g. tft17_xayah */
export function championSquareUrl(characterKey: string): string {
  const key = characterKey.toLowerCase();
  return `${CDRAGON}/characters/${key}/hud/${key}_square.png`;
}

/** Map local champion id → TFT17 character folder key */
export const CHAMPION_ASSET_KEYS: Record<string, string> = {
  aatrox: "tft17_aatrox",
  briar: "tft17_briar",
  caitlyn: "tft17_caitlyn",
  chogath: "tft17_chogath",
  ezreal: "tft17_ezreal",
  leona: "tft17_leona",
  lissandra: "tft17_lissandra",
  nasus: "tft17_nasus",
  poppy: "tft17_poppy",
  reksai: "tft17_reksai",
  talon: "tft17_talon",
  teemo: "tft17_teemo",
  twisted_fate: "tft17_twistedfate",
  veigar: "tft17_veigar",
  akali: "tft17_akali",
  belveth: "tft17_belveth",
  gnar: "tft17_gnar",
  gragas: "tft17_gragas",
  gwen: "tft17_gwen",
  jax: "tft17_jax",
  jinx: "tft17_jinx",
  meepsie: "tft17_ivernminion",
  milio: "tft17_milio",
  mordekaiser: "tft17_mordekaiser",
  pantheon: "tft17_pantheon",
  pyke: "tft17_pyke",
  zoe: "tft17_zoe",
  aurora: "tft17_aurora",
  diana: "tft17_diana",
  illaoi: "tft17_illaoi",
  kaisa: "tft17_kaisa",
  lulu: "tft17_lulu",
  maokai: "tft17_maokai",
  miss_fortune: "tft17_missfortune",
  ornn: "tft17_ornn",
  rhaast: "tft17_rhaast",
  samira: "tft17_samira",
  urgot: "tft17_urgot",
  viktor: "tft17_viktor",
  aurelion_sol: "tft17_aurelionsol",
  corki: "tft17_corki",
  karma: "tft17_karma",
  kindred: "tft17_kindred",
  leblanc: "tft17_leblanc",
  master_yi: "tft17_masteryi",
  nami: "tft17_nami",
  nunu: "tft17_nunu",
  riven: "tft17_riven",
  tahm_kench: "tft17_tahmkench",
  xayah: "tft17_xayah",
  morgana: "tft17_morgana",
  bard: "tft17_bard",
  blitzcrank: "tft17_blitzcrank",
  fiora: "tft17_fiora",
  graves: "tft17_graves",
  jhin: "tft17_jhin",
  shen: "tft17_shen",
  sona: "tft17_sona",
  vex: "tft17_vex",
  zed: "tft17_zed",
};

/** Overrides when CDragon square filename ≠ {character}/hud/{character}_square.png */
const AVATAR_URL_OVERRIDES: Record<string, string> = {
  rhaast:
    "https://raw.communitydragon.org/latest/game/assets/characters/tft17_rhaast/hud/tft17_kayn_slay_square.png",
};

export function getChampionAvatar(championId: string): string {
  if (AVATAR_URL_OVERRIDES[championId]) return AVATAR_URL_OVERRIDES[championId];
  const key = CHAMPION_ASSET_KEYS[championId] ?? `tft17_${championId.replace(/_/g, "")}`;
  return championSquareUrl(key);
}

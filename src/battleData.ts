export type Affinity = 'FORCE' | 'MAGIC' | 'SPIRIT' | 'VOID';
export type CharacterModel =
  | 'VALKYR'
  | 'BORG'
  | 'VEX'
  | 'KELVIN'
  | 'SERAPH'
  | 'MORT'
  | 'NIX'
  | 'BASTION';

export type DamageScaling = 'ATK' | 'DEF' | 'MAX_HP' | 'ATK_DEF';

export type FactionId =
  | 'BANNER_LORDS'
  | 'HIGH_ELVES'
  | 'SACRED_ORDER'
  | 'BARBARIANS'
  | 'OGRYN_TRIBES'
  | 'LIZARDMEN'
  | 'SKINWALKERS'
  | 'ORCS'
  | 'DEMONSPAWN'
  | 'UNDEAD_HORDES'
  | 'DARK_ELVES'
  | 'KNIGHTS_REVENANT'
  | 'DWARVES'
  | 'SHADOWKIN'
  | 'SYLVAN_WATCHERS';

export type EffectType =
  | 'DEF_DOWN'
  | 'ATK_DOWN'
  | 'SPD_DOWN'
  | 'WEAKEN'
  | 'POISON'
  | 'HP_BURN'
  | 'LEECH'
  | 'STUN'
  | 'FREEZE'
  | 'PROVOKE'
  | 'BLOCK_BUFFS'
  | 'HEAL_REDUCTION'
  | 'ATK_UP'
  | 'DEF_UP'
  | 'SPD_UP'
  | 'CRIT_UP'
  | 'SHIELD'
  | 'BLOCK_DAMAGE'
  | 'UNKILLABLE'
  | 'COUNTERATTACK'
  | 'REVIVE_ON_DEATH'
  | 'CONTINUOUS_HEAL';

export type BattleMode =
  | 'CAMPAIGN'
  | 'DUNGEON_DRAGON'
  | 'DUNGEON_GOLEM'
  | 'DUNGEON_KNIGHT'
  | 'DUNGEON_SPIDER'
  | 'DOOM_TOWER'
  | 'CLAN_BOSS'
  | 'ARENA'
  | 'FACTION_WARS';

export type Rarity = 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ItemRarity = 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ShardType = 'ANCIENT' | 'VOID' | 'PRIMAL' | 'SACRED';
export type GearSlot = 'WEAPON' | 'HELMET' | 'SHIELD' | 'GAUNTLETS' | 'CHESTPLATE' | 'BOOTS' | 'RING' | 'AMULET' | 'BANNER';
export type GearSetId = `SET_${string}`;
export type AutoPriority = 'SMART' | 'DEBUFF_FIRST' | 'BUFF_FIRST' | 'SAVE_A3';
export type LeaderAuraType = 'SPD_PCT' | 'ATK_PCT' | 'DEF_PCT' | 'HP_PCT' | 'ACC_FLAT' | 'CRIT_PCT';
export type AuraScope = 'ALL_BATTLES' | 'DUNGEONS' | 'ARENA' | 'CLAN_BOSS' | 'DOOM_TOWER';
export type CampaignDifficulty = 'NORMAL' | 'HARD' | 'BRUTAL' | 'NIGHTMARE';
export type ClanBossDifficulty = 'EASY' | 'NORMAL' | 'HARD' | 'BRUTAL' | 'NIGHTMARE' | 'UNM';
export type MasteryCapstone = 'NONE' | 'WARMASTER' | 'GIANT_SLAYER' | 'HELMSMASHER' | 'EAGLE_EYE' | 'UNSHAKABLE';

export const MAX_HERO_LEVEL = 60;
export const MAX_GEAR_LEVEL = 16;
export const MAX_ENERGY = 130;
export const MAX_CB_KEYS = 4;

export const FACTION_NAMES: Record<FactionId, { name: string; alliance: string }> = {
  BANNER_LORDS: { name: 'Баннереты', alliance: 'Тэлерийцы' },
  HIGH_ELVES: { name: 'Высшие Эльфы', alliance: 'Тэлерийцы' },
  SACRED_ORDER: { name: 'Священный Орден', alliance: 'Тэлерийцы' },
  BARBARIANS: { name: 'Варвары', alliance: 'Тэлерийцы' },
  OGRYN_TRIBES: { name: 'Племена Огринов', alliance: 'Пакт Гаэллана' },
  LIZARDMEN: { name: 'Ящеролюды', alliance: 'Пакт Гаэллана' },
  SKINWALKERS: { name: 'Оборотни', alliance: 'Пакт Гаэллана' },
  ORCS: { name: 'Орки', alliance: 'Пакт Гаэллана' },
  DEMONSPAWN: { name: 'Демоны', alliance: 'Падшие' },
  UNDEAD_HORDES: { name: 'Орды Нежити', alliance: 'Падшие' },
  DARK_ELVES: { name: 'Тёмные Эльфы', alliance: 'Падшие' },
  KNIGHTS_REVENANT: { name: 'Рыцари Баннереты Тьмы', alliance: 'Падшие' },
  DWARVES: { name: 'Дворфы', alliance: 'Союз Ниресии' },
  SHADOWKIN: { name: 'Воины Теней', alliance: 'Союз Ниресии' },
  SYLVAN_WATCHERS: { name: 'Лесные Стражи', alliance: 'Союз Ниресии' }
};

export const ALL_FACTIONS = Object.keys(FACTION_NAMES) as FactionId[];

export const DIFFICULTY_INFO: Record<
  CampaignDifficulty,
  { label: string; hpMult: number; atkMult: number; rewardMult: number; energyCost: number }
> = {
  NORMAL: { label: 'Обычный', hpMult: 1.0, atkMult: 1.0, rewardMult: 1.0, energyCost: 4 },
  HARD: { label: 'Трудный', hpMult: 1.45, atkMult: 1.3, rewardMult: 1.45, energyCost: 6 },
  BRUTAL: { label: 'Невозможный', hpMult: 2.0, atkMult: 1.65, rewardMult: 2.1, energyCost: 8 },
  NIGHTMARE: { label: 'Адский', hpMult: 2.9, atkMult: 2.15, rewardMult: 3.0, energyCost: 12 }
};

export const CB_DIFFICULTY_INFO: Record<
  ClanBossDifficulty,
  { label: string; hp: number; atk: number; def: number; spd: number; chestLabel: string; rewardMult: number }
> = {
  EASY: { label: 'Лёгкий', hp: 180000, atk: 165, def: 130, spd: 95, chestLabel: 'Сундук Новичка', rewardMult: 1 },
  NORMAL: { label: 'Обычный', hp: 360000, atk: 210, def: 165, spd: 100, chestLabel: 'Сундук Адепта', rewardMult: 1.5 },
  HARD: { label: 'Трудный', hp: 650000, atk: 260, def: 205, spd: 105, chestLabel: 'Сундук Рыцаря', rewardMult: 2.2 },
  BRUTAL: { label: 'Невозможный', hp: 1100000, atk: 320, def: 250, spd: 110, chestLabel: 'Сундук Мастера', rewardMult: 3.2 },
  NIGHTMARE: { label: 'Адский', hp: 1850000, atk: 395, def: 300, spd: 116, chestLabel: 'Великий Сундук', rewardMult: 4.5 },
  UNM: { label: 'Ультра-Адский', hp: 3200000, atk: 485, def: 365, spd: 122, chestLabel: 'Трансцендентный Сундук', rewardMult: 6.5 }
};

export const ITEM_RARITY_INFO: Record<
  ItemRarity,
  { label: string; color: string; stars: number; dropWeight: number; statMult: number; subCount: number }
> = {
  RARE: { label: 'РЕДКИЙ', color: '#38bdf8', stars: 4, dropWeight: 60, statMult: 1.0, subCount: 2 },
  EPIC: { label: 'ЭПИЧЕСКИЙ', color: '#c084fc', stars: 5, dropWeight: 26, statMult: 1.28, subCount: 3 },
  LEGENDARY: { label: 'ЛЕГЕНДАРНЫЙ', color: '#fbbf24', stars: 6, dropWeight: 11, statMult: 1.6, subCount: 4 },
  MYTHIC: { label: 'МИФИЧЕСКИЙ', color: '#f43f5e', stars: 6, dropWeight: 3, statMult: 1.95, subCount: 4 }
};

export interface GearSetDef {
  id: GearSetId;
  name: string;
  bonusLabel: string;
  piecesNeeded: 2 | 4;
  spd?: number;
  critRate?: number;
  critDmg?: number;
  acc?: number;
  res?: number;
  armorPen?: number;
  poisonPower?: number;
  bossBonus?: number;
  controlAcc?: number;
  lifestealPct?: number;
  dmgReduction?: number;
  healBonus?: number;
  counterBonus?: number;
  extraTurnChance?: number;
  startShieldPct?: number;
}

const SET_RAW: [string, string, 2 | 4, Partial<GearSetDef>][] = [
  ['Скорость (Speed)', '+12% SPD', 2, { spd: 14 }],
  ['Крит. урон (Crit Damage)', '+25% C.DMG', 2, { critDmg: 25 }],
  ['Крит. шанс (Crit Rate)', '+15% C.RATE', 2, { critRate: 15 }],
  ['Вампиризм (Lifesteal)', '30% кража жизни от урона', 4, { lifestealPct: 30 }],
  ['Меткость (Accuracy)', '+40 ACC', 2, { acc: 40 }],
  ['Сопротивление (Resistance)', '+40 RES', 2, { res: 40 }],
  ['Жестокость (Cruel)', '+15% ATK • Игнор 5% DEF', 2, { armorPen: 8, critDmg: 10 }],
  ['Свирепость (Savage)', 'Игнор 25% DEF врага', 4, { armorPen: 25 }],
  ['Оглушение (Stun)', '+18% шанс Оглушения', 4, { controlAcc: 24 }],
  ['Щит (Shield)', 'Щит 30% HP команде на 3 хода', 4, { startShieldPct: 30, dmgReduction: 8 }],
  ['Доп. ход (Relentless)', '18% шанс получить доп. ход', 4, { extraTurnChance: 18, spd: 8 }],
  ['Регенерация (Regeneration)', '+15% лечение каждый ход', 4, { healBonus: 25, dmgReduction: 8 }],
  ['Возмездие (Retaliation)', '+25% шанс контратаки', 4, { counterBonus: 25 }],
  ['Бессмертие (Immortal)', '+15% HP • Лечение', 2, { healBonus: 15, dmgReduction: 6 }],
  ['Небесная Скорость', '+14 SPD • +8% C.DMG', 2, { spd: 14, critDmg: 8 }],
  ['Каратель (Lethal)', '+10% C.RATE • Игнор 25% DEF', 4, { critRate: 10, armorPen: 25 }],
  ['Расторопность (Perception)', '+40 ACC • +8 SPD', 2, { acc: 40, spd: 8 }],
  ['Парирование (Swift Parry)', '+18 SPD • +30% C.DMG', 4, { spd: 18, critDmg: 30 }],
  ['Неприкасаемость', '+40 RES • Блок дебаффов', 4, { res: 45, dmgReduction: 12 }],
  ['Отрава (Toxic)', '+35% урона Ядов и Выжигания', 4, { poisonPower: 35, acc: 20 }]
];

export const GEAR_SETS: GearSetDef[] = SET_RAW.map(([name, bonusLabel, piecesNeeded, stats], idx) => ({
  id: `SET_${String(idx + 1).padStart(2, '0')}` as GearSetId,
  name,
  bonusLabel,
  piecesNeeded,
  ...stats
}));

export const GEAR_SET_MAP: Record<string, GearSetDef> = Object.fromEntries(
  GEAR_SETS.map((s) => [s.id, s])
);

export const GEAR_SLOT_LABELS: Record<GearSlot, string> = {
  WEAPON: 'Оружие (ATK)',
  HELMET: 'Шлем (HP)',
  SHIELD: 'Щит (DEF)',
  GAUNTLETS: 'Перчатки (Крит)',
  CHESTPLATE: 'Доспех (ATK/DEF/ACC)',
  BOOTS: 'Сапоги (SPD)',
  RING: 'Кольцо',
  AMULET: 'Амулет (Крит.урон)',
  BANNER: 'Знамя (Метк/Сопр)'
};

export const ALL_GEAR_SLOTS: GearSlot[] = [
  'WEAPON',
  'HELMET',
  'SHIELD',
  'GAUNTLETS',
  'CHESTPLATE',
  'BOOTS',
  'RING',
  'AMULET',
  'BANNER'
];

export interface ActiveEffect {
  type: EffectType;
  turns: number;
  isDebuff: boolean;
}

export interface SkillTemplate {
  id: string;
  name: string;
  effectHint: string;
  description: string;
  cooldown: number;
  targetType: 'SINGLE_ENEMY' | 'ALL_ENEMIES' | 'ALL_ALLIES' | 'DEAD_ALLY';
  multiplier: number;
  scaling?: DamageScaling;
  hits?: number;
  applyEffect?: {
    type: EffectType;
    turns: number;
    chance: number;
    isDebuff: boolean;
    shieldPercentHp?: number;
  };
  tmChange?: number;
  healPercent?: number;
  detonatePoisons?: boolean;
  cleanseDebuffs?: boolean;
  allyAttack?: boolean;
  revivePercentHp?: number;
  ignoreDefPct?: number;
  extraTurnOnKill?: boolean;
}

export interface Skill extends SkillTemplate {
  currentCooldown: number;
}

export interface HeroTemplate {
  baseId: string;
  visualSeed: number;
  name: string;
  title: string;
  faction: FactionId;
  role: string;
  scaling: DamageScaling;
  passiveName: string;
  passiveHint: string;
  counterChance: number;
  auraLabel: string;
  auraType: LeaderAuraType;
  auraValue: number;
  auraScope: AuraScope;
  rarity: Rarity;
  affinity: Affinity;
  model: CharacterModel;
  color: string;
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  baseSpd: number;
  critRate: number;
  critDmg: number;
  acc: number;
  res: number;
  armorPen: number;
  poisonPower: number;
  bossBonus: number;
  controlAcc: number;
  skills: SkillTemplate[];
}

export interface SubStatEntry {
  key: 'hp' | 'atk' | 'def' | 'spd' | 'critRate' | 'critDmg' | 'acc' | 'res' | 'armorPen';
  label: string;
  value: number;
}

export interface Artifact {
  id: string;
  name: string;
  slot: GearSlot;
  set: GearSetId;
  rarity: ItemRarity;
  level: number;
  flatAtk: number;
  flatHp: number;
  flatDef: number;
  bonusSpd: number;
  bonusCritDmg: number;
  bonusAcc: number;
  subStats: SubStatEntry[];
  equippedBy?: string;
}

export interface OwnedHero {
  instanceId: string;
  baseId: string;
  level: number;
  rank: number; // 1..6 звёзд
  ascension: number; // 0..6 покрашенных звёзд
  skillBooks: number;
  masteryScrolls: number;
  capstone: MasteryCapstone;
  autoPriority?: AutoPriority;
}

export interface GreatHallBonus {
  hpLvl: number;
  atkLvl: number;
  defLvl: number;
  critDmgLvl: number;
  accLvl: number;
  resLvl: number;
}

export type GreatHallState = Record<Affinity, GreatHallBonus>;

export interface SummonLogEntry {
  id: string;
  heroName: string;
  rarity: Rarity;
  shard: ShardType;
  wasPity: boolean;
}

export interface CombatStatEntry {
  uid: string;
  name: string;
  damage: number;
  healing: number;
  kills: number;
}

export interface BattleUnit {
  uid: string;
  visualSeed?: number;
  isMythic?: boolean;
  heroInstanceId?: string;
  faction?: FactionId;
  scaling: DamageScaling;
  capstone?: MasteryCapstone;
  autoPriority?: AutoPriority;
  name: string;
  role: string;
  passiveName?: string;
  passiveHint?: string;
  counterChance?: number;
  lifestealPct?: number;
  dmgReduction?: number;
  healBonus?: number;
  extraTurnChance?: number;
  armorPen: number;
  poisonPower: number;
  bossBonus: number;
  controlAcc: number;
  isBoss?: boolean;
  bossMechanics?: 'DRAGON' | 'GOLEM' | 'FIRE_KNIGHT' | 'SPIDER' | 'CLAN_BOSS';
  bossShieldHits?: number; // для Лавового Рыцаря (10 ударов)
  bossMaxShieldHits?: number;
  bossBreathCharge?: number; // для Дракона (0..100%)
  hitCounter?: number;
  vulnerableTurns?: number;
  team: 'PLAYER' | 'ENEMY';
  affinity: Affinity;
  model: CharacterModel;
  color: string;
  maxHp: number;
  currentHp: number;
  shieldHp: number;
  atk: number;
  def: number;
  spd: number;
  critRate: number;
  critDmg: number;
  acc: number;
  res: number;
  turnMeter: number;
  effects: ActiveEffect[];
  skills: Skill[];
  isDead: boolean;
}

export const RARITY_LABELS: Record<Rarity, { label: string; color: string; stars: number }> = {
  RARE: { label: 'РЕДКИЙ', color: '#38bdf8', stars: 3 },
  EPIC: { label: 'ЭПИЧЕСКИЙ', color: '#c084fc', stars: 4 },
  LEGENDARY: { label: 'ЛЕГЕНДАРНЫЙ', color: '#fbbf24', stars: 5 },
  MYTHIC: { label: 'МИФИЧЕСКИЙ', color: '#f43f5e', stars: 6 }
};

export const SHARD_INFO: Record<ShardType, { label: string; short: string; color: string; desc: string }> = {
  ANCIENT: {
    label: 'Древний осколок',
    short: 'Древний',
    color: '#38bdf8',
    desc: 'Редкий 91.5% • Эпик 8% • Легенда 0.5%'
  },
  VOID: {
    label: 'Тёмный осколок',
    short: 'Тёмный',
    color: '#c084fc',
    desc: 'Только стихия ТЬМА! Эпик 12% • Легенда 1%'
  },
  PRIMAL: {
    label: 'Первозданный осколок',
    short: 'Первоздан.',
    color: '#f43f5e',
    desc: 'Эпик 40% • Легенда 55% • Мифик 5%'
  },
  SACRED: {
    label: 'Сакральный осколок',
    short: 'Сакральный',
    color: '#fbbf24',
    desc: 'Только Эпик (88%) и Легенда (12%)!'
  }
};

export const AUTO_PRIORITY_LABELS: Record<AutoPriority, string> = {
  SMART: 'Умный AI',
  DEBUFF_FIRST: 'Дебафф первым',
  BUFF_FIRST: 'Бафф / залив',
  SAVE_A3: 'Беречь A3'
};

export const AURA_SCOPE_LABELS: Record<AuraScope, string> = {
  ALL_BATTLES: 'во всех боях',
  DUNGEONS: 'в Подземельях',
  ARENA: 'на Арене',
  CLAN_BOSS: 'на Клановом Боссе',
  DOOM_TOWER: 'в Роковой Башне'
};

// Именные легендарные и эпические герои в стиле Raid: Shadow Legends
const SIGNATURE_HEROES: HeroTemplate[] = [
  {
    baseId: 'leg_arbiter',
    visualSeed: 1001,
    name: 'Арбитр',
    title: 'Вестница Тэлерии',
    faction: 'HIGH_ELVES',
    role: 'Залив / Воскрешение',
    scaling: 'ATK',
    passiveName: 'Длань Света',
    passiveHint: '+15% ход при крите • Ускоряет команду',
    counterChance: 15,
    auraLabel: 'Аура: +30% SPD на Арене',
    auraType: 'SPD_PCT',
    auraValue: 30,
    auraScope: 'ARENA',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'VALKYR',
    color: '#fbbf24',
    baseHp: 2450,
    baseAtk: 155,
    baseDef: 145,
    baseSpd: 110,
    critRate: 25,
    critDmg: 60,
    acc: 35,
    res: 35,
    armorPen: 10,
    poisonPower: 0,
    bossBonus: 15,
    controlAcc: 15,
    skills: [
      { id: 'a1', name: 'Обещание', effectHint: '2 удара • Слабость', description: 'Бьёт 2 раза, 50% шанс наложить Слабость (+25% урона)', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.15, hits: 2, applyEffect: { type: 'WEAKEN', turns: 2, chance: 55, isDebuff: true } },
      { id: 'a2', name: 'Глас Небес', effectHint: 'AOE • -1 ход баффам', description: 'Атакует всех врагов и сокращает длительность их бонусов', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 1.9, applyEffect: { type: 'ATK_DOWN', turns: 2, chance: 75, isDebuff: true } },
      { id: 'a3', name: 'Зов Арбитра', effectHint: 'Всем +30% ход +50% ATK', description: 'Воскрешает павших с 35% HP, заливает +30% хода и даёт +50% ATK', cooldown: 4, targetType: 'ALL_ALLIES', multiplier: 0, tmChange: 30, healPercent: 25, revivePercentHp: 35, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
    ]
  },
  {
    baseId: 'leg_valkyrie',
    visualSeed: 1002,
    name: 'Валькирия',
    title: 'Дева Щита',
    faction: 'BARBARIANS',
    role: 'Щит от DEF / Контратака',
    scaling: 'DEF',
    passiveName: 'Ревность',
    passiveHint: '+10% ход когда враг баффается',
    counterChance: 30,
    auraLabel: 'Аура: +33% DEF в Подземельях',
    auraType: 'DEF_PCT',
    auraValue: 33,
    auraScope: 'DUNGEONS',
    rarity: 'LEGENDARY',
    affinity: 'SPIRIT',
    model: 'BASTION',
    color: '#fbbf24',
    baseHp: 2550,
    baseAtk: 130,
    baseDef: 195,
    baseSpd: 104,
    critRate: 25,
    critDmg: 60,
    acc: 25,
    res: 40,
    armorPen: 12,
    poisonPower: 0,
    bossBonus: 18,
    controlAcc: 10,
    skills: [
      { id: 'a1', name: 'Гнев Небес', effectHint: '2 удара • Срез хода', description: 'Бьёт от DEF 2 раза и сокращает полоску хода цели на 15%', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.2, scaling: 'DEF', hits: 2, tmChange: -15 },
      { id: 'a2', name: 'Бастион Стойкости', effectHint: 'Всем Щит + Контратака', description: 'Накладывает огромный Щит (35% HP) и Контратаку на всю команду', cooldown: 4, targetType: 'ALL_ALLIES', multiplier: 0, applyEffect: { type: 'COUNTERATTACK', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 35 } },
      { id: 'a3', name: 'Карающий Удар', effectHint: 'AOE от DEF • -30% SPD', description: 'Мощный удар от защиты по всем врагам со штрафом скорости', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 2.1, scaling: 'DEF', applyEffect: { type: 'SPD_DOWN', turns: 2, chance: 85, isDebuff: true } }
    ]
  },
  {
    baseId: 'leg_dracomorph',
    visualSeed: 1003,
    name: 'Дракоморф',
    title: 'Повелитель Ядов',
    faction: 'LIZARDMEN',
    role: 'Разлом + Слабость + Яды',
    scaling: 'ATK',
    passiveName: 'Дыхание Скверны',
    passiveHint: '+35% урон по целям с дебаффами',
    counterChance: 15,
    auraLabel: 'Аура: +50 ACC во всех боях',
    auraType: 'ACC_FLAT',
    auraValue: 50,
    auraScope: 'ALL_BATTLES',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'NIX',
    color: '#fbbf24',
    baseHp: 2200,
    baseAtk: 195,
    baseDef: 130,
    baseSpd: 103,
    critRate: 30,
    critDmg: 68,
    acc: 45,
    res: 25,
    armorPen: 15,
    poisonPower: 35,
    bossBonus: 25,
    controlAcc: 20,
    skills: [
      { id: 'a1', name: 'Укус Виверны', effectHint: '1 цель • Добив доп. ход', description: 'Бьёт с ядом; при убийстве сразу ходит ещё раз', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.1, applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true }, extraTurnOnKill: true },
      { id: 'a2', name: 'Ядовитый Залп', effectHint: '4 удара • Яд 5%', description: '4 случайных удара, каждый накладывает Яд 5% на 2 хода', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 0.9, hits: 4, applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true } },
      { id: 'a3', name: 'Зловещий Взгляд', effectHint: 'Всем врагам -60% DEF + Слабость', description: 'Накладывает -60% DEF и Слабость на всех врагов без промаха', cooldown: 4, targetType: 'ALL_ENEMIES', multiplier: 1.5, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 100, isDebuff: true } }
    ]
  },
  {
    baseId: 'leg_trunda',
    visualSeed: 1004,
    name: 'Трунда Златокудрая',
    title: 'Ярость Горна',
    faction: 'DWARVES',
    role: 'Топ AOE-Нюкер',
    scaling: 'ATK',
    passiveName: 'Молот Дворфов',
    passiveHint: '+25% C.DMG и игнор 20% DEF',
    counterChance: 20,
    auraLabel: 'Аура: +35% ATK на Арене',
    auraType: 'ATK_PCT',
    auraValue: 35,
    auraScope: 'ARENA',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'BORG',
    color: '#fbbf24',
    baseHp: 2150,
    baseAtk: 215,
    baseDef: 135,
    baseSpd: 102,
    critRate: 35,
    critDmg: 75,
    acc: 20,
    res: 25,
    armorPen: 22,
    poisonPower: 0,
    bossBonus: 20,
    controlAcc: 15,
    skills: [
      { id: 'a1', name: 'Кузнечный Удар', effectHint: '2 удара • Оглушение', description: 'Бьёт 2 раза, шанс оглушить цель на 1 ход', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.25, hits: 2, applyEffect: { type: 'STUN', turns: 1, chance: 45, isDebuff: true } },
      { id: 'a2', name: 'Раскалённый Молот', effectHint: '1 цель + 60% урон остальным', description: 'Сокрушительный удар в цель с расплескиванием урона', cooldown: 3, targetType: 'SINGLE_ENEMY', multiplier: 3.4, ignoreDefPct: 25 },
      { id: 'a3', name: 'Горнило Ярости', effectHint: 'AOE x2 • Выжигание', description: 'Двойной массовый удар с Выжиганием здоровья всем врагам', cooldown: 4, targetType: 'ALL_ENEMIES', multiplier: 1.45, hits: 2, applyEffect: { type: 'HP_BURN', turns: 2, chance: 80, isDebuff: true } }
    ]
  },
  {
    baseId: 'leg_cardiel',
    visualSeed: 1005,
    name: 'Кардиэль',
    title: 'Падший Серафим',
    faction: 'SACRED_ORDER',
    role: 'Союзная Атака + Возрождение',
    scaling: 'ATK',
    passiveName: 'Хор Небес',
    passiveHint: 'Лечит команду на 7.5% каждый ход',
    counterChance: 20,
    auraLabel: 'Аура: +25% SPD во всех боях',
    auraType: 'SPD_PCT',
    auraValue: 25,
    auraScope: 'ALL_BATTLES',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'SERAPH',
    color: '#fbbf24',
    baseHp: 2500,
    baseAtk: 165,
    baseDef: 160,
    baseSpd: 108,
    critRate: 28,
    critDmg: 65,
    acc: 30,
    res: 40,
    armorPen: 10,
    poisonPower: 0,
    bossBonus: 20,
    controlAcc: 10,
    skills: [
      { id: 'a1', name: 'Свет Искупления', effectHint: '1 цель • Хил команды 12%', description: 'Атакует и исцеляет всех союзников на 12% их макс. HP', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9, healPercent: 12 },
      { id: 'a2', name: 'Небесная Защита', effectHint: 'Чистка + Возрождение', description: 'Снимает все штрафы и вешает Возрождение после смерти на всех', cooldown: 3, targetType: 'ALL_ALLIES', multiplier: 0, cleanseDebuffs: true, applyEffect: { type: 'REVIVE_ON_DEATH', turns: 2, chance: 100, isDebuff: false } },
      { id: 'a3', name: 'Призыв Серафима', effectHint: 'СОЮЗНАЯ АТАКА ВСЕЙ ПАЧКОЙ!', description: 'Даёт +30% Крит. шанс и приказывает ВСЕЙ команде ударить цель с A1!', cooldown: 4, targetType: 'SINGLE_ENEMY', multiplier: 2.0, allyAttack: true, applyEffect: { type: 'CRIT_UP', turns: 2, chance: 100, isDebuff: false } }
    ]
  },
  {
    baseId: 'epic_kael',
    visualSeed: 1006,
    name: 'Каэль',
    title: 'Тёмный Маг',
    faction: 'DARK_ELVES',
    role: 'Стартовый Топ-Ядовик',
    scaling: 'ATK',
    passiveName: 'Тёмный Поток',
    passiveHint: '+25% ход за каждое убийство',
    counterChance: 15,
    auraLabel: 'Аура: +15% HP во всех боях',
    auraType: 'HP_PCT',
    auraValue: 15,
    auraScope: 'ALL_BATTLES',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    model: 'KELVIN',
    color: '#c084fc',
    baseHp: 1950,
    baseAtk: 175,
    baseDef: 118,
    baseSpd: 103,
    critRate: 28,
    critDmg: 65,
    acc: 35,
    res: 20,
    armorPen: 10,
    poisonPower: 25,
    bossBonus: 20,
    controlAcc: 10,
    skills: [
      { id: 'a1', name: 'Тёмная Стрела', effectHint: '1 цель • Яд 5%', description: 'Атакует врага с 80% шансом наложить Яд 5%', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9, applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true } },
      { id: 'a2', name: 'Кислотный Ливень', effectHint: 'AOE • +15% Крит. шанс', description: 'Массовый залп по всем врагам с повышенным критом', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 2.15 },
      { id: 'a3', name: 'Дезинтеграция', effectHint: '4 удара • Яд 5% каждый', description: 'Бьёт 4 раза случайных врагов, накладывая Яд 5%', cooldown: 4, targetType: 'ALL_ENEMIES', multiplier: 0.85, hits: 4, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } }
    ]
  },
  {
    baseId: 'epic_apothecary',
    visualSeed: 1007,
    name: 'Апотекарий',
    title: 'Мастер Эликсиров',
    faction: 'HIGH_ELVES',
    role: 'Топ-Лекарь + Залив 3-хита',
    scaling: 'ATK',
    passiveName: 'Живая Вода',
    passiveHint: 'Лечение может критовать!',
    counterChance: 12,
    auraLabel: 'Аура: +21% DEF в Подземельях',
    auraType: 'DEF_PCT',
    auraValue: 21,
    auraScope: 'DUNGEONS',
    rarity: 'RARE',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#38bdf8',
    baseHp: 1920,
    baseAtk: 130,
    baseDef: 128,
    baseSpd: 106,
    critRate: 25,
    critDmg: 55,
    acc: 20,
    res: 28,
    armorPen: 5,
    poisonPower: 0,
    bossBonus: 10,
    controlAcc: 5,
    skills: [
      { id: 'a1', name: 'Град Ударов', effectHint: '3 удара (топ против Лавы!)', description: 'Бьёт 3 раза — идеально сбивает щит Лавового Рыцаря', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 0.72, hits: 3 },
      { id: 'a2', name: 'Успокоение', effectHint: 'Мощный Хил 35% HP', description: 'Исцеляет команду на 35% здоровья', cooldown: 2, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 35 },
      { id: 'a3', name: 'Дар Скорости', effectHint: 'Всем +30% SPD +15% ход', description: 'Заливает +15% полоски хода и вешает +30% SPD на всю пачку', cooldown: 3, targetType: 'ALL_ALLIES', multiplier: 0, tmChange: 15, applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false } }
    ]
  },
  {
    baseId: 'epic_coldheart',
    visualSeed: 1008,
    name: 'Холодное Сердце',
    title: 'Убийца Боссов',
    faction: 'DARK_ELVES',
    role: 'Урон от MAX HP + Срез 100% хода',
    scaling: 'MAX_HP',
    passiveName: 'Ледяной Взор',
    passiveHint: '+30% C.RATE на А3',
    counterChance: 15,
    auraLabel: 'Аура: +20% ATK в Подземельях',
    auraType: 'ATK_PCT',
    auraValue: 20,
    auraScope: 'DUNGEONS',
    rarity: 'RARE',
    affinity: 'VOID',
    model: 'VEX',
    color: '#38bdf8',
    baseHp: 1680,
    baseAtk: 165,
    baseDef: 102,
    baseSpd: 103,
    critRate: 30,
    critDmg: 75,
    acc: 35,
    res: 18,
    armorPen: 18,
    poisonPower: 0,
    bossBonus: 35,
    controlAcc: 15,
    skills: [
      { id: 'a1', name: 'Град Стрел', effectHint: '4 удара • Штраф лечения', description: '4 быстрых выстрела (гроза Лавового Рыцаря)', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 0.58, hits: 4, applyEffect: { type: 'HEAL_REDUCTION', turns: 2, chance: 70, isDebuff: true } },
      { id: 'a2', name: 'Искусство Смерти', effectHint: 'AOE • Яд 5%', description: 'Выпускает град ядовитых стрел по всем врагам', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } },
      { id: 'a3', name: 'Искатель Сердец', effectHint: 'Урон от MAX HP Босса + -100% ход!', description: 'Наносит огромный урон от MAX HP цели и обнуляет её полоску хода', cooldown: 4, targetType: 'SINGLE_ENEMY', multiplier: 3.2, scaling: 'MAX_HP', tmChange: -100 }
    ]
  },
  {
    baseId: 'epic_miscreated',
    visualSeed: 1009,
    name: 'Страхолюд',
    title: 'Творение Ночи',
    faction: 'KNIGHTS_REVENANT',
    role: 'Щит от урона + Контроль Паучихи',
    scaling: 'MAX_HP',
    passiveName: 'Пугающий Облик',
    passiveHint: 'Стан при получении крита',
    counterChance: 20,
    auraLabel: 'Аура: +30% HP в Подземельях',
    auraType: 'HP_PCT',
    auraValue: 30,
    auraScope: 'DUNGEONS',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    model: 'MORT',
    color: '#c084fc',
    baseHp: 2450,
    baseAtk: 135,
    baseDef: 140,
    baseSpd: 101,
    critRate: 24,
    critDmg: 60,
    acc: 38,
    res: 28,
    armorPen: 8,
    poisonPower: 0,
    bossBonus: 20,
    controlAcc: 25,
    skills: [
      { id: 'a1', name: 'Молния Ужаса', effectHint: '2 удара • Стан', description: '2 удара от Max HP с шансом оглушить', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.1, scaling: 'MAX_HP', hits: 2, applyEffect: { type: 'STUN', turns: 1, chance: 55, isDebuff: true } },
      { id: 'a2', name: 'Грозовая Буря', effectHint: 'AOE Стан + Огромный Щит команде', description: 'Бьёт всех врагов с шансом Стана и вешает Щит на всю команду', cooldown: 3, targetType: 'ALL_ENEMIES', multiplier: 1.95, scaling: 'MAX_HP', applyEffect: { type: 'STUN', turns: 1, chance: 75, isDebuff: true } },
      { id: 'a3', name: 'Защита Тьмы', effectHint: 'Всем Регенерация + Блок урона', description: 'Накладывает Регенерацию 15% и Блок урона на всю команду', cooldown: 4, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 20, applyEffect: { type: 'CONTINUOUS_HEAL', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 25 } }
    ]
  },
  {
    baseId: 'myth_siegfrund',
    visualSeed: 1010,
    name: 'Зигфрунд Нефилим',
    title: 'Воплощение Зари и Сумрака',
    faction: 'SACRED_ORDER',
    role: 'Мифический Разрушитель',
    scaling: 'ATK',
    passiveName: 'Крылья Нефилима',
    passiveHint: 'Блок урона при смертельном ударе + Сброс КД',
    counterChance: 28,
    auraLabel: 'Аура: +32% ATK во всех боях',
    auraType: 'ATK_PCT',
    auraValue: 32,
    auraScope: 'ALL_BATTLES',
    rarity: 'MYTHIC',
    affinity: 'MAGIC',
    model: 'VALKYR',
    color: '#f43f5e',
    baseHp: 2850,
    baseAtk: 245,
    baseDef: 165,
    baseSpd: 112,
    critRate: 38,
    critDmg: 85,
    acc: 45,
    res: 45,
    armorPen: 28,
    poisonPower: 15,
    bossBonus: 35,
    controlAcc: 20,
    skills: [
      { id: 'a1', name: 'Клинок Света', effectHint: '2 удара • Игнор 30% DEF', description: 'Двойной удар с игнорированием брони и исцелением', cooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.45, hits: 2, ignoreDefPct: 30, healPercent: 12 },
      { id: 'a2', name: 'Кара Нефилима', effectHint: '1 цель • Доп. ход при убийстве', description: 'Смертоносный удар, который при добивании бьёт всех врагов', cooldown: 3, targetType: 'SINGLE_ENEMY', multiplier: 3.8, ignoreDefPct: 35, extraTurnOnKill: true },
      { id: 'a3', name: 'Апофеоз Зари', effectHint: 'AOE • -60% DEF + Блок бонусов', description: 'Стирает баффы, накладывает -60% DEF и наносит сокрушительный урон', cooldown: 4, targetType: 'ALL_ENEMIES', multiplier: 2.55, ignoreDefPct: 30, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 100, isDebuff: true } }
    ]
  }
];

const FIRST_NAMES = [
  'Аэрон', 'Борг', 'Валькир', 'Грей', 'Дарион', 'Зел', 'Игнис', 'Кай', 'Люмен', 'Морт',
  'Никс', 'Орион', 'Рен', 'Серафим', 'Торн', 'Ульф', 'Фен', 'Хард', 'Цир', 'Эйр',
  'Брам', 'Вейл', 'Драк', 'Кал', 'Лир', 'Мира', 'Рок', 'Сол', 'Тарн', 'Фрея',
  'Кайрос', 'Магнус', 'Вайпер', 'Танатос', 'Моргарот', 'Гелиос', 'Нокс', 'Лиара', 'Висп', 'Кор'
];

const TITLES = [
  'Железный', 'Светлый', 'Тёмный', 'Буревестник', 'Страж', 'Вестник', 'Клинок', 'Хранитель',
  'Жнец', 'Повелитель', 'Охотник', 'Странник', 'Воитель', 'Мастер', 'Владыка'
];

const AFFINITIES: Affinity[] = ['FORCE', 'MAGIC', 'SPIRIT', 'VOID'];
const SCALINGS: DamageScaling[] = ['ATK', 'DEF', 'MAX_HP', 'ATK_DEF'];
const MODELS: CharacterModel[] = ['VALKYR', 'BORG', 'VEX', 'KELVIN', 'SERAPH', 'MORT', 'NIX', 'BASTION'];

function buildFullHeroCatalog(): HeroTemplate[] {
  const list: HeroTemplate[] = [...SIGNATURE_HEROES];
  const plan: { rarity: Rarity; count: number; baseScale: number }[] = [
    { rarity: 'RARE', count: 55, baseScale: 1.0 },
    { rarity: 'EPIC', count: 60, baseScale: 1.32 },
    { rarity: 'LEGENDARY', count: 160, baseScale: 1.68 },
    { rarity: 'MYTHIC', count: 15, baseScale: 2.15 }
  ];

  let idx = 0;
  for (const block of plan) {
    const rInfo = RARITY_LABELS[block.rarity];
    for (let i = 0; i < block.count; i++) {
      const fName = FIRST_NAMES[(idx * 7 + i * 3) % FIRST_NAMES.length];
      const title = TITLES[(idx * 5 + i) % TITLES.length];
      const faction = ALL_FACTIONS[idx % ALL_FACTIONS.length];
      const scaling = SCALINGS[idx % SCALINGS.length];
      const model = MODELS[idx % MODELS.length];
      const affinity = AFFINITIES[idx % AFFINITIES.length];
      const scale = block.baseScale * (1 + (i % 6) * 0.02);
      const hitsA1 = idx % 4 === 0 ? 3 : idx % 2 === 0 ? 2 : 1;

      list.push({
        baseId: `${block.rarity.toLowerCase()}_${i + 1}`,
        visualSeed: idx + 1,
        name: `${fName} ${title}`,
        title: FACTION_NAMES[faction].name,
        faction,
        role: scaling === 'DEF' ? 'Защитник (DEF)' : scaling === 'MAX_HP' ? 'Убийца Боссов' : idx % 3 === 0 ? 'Поддержка' : 'Атака',
        scaling,
        passiveName: 'Закалка Боя',
        passiveHint: scaling === 'DEF' ? 'Урон от DEF' : scaling === 'MAX_HP' ? 'Урон от MAX HP' : '+15% крит. урон',
        counterChance: scaling === 'DEF' ? 22 : 14,
        auraLabel: `Аура: +${block.rarity === 'MYTHIC' ? 30 : block.rarity === 'LEGENDARY' ? 24 : 18}% ${scaling === 'DEF' ? 'DEF' : 'SPD'} в Подземельях`,
        auraType: scaling === 'DEF' ? 'DEF_PCT' : 'SPD_PCT',
        auraValue: block.rarity === 'MYTHIC' ? 30 : block.rarity === 'LEGENDARY' ? 24 : 18,
        auraScope: 'DUNGEONS',
        rarity: block.rarity,
        affinity,
        model,
        color: rInfo.color,
        baseHp: Math.round((scaling === 'MAX_HP' ? 2350 : 1850) * scale),
        baseAtk: Math.round((scaling === 'ATK' ? 175 : 135) * scale),
        baseDef: Math.round((scaling === 'DEF' ? 185 : 120) * scale),
        baseSpd: Math.round(98 + (block.rarity === 'MYTHIC' ? 11 : block.rarity === 'LEGENDARY' ? 7 : 3) + (i % 5)),
        critRate: Math.min(45, 22 + (block.rarity === 'MYTHIC' ? 14 : block.rarity === 'LEGENDARY' ? 8 : 3)),
        critDmg: 55 + (block.rarity === 'MYTHIC' ? 28 : block.rarity === 'LEGENDARY' ? 15 : 6),
        acc: Math.round(25 * scale),
        res: Math.round(22 * scale),
        armorPen: Math.round(10 * Math.sqrt(scale)),
        poisonPower: idx % 5 === 0 ? 25 : 0,
        bossBonus: Math.round(15 * Math.sqrt(scale)),
        controlAcc: Math.round(12 * Math.sqrt(scale)),
        skills: [
          {
            id: 'a1',
            name: 'Удар Клинка',
            effectHint: `${hitsA1} уд. • ${idx % 3 === 0 ? '-50% ATK' : 'Срез хода'}`,
            description: `Атакует ${hitsA1} раз(а)`,
            cooldown: 0,
            targetType: 'SINGLE_ENEMY',
            multiplier: Number(((1.85 / hitsA1) * (1 + (scale - 1) * 0.14)).toFixed(2)),
            scaling,
            hits: hitsA1,
            tmChange: idx % 3 !== 0 ? -15 : undefined,
            applyEffect: idx % 3 === 0 ? { type: 'ATK_DOWN', turns: 2, chance: 70, isDebuff: true } : undefined
          },
          {
            id: 'a2',
            name: idx % 2 === 0 ? 'Боевой Клич' : 'Разлом Строя',
            effectHint: idx % 2 === 0 ? 'Всем +60% DEF + Реген' : 'AOE • -60% DEF',
            description: idx % 2 === 0 ? 'Усиливает команду' : 'Массовый удар по всем',
            cooldown: 3,
            targetType: idx % 2 === 0 ? 'ALL_ALLIES' : 'ALL_ENEMIES',
            multiplier: idx % 2 === 0 ? 0 : Number((1.95 * (1 + (scale - 1) * 0.14)).toFixed(2)),
            scaling,
            healPercent: idx % 2 === 0 ? 22 : undefined,
            applyEffect:
              idx % 2 === 0
                ? { type: 'DEF_UP', turns: 2, chance: 100, isDebuff: false }
                : { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true }
          },
          {
            id: 'a3',
            name: idx % 4 === 0 ? 'Единый Натиск' : 'Сокрушение Тьмы',
            effectHint: idx % 4 === 0 ? 'Союзная атака!' : 'AOE • Слабость / Выжигание',
            description: idx % 4 === 0 ? 'Вся команда бьёт цель!' : 'Мощный массовый приём',
            cooldown: 4,
            targetType: idx % 4 === 0 ? 'SINGLE_ENEMY' : 'ALL_ENEMIES',
            multiplier: Number((2.25 * (1 + (scale - 1) * 0.14)).toFixed(2)),
            scaling,
            allyAttack: idx % 4 === 0,
            applyEffect:
              idx % 4 !== 0
                ? { type: idx % 2 === 0 ? 'HP_BURN' : 'WEAKEN', turns: 2, chance: 78, isDebuff: true }
                : undefined
          }
        ]
      });
      idx += 1;
    }
  }
  return list;
}

export const HERO_CATALOG: HeroTemplate[] = buildFullHeroCatalog();

export function rollSummonByShard(shardType: ShardType): {
  template: HeroTemplate;
  wasRareRare: boolean;
} {
  let targetRarity: Rarity = 'RARE';
  const r = Math.random() * 100;

  if (shardType === 'ANCIENT') {
    if (r < 82) targetRarity = 'RARE';
    else if (r < 97) targetRarity = 'EPIC';
    else targetRarity = 'LEGENDARY';
  } else if (shardType === 'VOID') {
    if (r < 76) targetRarity = 'RARE';
    else if (r < 96) targetRarity = 'EPIC';
    else targetRarity = 'LEGENDARY';
  } else if (shardType === 'PRIMAL') {
    if (r < 40) targetRarity = 'EPIC';
    else if (r < 95) targetRarity = 'LEGENDARY';
    else targetRarity = 'MYTHIC';
  } else {
    if (r < 85) targetRarity = 'EPIC';
    else targetRarity = 'LEGENDARY';
  }

  let pool = HERO_CATALOG.filter((h) => h.rarity === targetRarity);
  if (shardType === 'VOID') {
    const voidPool = pool.filter((h) => h.affinity === 'VOID');
    if (voidPool.length > 0) pool = voidPool;
  }
  const candidates = pool.length > 0 ? pool : HERO_CATALOG;
  const template = candidates[Math.floor(Math.random() * candidates.length)];
  return { template, wasRareRare: targetRarity === 'MYTHIC' || targetRarity === 'LEGENDARY' };
}

export function pickAutoSkill(unit: BattleUnit): Skill {
  const avail = unit.skills.filter((s) => s.currentCooldown === 0);
  if (avail.length === 0) return unit.skills[0];

  const prio = unit.autoPriority || 'SMART';
  if (prio === 'DEBUFF_FIRST') {
    const d = avail.find((s) => s.applyEffect?.isDebuff);
    if (d) return d;
  }
  if (prio === 'BUFF_FIRST') {
    const b = avail.find((s) => s.targetType === 'ALL_ALLIES' || s.allyAttack);
    if (b) return b;
  }
  if (prio === 'SAVE_A3') {
    const nonA3 = avail.filter((s) => s.id !== 'a3');
    if (nonA3.length > 0) return [...nonA3].sort((a, b) => b.cooldown - a.cooldown)[0];
  }
  return [...avail].sort((a, b) => b.cooldown - a.cooldown)[0];
}

export function rollItemRarity(): ItemRarity {
  const r = Math.random() * 100;
  if (r < 60) return 'RARE';
  if (r < 86) return 'EPIC';
  if (r < 97) return 'LEGENDARY';
  return 'MYTHIC';
}

export function rollRandomSubStats(count: number, mult: number): SubStatEntry[] {
  const pool: { key: SubStatEntry['key']; label: string; min: number; max: number }[] = [
    { key: 'hp', label: 'HP', min: 90, max: 210 },
    { key: 'atk', label: 'ATK', min: 14, max: 34 },
    { key: 'def', label: 'DEF', min: 14, max: 34 },
    { key: 'spd', label: 'SPD', min: 3, max: 7 },
    { key: 'critRate', label: 'Крит%', min: 3, max: 6 },
    { key: 'critDmg', label: 'КритУр%', min: 5, max: 14 },
    { key: 'acc', label: 'Метк', min: 5, max: 15 },
    { key: 'res', label: 'Сопр', min: 5, max: 15 },
    { key: 'armorPen', label: 'Пробой%', min: 2, max: 6 }
  ];
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map((item) => ({
    key: item.key,
    label: item.label,
    value: Math.max(1, Math.round((item.min + Math.random() * (item.max - item.min)) * mult))
  }));
}

export function generateArtifact(
  stagePower = 1,
  forcedSet?: GearSetId,
  forcedSlot?: GearSlot,
  forcedRarity?: ItemRarity
): Artifact {
  const slot = forcedSlot || ALL_GEAR_SLOTS[Math.floor(Math.random() * ALL_GEAR_SLOTS.length)];
  const setObj =
    (forcedSet ? GEAR_SET_MAP[forcedSet] : undefined) ||
    GEAR_SETS[Math.floor(Math.random() * GEAR_SETS.length)];
  const rarity = forcedRarity || rollItemRarity();
  const rInfo = ITEM_RARITY_INFO[rarity];
  const mult = (1 + (stagePower - 1) * 0.16) * rInfo.statMult;

  return {
    id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `${GEAR_SLOT_LABELS[slot].split(' ')[0]} • ${setObj.name.split(' ')[0]}`,
    slot,
    set: setObj.id,
    rarity,
    level: 1,
    flatAtk: slot === 'WEAPON' || slot === 'RING' ? Math.round((28 + Math.random() * 14) * mult) : Math.round(6 * mult),
    flatHp: slot === 'HELMET' || slot === 'CHESTPLATE' || slot === 'RING' ? Math.round((250 + Math.random() * 120) * mult) : Math.round(60 * mult),
    flatDef: slot === 'SHIELD' || slot === 'CHESTPLATE' ? Math.round((24 + Math.random() * 12) * mult) : Math.round(7 * mult),
    bonusSpd: slot === 'BOOTS' ? Math.round((7 + Math.random() * 4) * mult) : Math.round((1 + Math.random() * 2) * mult),
    bonusCritDmg: slot === 'GAUNTLETS' || slot === 'AMULET' ? Math.round((15 + Math.random() * 8) * mult) : Math.round(4 * mult),
    bonusAcc: slot === 'BANNER' ? Math.round((18 + Math.random() * 9) * mult) : Math.round(4 * mult),
    subStats: rollRandomSubStats(rInfo.subCount, mult)
  };
}

export function getArtifactScaledBonus(art: Artifact) {
  const lvlMult = 1 + (art.level - 1) * 0.11;
  let subHp = 0, subAtk = 0, subDef = 0, subSpd = 0, subCritRate = 0, subCritDmg = 0, subAcc = 0, subRes = 0, subPen = 0;
  for (const s of art.subStats || []) {
    const val = Math.round(s.value * lvlMult);
    if (s.key === 'hp') subHp += val;
    if (s.key === 'atk') subAtk += val;
    if (s.key === 'def') subDef += val;
    if (s.key === 'spd') subSpd += val;
    if (s.key === 'critRate') subCritRate += val;
    if (s.key === 'critDmg') subCritDmg += val;
    if (s.key === 'acc') subAcc += val;
    if (s.key === 'res') subRes += val;
    if (s.key === 'armorPen') subPen += val;
  }
  return {
    atk: Math.round(art.flatAtk * lvlMult) + subAtk,
    hp: Math.round(art.flatHp * lvlMult) + subHp,
    def: Math.round(art.flatDef * lvlMult) + subDef,
    spd: Math.round(art.bonusSpd * lvlMult) + subSpd,
    critRate: subCritRate,
    critDmg: Math.round(art.bonusCritDmg * lvlMult) + subCritDmg,
    acc: Math.round(art.bonusAcc * lvlMult) + subAcc,
    res: subRes,
    armorPen: subPen
  };
}

export const createEmptyGreatHall = (): GreatHallState => ({
  FORCE: { hpLvl: 0, atkLvl: 0, defLvl: 0, critDmgLvl: 0, accLvl: 0, resLvl: 0 },
  MAGIC: { hpLvl: 0, atkLvl: 0, defLvl: 0, critDmgLvl: 0, accLvl: 0, resLvl: 0 },
  SPIRIT: { hpLvl: 0, atkLvl: 0, defLvl: 0, critDmgLvl: 0, accLvl: 0, resLvl: 0 },
  VOID: { hpLvl: 0, atkLvl: 0, defLvl: 0, critDmgLvl: 0, accLvl: 0, resLvl: 0 }
});

export function getHeroFullStats(hero: OwnedHero, artifacts: Artifact[], greatHall?: GreatHallState) {
  const tpl = HERO_CATALOG.find((h) => h.baseId === hero.baseId) || HERO_CATALOG[0];
  const rank = Math.max(1, Math.min(6, hero.rank || 3));
  const asc = Math.max(0, Math.min(rank, hero.ascension || 0));
  const clampedLvl = Math.max(1, Math.min(MAX_HERO_LEVEL, hero.level));
  const books = hero.skillBooks || 0;
  const lvlMult = 1 + (clampedLvl - 1) * 0.042 + (rank - 3) * 0.16 + asc * 0.035 + books * 0.025;

  const equipped = artifacts.filter((a) => a.equippedBy === hero.instanceId);
  let artHp = 0, artAtk = 0, artDef = 0, artSpd = 0, artCritRate = 0, artCritDmg = 0, artAcc = 0, artRes = 0, artPen = 0;
  const setCounts: Record<string, number> = {};

  for (const art of equipped) {
    const b = getArtifactScaledBonus(art);
    artHp += b.hp;
    artAtk += b.atk;
    artDef += b.def;
    artSpd += b.spd;
    artCritRate += b.critRate;
    artCritDmg += b.critDmg;
    artAcc += b.acc;
    artRes += b.res;
    artPen += b.armorPen;
    setCounts[art.set] = (setCounts[art.set] || 0) + 1;
  }

  let setSpd = 0, setCritRate = 0, setCritDmg = 0, setAcc = 0, setRes = 0, setPen = 0, setPoison = 0, setBoss = 0, setCtrl = 0, setLifesteal = 0, setDmgRed = 0, setHealBonus = 0, setCounterBonus = 0, setExtraTurn = 0, setStartShield = 0;

  for (const [setId, count] of Object.entries(setCounts)) {
    const defObj = GEAR_SET_MAP[setId];
    if (!defObj) continue;
    const procs = Math.floor(count / defObj.piecesNeeded);
    if (procs <= 0) continue;
    setSpd += (defObj.spd || 0) * procs;
    setCritRate += (defObj.critRate || 0) * procs;
    setCritDmg += (defObj.critDmg || 0) * procs;
    setAcc += (defObj.acc || 0) * procs;
    setRes += (defObj.res || 0) * procs;
    setPen += (defObj.armorPen || 0) * procs;
    setPoison += (defObj.poisonPower || 0) * procs;
    setBoss += (defObj.bossBonus || 0) * procs;
    setCtrl += (defObj.controlAcc || 0) * procs;
    setLifesteal += (defObj.lifestealPct || 0) * procs;
    setDmgRed += (defObj.dmgReduction || 0) * procs;
    setHealBonus += (defObj.healBonus || 0) * procs;
    setCounterBonus += (defObj.counterBonus || 0) * procs;
    setExtraTurn += (defObj.extraTurnChance || 0) * procs;
    setStartShield += (defObj.startShieldPct || 0) * procs;
  }

  const gh = greatHall?.[tpl.affinity] || { hpLvl: 0, atkLvl: 0, defLvl: 0, critDmgLvl: 0, accLvl: 0, resLvl: 0 };
  const cap = hero.capstone || 'NONE';

  return {
    tpl,
    equipped,
    lifestealPct: setLifesteal,
    dmgReduction: Math.min(60, setDmgRed),
    healBonus: Math.round(setHealBonus),
    counterBonus: setCounterBonus,
    extraTurnChance: setExtraTurn,
    startShieldPct: setStartShield,
    maxHp: Math.round((tpl.baseHp * lvlMult + artHp) * (1 + gh.hpLvl * 0.02)),
    atk: Math.round((tpl.baseAtk * lvlMult + artAtk) * (1 + gh.atkLvl * 0.02)),
    def: Math.round((tpl.baseDef * lvlMult + artDef) * (1 + gh.defLvl * 0.02)),
    spd: tpl.baseSpd + asc * 2 + artSpd + setSpd,
    critRate: Math.min(100, tpl.critRate + asc * 2 + artCritRate + setCritRate),
    critDmg: Math.round(tpl.critDmg + asc * 4 + artCritDmg + setCritDmg + gh.critDmgLvl * 2.5),
    acc: Math.round(tpl.acc + asc * 4 + artAcc + setAcc + gh.accLvl * 8 + (cap === 'EAGLE_EYE' ? 50 : 0)),
    res: Math.round(tpl.res + asc * 4 + artRes + setRes + gh.resLvl * 8 + (cap === 'UNSHAKABLE' ? 50 : 0)),
    armorPen: Math.min(85, tpl.armorPen + artPen + setPen + (cap === 'HELMSMASHER' ? 15 : 0)),
    poisonPower: tpl.poisonPower + setPoison,
    bossBonus: Math.round(tpl.bossBonus + setBoss),
    controlAcc: tpl.controlAcc + setCtrl
  };
}

export function buildBattleUnitFromOwned(
  hero: OwnedHero,
  artifacts: Artifact[],
  slotIndex: number,
  leaderAura?: { auraType: LeaderAuraType; auraValue: number },
  greatHall?: GreatHallState
): BattleUnit {
  const s = getHeroFullStats(hero, artifacts, greatHall);
  let hp = s.maxHp;
  let atk = s.atk;
  let def = s.def;
  let spd = s.spd;
  let acc = s.acc;
  let critRate = s.critRate;

  if (leaderAura) {
    if (leaderAura.auraType === 'HP_PCT') hp = Math.round(hp * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'ATK_PCT') atk = Math.round(atk * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'DEF_PCT') def = Math.round(def * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'SPD_PCT') spd = Math.round(spd * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'ACC_FLAT') acc += leaderAura.auraValue;
    if (leaderAura.auraType === 'CRIT_PCT') critRate = Math.min(100, critRate + leaderAura.auraValue);
  }

  const isMythic = s.tpl.rarity === 'MYTHIC';
  const bookMult = 1 + (hero.skillBooks || 0) * 0.035;

  return {
    uid: `p_${hero.instanceId}_${slotIndex}`,
    visualSeed: s.tpl.visualSeed,
    isMythic,
    heroInstanceId: hero.instanceId,
    faction: s.tpl.faction,
    scaling: s.tpl.scaling,
    capstone: hero.capstone || 'NONE',
    autoPriority: hero.autoPriority || 'SMART',
    name: s.tpl.name,
    role: `${s.tpl.role} • ${hero.rank}★ Ур.${hero.level}`,
    passiveName: s.tpl.passiveName,
    passiveHint: s.tpl.passiveHint,
    counterChance: Math.min(80, s.tpl.counterChance + s.counterBonus),
    lifestealPct: s.lifestealPct,
    dmgReduction: s.dmgReduction,
    healBonus: s.healBonus,
    extraTurnChance: s.extraTurnChance,
    armorPen: s.armorPen,
    poisonPower: s.poisonPower,
    bossBonus: s.bossBonus,
    controlAcc: s.controlAcc,
    team: 'PLAYER',
    affinity: s.tpl.affinity,
    model: s.tpl.model,
    color: s.tpl.color,
    maxHp: hp,
    currentHp: hp,
    shieldHp: Math.round(hp * ((isMythic ? 0.12 : 0) + s.startShieldPct / 100)),
    atk,
    def,
    spd,
    critRate,
    critDmg: s.critDmg,
    acc,
    res: s.res,
    turnMeter: isMythic ? 12 : 0,
    effects: [],
    isDead: false,
    skills: s.tpl.skills.map((sk) => ({
      ...sk,
      multiplier: Number((sk.multiplier * bookMult).toFixed(2)),
      currentCooldown: 0
    }))
  };
}

export function getAffinityRelation(att: Affinity, def: Affinity): -1 | 0 | 1 {
  if (att === 'VOID' || def === 'VOID' || att === def) return 0;
  if (
    (att === 'FORCE' && def === 'SPIRIT') ||
    (att === 'SPIRIT' && def === 'MAGIC') ||
    (att === 'MAGIC' && def === 'FORCE')
  ) {
    return 1;
  }
  return -1;
}

export function getEffectiveSpeed(u: BattleUnit): number {
  let mult = 1;
  if (u.effects.some((e) => e.type === 'SPD_UP')) mult += 0.3;
  if (u.effects.some((e) => e.type === 'SPD_DOWN')) mult -= 0.3;
  return Math.max(30, u.spd * mult);
}

export function calculateDamage(
  att: BattleUnit,
  def: BattleUnit,
  mult: number,
  skillScaling?: DamageScaling,
  ignoreDefPct = 0
) {
  const rel = getAffinityRelation(att.affinity, def.affinity);
  const isWeak = rel === -1 && Math.random() < 0.35;

  const atkMult = att.effects.some((e) => e.type === 'ATK_UP') ? 1.5 : att.effects.some((e) => e.type === 'ATK_DOWN') ? 0.5 : 1;
  const defMult = def.effects.some((e) => e.type === 'DEF_UP') ? 1.6 : def.effects.some((e) => e.type === 'DEF_DOWN') ? 0.4 : 1;

  const activeScaling = skillScaling || att.scaling || 'ATK';
  let statPower = att.atk * atkMult;
  if (activeScaling === 'DEF') {
    statPower = att.def * (att.effects.some((e) => e.type === 'DEF_UP') ? 1.6 : 1) * 1.18;
  } else if (activeScaling === 'MAX_HP') {
    statPower = att.maxHp * 0.11 + (def.isBoss ? Math.min(def.maxHp * 0.045, att.maxHp * 0.9) : def.maxHp * 0.06);
  } else if (activeScaling === 'ATK_DEF') {
    statPower = (att.atk * atkMult + att.def) * 0.65;
  }

  const totalPen = Math.min(90, att.armorPen + ignoreDefPct);
  const penFactor = Math.max(0.1, 1 - totalPen / 100);
  const effDef = def.def * defMult * penFactor;

  const mitigation = 260 / (260 + effDef * 0.85);
  let dmg = statPower * mult * mitigation * (0.94 + Math.random() * 0.12);

  let isCrit = false;
  if (isWeak) {
    dmg *= 0.7;
  } else {
    const critBuff = att.effects.some((e) => e.type === 'CRIT_UP') ? 30 : 0;
    const critChance = Math.min(100, att.critRate + critBuff + (rel === 1 ? 15 : 0));
    if (Math.random() * 100 < critChance) {
      isCrit = true;
      dmg *= 1 + att.critDmg / 100;
    }
  }

  if (def.effects.some((e) => e.type === 'WEAKEN')) {
    dmg *= 1.25;
  }

  // Таланты 6 ранга: Военных дел мастер / Гроза великанов
  if (att.capstone === 'WARMASTER' && Math.random() < 0.6) {
    dmg += def.isBoss ? Math.min(65000, def.maxHp * 0.04) : def.maxHp * 0.1;
  } else if (att.capstone === 'GIANT_SLAYER' && Math.random() < 0.35) {
    dmg += def.isBoss ? Math.min(45000, def.maxHp * 0.03) : def.maxHp * 0.075;
  }

  if (def.isBoss && att.bossBonus > 0) {
    dmg *= 1 + att.bossBonus / 100;
  }

  if (def.dmgReduction && def.dmgReduction > 0) {
    dmg *= 1 - def.dmgReduction / 100;
  }

  // Щит Лавового Рыцаря режет входящий урон на 80% пока не сбит
  if (def.bossMechanics === 'FIRE_KNIGHT' && (def.bossShieldHits || 0) > 0) {
    dmg *= 0.2;
  }

  return { damage: Math.max(1, Math.round(dmg)), isCrit, isWeak };
}

export function checkDebuffLanded(
  acc: number,
  res: number,
  baseChance: number,
  bonusChance = 0,
  controlAcc = 0
): boolean {
  const rawChance = Math.min(100, baseChance + bonusChance);
  if (Math.random() * 100 > rawChance) return false;
  const chance = Math.max(8, Math.min(97, 82 + (acc + controlAcc - res) * 0.45));
  return Math.random() * 100 < chance;
}

export const createStarterRoster = (): OwnedHero[] => [
  { instanceId: 'h_kael', baseId: 'epic_kael', level: 10, rank: 4, ascension: 2, skillBooks: 1, masteryScrolls: 20, capstone: 'NONE', autoPriority: 'SMART' },
  { instanceId: 'h_apothecary', baseId: 'epic_apothecary', level: 8, rank: 3, ascension: 2, skillBooks: 1, masteryScrolls: 10, capstone: 'NONE', autoPriority: 'BUFF_FIRST' },
  { instanceId: 'h_r_1', baseId: 'rare_1', level: 6, rank: 3, ascension: 1, skillBooks: 0, masteryScrolls: 0, capstone: 'NONE', autoPriority: 'DEBUFF_FIRST' },
  { instanceId: 'h_r_2', baseId: 'rare_2', level: 6, rank: 3, ascension: 1, skillBooks: 0, masteryScrolls: 0, capstone: 'NONE', autoPriority: 'SMART' }
];

export const createStarterArtifacts = (): Artifact[] => [
  generateArtifact(1, 'SET_04', 'WEAPON', 'EPIC'),
  generateArtifact(1, 'SET_04', 'HELMET', 'EPIC'),
  generateArtifact(1, 'SET_04', 'SHIELD', 'RARE'),
  generateArtifact(1, 'SET_04', 'GAUNTLETS', 'RARE'),
  generateArtifact(1, 'SET_01', 'BOOTS', 'EPIC'),
  generateArtifact(1, 'SET_01', 'CHESTPLATE', 'RARE')
];

export const createCampaignWave = (
  stage: number,
  wave: 1 | 2 | 3,
  difficulty: CampaignDifficulty = 'NORMAL'
): BattleUnit[] => {
  const diff = DIFFICULTY_INFO[difficulty];
  const waveMult = wave === 1 ? 0.72 : wave === 2 ? 0.88 : 1.15;
  const hpMult = (1 + (stage - 1) * 0.22) * waveMult * diff.hpMult;
  const atkMult = (1 + (stage - 1) * 0.13) * waveMult * diff.atkMult;
  const spdBonus = (stage - 1) * 2;

  if (wave === 3) {
    return [
      {
        uid: `w3_boss`,
        visualSeed: 900 + stage,
        name: `Лорд Главы ${stage}`,
        role: 'Босс Этапа',
        isBoss: true,
        scaling: 'ATK',
        team: 'ENEMY',
        affinity: stage % 2 === 0 ? 'FORCE' : 'MAGIC',
        model: 'BORG',
        color: '#f43f5e',
        maxHp: Math.round(5200 * hpMult),
        currentHp: Math.round(5200 * hpMult),
        shieldHp: 0,
        atk: Math.round(185 * atkMult),
        def: 135 + stage * 10,
        spd: 100 + spdBonus,
        critRate: 24,
        critDmg: 60,
        acc: 28,
        res: 20 + stage * 3,
        armorPen: 8,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'cb_a1', name: 'Крушащий Удар', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.95 },
          { id: 'cb_a2', name: 'Гнев Лорда', effectHint: 'AOE • -60% DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } }
        ]
      },
      {
        uid: `w3_guard1`,
        visualSeed: 910 + stage,
        name: 'Гвардеец',
        role: 'Защита',
        scaling: 'DEF',
        team: 'ENEMY',
        affinity: 'SPIRIT',
        model: 'BASTION',
        color: '#38bdf8',
        maxHp: Math.round(2400 * hpMult),
        currentHp: Math.round(2400 * hpMult),
        shieldHp: 0,
        atk: Math.round(140 * atkMult),
        def: 145 + stage * 8,
        spd: 94 + spdBonus,
        critRate: 18,
        critDmg: 50,
        acc: 20,
        res: 18,
        armorPen: 5,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'ga1', name: 'Удар Щитом', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.75 }
        ]
      }
    ];
  }

  return [
    {
      uid: `w${wave}_e1`,
      visualSeed: 401 + stage + wave,
      name: wave === 1 ? 'Дозорный' : 'Центурион',
      role: 'Боец',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'FORCE',
      model: 'BORG',
      color: '#ef4444',
      maxHp: Math.round(1950 * hpMult),
      currentHp: Math.round(1950 * hpMult),
      shieldHp: 0,
      atk: Math.round(145 * atkMult),
      def: 112 + stage * 8,
      spd: 94 + spdBonus,
      critRate: 20,
      critDmg: 52,
      acc: 20,
      res: 15 + stage * 2,
      armorPen: 5,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Выпад', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.8 }
      ]
    },
    {
      uid: `w${wave}_e2`,
      visualSeed: 411 + stage + wave,
      name: wave === 1 ? 'Послушник' : 'Жрец',
      role: 'Поддержка',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'MAGIC',
      model: 'SERAPH',
      color: '#38bdf8',
      maxHp: Math.round(1800 * hpMult),
      currentHp: Math.round(1800 * hpMult),
      shieldHp: 0,
      atk: Math.round(135 * atkMult),
      def: 108 + stage * 8,
      spd: 98 + spdBonus,
      critRate: 18,
      critDmg: 50,
      acc: 22,
      res: 18 + stage * 2,
      armorPen: 0,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сгусток', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.7 },
        { id: 'ea2', name: 'Молитва', effectHint: 'Всем • Хил', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 16 }
      ]
    },
    {
      uid: `w${wave}_e3`,
      visualSeed: 421 + stage + wave,
      name: wave === 1 ? 'Следопыт' : 'Ассасин',
      role: 'Атака',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'SPIRIT',
      model: 'VEX',
      color: '#22c55e',
      maxHp: Math.round(1700 * hpMult),
      currentHp: Math.round(1700 * hpMult),
      shieldHp: 0,
      atk: Math.round(165 * atkMult),
      def: 100 + stage * 7,
      spd: 102 + spdBonus,
      critRate: 25,
      critDmg: 58,
      acc: 24,
      res: 15,
      armorPen: 6,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Укол', effectHint: '1 цель • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.75, applyEffect: { type: 'POISON', turns: 2, chance: 65, isDebuff: true } }
      ]
    }
  ];
};

// 4 Культовых Подземелья Raid: Shadow Legends (Этажи 1..25)
export const createDungeonEnemies = (
  dungeon: 'DRAGON' | 'GOLEM' | 'FIRE_KNIGHT' | 'SPIDER',
  stage: number
): BattleUnit[] => {
  const mult = 1 + (stage - 1) * 0.24;

  if (dungeon === 'DRAGON') {
    return [
      {
        uid: 'boss_dragon',
        visualSeed: 801 + stage,
        name: `Дракон Логова (${stage} эт.)`,
        role: 'Копит Огненное Дыхание!',
        isBoss: true,
        bossMechanics: 'DRAGON',
        bossBreathCharge: 0,
        scaling: 'ATK',
        team: 'ENEMY',
        affinity: 'MAGIC',
        model: 'NIX',
        color: '#f97316',
        maxHp: Math.round(22000 * mult),
        currentHp: Math.round(22000 * mult),
        shieldHp: 0,
        atk: Math.round(225 * mult),
        def: 185 + stage * 14,
        spd: 102 + stage * 2,
        critRate: 25,
        critDmg: 65,
        acc: 40,
        res: 25 + stage * 5,
        armorPen: 10,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'dr1', name: 'Удар Хвостом', effectHint: 'AOE • Яд 5%', description: '', cooldown: 0, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.55, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } },
          { id: 'dr2', name: 'Испепеление', effectHint: 'AOE • Оглушение', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.0, applyEffect: { type: 'STUN', turns: 1, chance: 55, isDebuff: true } }
        ]
      }
    ];
  }

  if (dungeon === 'FIRE_KNIGHT') {
    return [
      {
        uid: 'boss_fk',
        visualSeed: 802 + stage,
        name: `Лавовый Рыцарь (${stage} эт.)`,
        role: 'Щит на 10 ударов! Нужны мульти-хиты',
        isBoss: true,
        bossMechanics: 'FIRE_KNIGHT',
        bossShieldHits: 10,
        bossMaxShieldHits: 10,
        scaling: 'ATK',
        team: 'ENEMY',
        affinity: 'FORCE',
        model: 'BORG',
        color: '#ef4444',
        maxHp: Math.round(20500 * mult),
        currentHp: Math.round(20500 * mult),
        shieldHp: 0,
        atk: Math.round(235 * mult),
        def: 205 + stage * 15,
        spd: 100 + stage * 2,
        critRate: 25,
        critDmg: 68,
        acc: 40,
        res: 25 + stage * 5,
        armorPen: 12,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'fk1', name: 'Лавовый Меч', effectHint: 'AOE • -30% SPD', description: '', cooldown: 0, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.65, applyEffect: { type: 'SPD_DOWN', turns: 2, chance: 75, isDebuff: true } },
          { id: 'fk2', name: 'Огненный Щит', effectHint: 'Восст. щит на 10 ударов', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 10 }
        ]
      }
    ];
  }

  if (dungeon === 'GOLEM') {
    return [
      {
        uid: 'boss_golem',
        visualSeed: 803 + stage,
        name: `Ледяной Голем (${stage} эт.)`,
        role: 'Контратака при потере HP!',
        isBoss: true,
        bossMechanics: 'GOLEM',
        scaling: 'DEF',
        team: 'ENEMY',
        affinity: 'SPIRIT',
        model: 'BASTION',
        color: '#38bdf8',
        maxHp: Math.round(23000 * mult),
        currentHp: Math.round(23000 * mult),
        shieldHp: 0,
        atk: Math.round(210 * mult),
        def: 215 + stage * 15,
        spd: 98 + stage * 2,
        critRate: 22,
        critDmg: 62,
        acc: 38,
        res: 28 + stage * 5,
        armorPen: 10,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'ig1', name: 'Ледяной Молот', effectHint: 'AOE • Заморозка', description: '', cooldown: 0, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.6, applyEffect: { type: 'FREEZE', turns: 1, chance: 45, isDebuff: true } }
        ]
      },
      {
        uid: 'golem_add1',
        visualSeed: 813 + stage,
        name: 'Ледяной Миньон I',
        role: 'Режет DEF',
        scaling: 'ATK',
        team: 'ENEMY',
        affinity: 'MAGIC',
        model: 'MORT',
        color: '#60a5fa',
        maxHp: Math.round(4200 * mult),
        currentHp: Math.round(4200 * mult),
        shieldHp: 0,
        atk: Math.round(145 * mult),
        def: 120,
        spd: 96,
        critRate: 20,
        critDmg: 50,
        acc: 30,
        res: 15,
        armorPen: 5,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'ga1', name: 'Холод', effectHint: '1 цель • -60% DEF', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.65, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } }
        ]
      },
      {
        uid: 'golem_add2',
        visualSeed: 823 + stage,
        name: 'Ледяной Миньон II',
        role: 'Штраф лечения',
        scaling: 'ATK',
        team: 'ENEMY',
        affinity: 'MAGIC',
        model: 'NIX',
        color: '#60a5fa',
        maxHp: Math.round(4200 * mult),
        currentHp: Math.round(4200 * mult),
        shieldHp: 0,
        atk: Math.round(145 * mult),
        def: 120,
        spd: 97,
        critRate: 20,
        critDmg: 50,
        acc: 30,
        res: 15,
        armorPen: 5,
        poisonPower: 0,
        bossBonus: 0,
        controlAcc: 0,
        turnMeter: 0,
        effects: [],
        isDead: false,
        skills: [
          { id: 'ga2', name: 'Озноб', effectHint: '1 цель • Штраф хила', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.65, applyEffect: { type: 'HEAL_REDUCTION', turns: 2, chance: 75, isDebuff: true } }
        ]
      }
    ];
  }

  // SPIDER (Гнездо Паучихи)
  return [
    {
      uid: 'boss_spider',
      visualSeed: 804 + stage,
      name: `Королева Паучиха (${stage} эт.)`,
      role: 'Жги паучат Выжиганием HP!',
      isBoss: true,
      bossMechanics: 'SPIDER',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'SPIRIT',
      model: 'NIX',
      color: '#a855f7',
      maxHp: Math.round(28000 * mult),
      currentHp: Math.round(28000 * mult),
      shieldHp: 0,
      atk: Math.round(215 * mult),
      def: 195 + stage * 14,
      spd: 96 + stage * 2,
      critRate: 25,
      critDmg: 65,
      acc: 42,
      res: 28 + stage * 5,
      armorPen: 10,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'sp1', name: 'Паутина', effectHint: 'AOE • Яд 5%', description: '', cooldown: 0, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.6, applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true } }
      ]
    },
    ...[1, 2, 3].map((idx) => ({
      uid: `spiderling_${idx}`,
      visualSeed: 830 + idx + stage,
      name: `Паучок #${idx}`,
      role: 'Паучок',
      scaling: 'ATK' as DamageScaling,
      team: 'ENEMY' as const,
      affinity: 'SPIRIT' as Affinity,
      model: 'VEX' as CharacterModel,
      color: '#4ade80',
      maxHp: Math.round(2400 * mult),
      currentHp: Math.round(2400 * mult),
      shieldHp: 0,
      atk: Math.round(125 * mult),
      def: 95,
      spd: 105 + idx,
      critRate: 22,
      critDmg: 50,
      acc: 28,
      res: 10,
      armorPen: 5,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'spa1', name: 'Ядовитый Укус', effectHint: '1 цель • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY' as const, multiplier: 1.55, applyEffect: { type: 'POISON' as EffectType, turns: 2, chance: 65, isDebuff: true } }
      ]
    }))
  ];
};

export const createArenaRivals = (rating: number): BattleUnit[] => {
  const tier = Math.max(1, Math.floor(rating / 150) + 1);
  const mult = 1 + (tier - 1) * 0.18;
  return [
    {
      uid: 'ar_1',
      visualSeed: 1001,
      name: 'Арбитр Арены',
      role: 'Залив +30% ход',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'VOID',
      model: 'VALKYR',
      color: '#fbbf24',
      maxHp: Math.round(2450 * mult),
      currentHp: Math.round(2450 * mult),
      shieldHp: 0,
      atk: Math.round(170 * mult),
      def: 140 + tier * 9,
      spd: 108 + tier * 2,
      critRate: 26,
      critDmg: 62,
      acc: 35,
      res: 28,
      armorPen: 8,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ara1', name: 'Обещание', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.85 },
        { id: 'ara2', name: 'Зов Арбитра', effectHint: 'Всем +30% ход', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, tmChange: 25, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
      ]
    },
    {
      uid: 'ar_2',
      visualSeed: 1003,
      name: 'Дракоморф Арены',
      role: 'Разлом -60% DEF',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'MAGIC',
      model: 'NIX',
      color: '#38bdf8',
      maxHp: Math.round(2300 * mult),
      currentHp: Math.round(2300 * mult),
      shieldHp: 0,
      atk: Math.round(185 * mult),
      def: 135 + tier * 8,
      spd: 103 + tier * 2,
      critRate: 28,
      critDmg: 65,
      acc: 42,
      res: 24,
      armorPen: 12,
      poisonPower: 20,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'arb1', name: 'Укус', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9 },
        { id: 'arb2', name: 'Зловещий Взгляд', effectHint: 'AOE • -60% DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.65, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true } }
      ]
    },
    {
      uid: 'ar_3',
      visualSeed: 1004,
      name: 'Трунда Арены',
      role: 'AOE Нюкер',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'MAGIC',
      model: 'BORG',
      color: '#ef4444',
      maxHp: Math.round(2200 * mult),
      currentHp: Math.round(2200 * mult),
      shieldHp: 0,
      atk: Math.round(215 * mult),
      def: 128 + tier * 8,
      spd: 100 + tier * 2,
      critRate: 36,
      critDmg: 80,
      acc: 28,
      res: 22,
      armorPen: 18,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'arc1', name: 'Молот', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.0 },
        { id: 'arc2', name: 'Горнило Ярости', effectHint: 'AOE', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.05 }
      ]
    },
    {
      uid: 'ar_4',
      visualSeed: 1002,
      name: 'Валькирия Арены',
      role: 'Щит + Контратака',
      scaling: 'DEF',
      team: 'ENEMY',
      affinity: 'SPIRIT',
      model: 'BASTION',
      color: '#4ade80',
      maxHp: Math.round(2650 * mult),
      currentHp: Math.round(2650 * mult),
      shieldHp: 0,
      atk: Math.round(145 * mult),
      def: 185 + tier * 10,
      spd: 101 + tier * 2,
      critRate: 24,
      critDmg: 60,
      acc: 28,
      res: 32,
      armorPen: 8,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ard1', name: 'Гнев', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.85 },
        { id: 'ard2', name: 'Бастион', effectHint: 'Всем Щит + Контратака', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, applyEffect: { type: 'COUNTERATTACK', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 28 } }
      ]
    }
  ];
};

export const createDoomTowerEnemies = (floor: number): BattleUnit[] => {
  const mult = 1 + (floor - 1) * 0.22;
  const isBossFloor = floor % 5 === 0;
  return [
    {
      uid: 'dt_main',
      visualSeed: 600 + floor,
      name: isBossFloor ? `Боммал Ужаса (Эт.${floor})` : `Страж Роковой Башни ${floor}`,
      role: isBossFloor ? 'Босс Роковой Башни' : 'Этаж Башни',
      isBoss: isBossFloor,
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: floor % 2 === 0 ? 'SPIRIT' : 'VOID',
      model: isBossFloor ? 'BORG' : 'MORT',
      color: isBossFloor ? '#f43f5e' : '#c084fc',
      maxHp: Math.round((isBossFloor ? 16000 : 6800) * mult),
      currentHp: Math.round((isBossFloor ? 16000 : 6800) * mult),
      shieldHp: 0,
      atk: Math.round(205 * mult),
      def: 155 + floor * 14,
      spd: 103 + floor * 2,
      critRate: 28,
      critDmg: 68,
      acc: 34,
      res: 22 + floor * 4,
      armorPen: 10,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'dta1', name: 'Выпад Башни', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.95 },
        { id: 'dta2', name: 'Взрыв Тьмы', effectHint: 'AOE • Выжигание', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'HP_BURN', turns: 2, chance: 75, isDebuff: true } }
      ]
    }
  ];
};

export const createClanBossEnemies = (diff: ClanBossDifficulty = 'NORMAL'): BattleUnit[] => {
  const cfg = CB_DIFFICULTY_INFO[diff];
  return [
    {
      uid: 'cb_demon_lord',
      visualSeed: 777,
      name: `Демон-Лорд (${cfg.label})`,
      role: 'Клановый Босс • Оглушает лидера!',
      isBoss: true,
      bossMechanics: 'CLAN_BOSS',
      scaling: 'ATK',
      team: 'ENEMY',
      affinity: 'VOID',
      model: 'KELVIN',
      color: '#f43f5e',
      maxHp: cfg.hp,
      currentHp: cfg.hp,
      shieldHp: 0,
      atk: cfg.atk,
      def: cfg.def,
      spd: cfg.spd,
      critRate: 26,
      critDmg: 72,
      acc: 45,
      res: 30,
      armorPen: 12,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'cba1', name: 'Тёмный Взмах', effectHint: 'AOE • -50% ATK', description: '', cooldown: 0, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'ATK_DOWN', turns: 2, chance: 75, isDebuff: true } },
        { id: 'cba2', name: 'Пылающий Землетряс', effectHint: 'AOE • Яд 5%', description: '', cooldown: 2, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.95, applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true } },
        { id: 'cba3', name: 'Сокрушение Лидера', effectHint: '1 цель • Оглушение', description: '', cooldown: 3, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.6, applyEffect: { type: 'STUN', turns: 1, chance: 90, isDebuff: true } }
      ]
    }
  ];
};

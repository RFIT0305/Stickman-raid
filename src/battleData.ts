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

export type EffectType = 'DEF_DOWN' | 'ATK_UP' | 'POISON' | 'STUN' | 'SPD_UP' | 'SHIELD';
export type BattleMode = 'CAMPAIGN' | 'BOSS_SELECT' | 'TOWER' | 'CLAN_BOSS';
export type BossId = 'GOLEM_SPD' | 'VENOM_CRIT' | 'WARDEN_VAMP' | 'REAPER_ACC';
export type Rarity = 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ItemRarity = 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ShardType = 'ANCIENT' | 'VOID' | 'MYTHIC';
export type GearSlot = 'WEAPON' | 'ARMOR' | 'BOOTS' | 'GLOVES' | 'RING' | 'AMULET' | 'BANNER';
export type GearSetId = `SET_${string}`;
export type AutoPriority = 'SMART' | 'DEBUFF_FIRST' | 'BUFF_FIRST' | 'SAVE_A3';
export type LeaderAuraType = 'SPD_PCT' | 'ATK_PCT' | 'HP_PCT' | 'ACC_FLAT';
export type TowerModifierType = 'POISON_BOOST' | 'DEBUFF_BOOST' | 'HASTE_FOES';
export type CampaignDifficulty = 'NORMAL' | 'HARD' | 'NIGHTMARE';

export const MAX_HERO_LEVEL = 100;
export const MAX_GEAR_LEVEL = 16;

export const ITEM_RARITY_INFO: Record<
  ItemRarity,
  { label: string; color: string; stars: number; dropWeight: number; statMult: number; subCount: number }
> = {
  RARE: { label: 'РЕДКОЕ', color: '#38bdf8', stars: 3, dropWeight: 62, statMult: 1.0, subCount: 2 },
  EPIC: { label: 'ЭПИЧЕСКОЕ', color: '#c084fc', stars: 4, dropWeight: 25, statMult: 1.32, subCount: 3 },
  LEGENDARY: { label: 'ЛЕГЕНДАРНОЕ', color: '#fbbf24', stars: 5, dropWeight: 10, statMult: 1.72, subCount: 4 },
  MYTHIC: { label: 'МИФИЧЕСКОЕ', color: '#f43f5e', stars: 6, dropWeight: 3, statMult: 2.25, subCount: 4 }
};

export const BOSS_SHARD_DROP_CHANCES: Record<ShardType, number> = {
  ANCIENT: 10,
  VOID: 1,
  MYTHIC: 0.01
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
}

const SET_RAW: [string, string, 2 | 4, Partial<GearSetDef>][] = [
  ['Скорости', '+12 SPD', 2, { spd: 12 }],
  ['Крит. Урона', '+25% Крит. урона', 2, { critDmg: 25 }],
  ['Крит. Шанса', '+15% Крит. шанса', 2, { critRate: 15 }],
  ['Вампиризма', '15% кража жизни', 2, { lifestealPct: 15 }],
  ['Меткости', '+35 Меткости', 2, { acc: 35 }],
  ['Сопротивления', '+35 Сопротивления', 2, { res: 35 }],
  ['Пробоя Брони', '+14% Пробоя защиты', 2, { armorPen: 14 }],
  ['Ядовитого Клыка', '+25% Усиления ядов', 2, { poisonPower: 25 }],
  ['Охотника Боссов', '+18% Урона по боссам', 2, { bossBonus: 18 }],
  ['Контроля', '+20 Меткости контроля', 2, { controlAcc: 20 }],
  ['Бастиона', '-10% Получаемого урона', 2, { dmgReduction: 10 }],
  ['Целителя', '+20% Бонуса лечения', 2, { healBonus: 20 }],
  ['Ответа', '+15% Шанса контратаки', 2, { counterBonus: 15 }],
  ['Молнии', '+18 SPD • +8% Крит. урона', 4, { spd: 18, critDmg: 8 }],
  ['Палача', '+38% Крит. урона • +8% Пробоя', 4, { critDmg: 38, armorPen: 8 }],
  ['Снайпера', '+22% Крит. шанса • +12% по боссам', 4, { critRate: 22, bossBonus: 12 }],
  ['Кровавой Луны', '22% кража жизни • +10% Ядов', 4, { lifestealPct: 22, poisonPower: 10 }],
  ['Провидца', '+50 Меткости • +15 Контроля', 4, { acc: 50, controlAcc: 15 }],
  ['Стойкости', '+50 Сопротивления • -8% Урона', 4, { res: 50, dmgReduction: 8 }],
  ['Тирана', '+22% Пробоя защиты • +10% Боссов', 4, { armorPen: 22, bossBonus: 10 }],
  ['Токсина', '+40% Усиления ядов • +20 Меткости', 4, { poisonPower: 40, acc: 20 }],
  ['Гиганта', '+28% Урона по боссам • +10% Пробоя', 4, { bossBonus: 28, armorPen: 10 }],
  ['Доминатора', '+32 Меткости контроля • +20 ACC', 4, { controlAcc: 32, acc: 20 }],
  ['Эгиды', '-16% Получаемого урона • +12% Лечения', 4, { dmgReduction: 16, healBonus: 12 }],
  ['Света', '+32% Бонуса лечения • +20 Сопрот.', 4, { healBonus: 32, res: 20 }],
  ['Шипов', '+24% Контратаки • -10% Урона', 4, { counterBonus: 24, dmgReduction: 10 }],
  ['Вихря', '+14 SPD • +10% Крит. шанса', 2, { spd: 14, critRate: 10 }],
  ['Бури', '+20 SPD • +12% Пробоя', 4, { spd: 20, armorPen: 12 }],
  ['Гнева', '+30% Крит. урона', 2, { critDmg: 30 }],
  ['Ярости', '+18% Крит. шанса', 2, { critRate: 18 }],
  ['Пиявки', '18% кража жизни', 2, { lifestealPct: 18 }],
  ['Ока Сокола', '+42 Меткости', 2, { acc: 42 }],
  ['Титана', '+42 Сопротивления', 2, { res: 42 }],
  ['Буравчика', '+17% Пробоя защиты', 2, { armorPen: 17 }],
  ['Гадюки', '+30% Усиления ядов', 2, { poisonPower: 30 }],
  ['Убийцы Драконов', '+22% Урона по боссам', 2, { bossBonus: 22 }],
  ['Гипноза', '+25 Меткости контроля', 2, { controlAcc: 25 }],
  ['Панциря', '-12% Получаемого урона', 2, { dmgReduction: 12 }],
  ['Милосердия', '+25% Бонуса лечения', 2, { healBonus: 25 }],
  ['Реванша', '+18% Шанса контратаки', 2, { counterBonus: 18 }],
  ['Стремительности', '+22 SPD • +15% Крит. урона', 4, { spd: 22, critDmg: 15 }],
  ['Смертельного Удара', '+45% Крит. урона • +12% Боссов', 4, { critDmg: 45, bossBonus: 12 }],
  ['Меткого Глаза', '+25% Крит. шанса • +25 ACC', 4, { critRate: 25, acc: 25 }],
  ['Жажды Крови', '25% кража жизни • +12% Пробоя', 4, { lifestealPct: 25, armorPen: 12 }],
  ['Прицела', '+60 Меткости • +20 Контроля', 4, { acc: 60, controlAcc: 20 }],
  ['Несокрушимости', '+60 Сопротивления • -12% Урона', 4, { res: 60, dmgReduction: 12 }],
  ['Разрушителя', '+26% Пробоя • +15% Крит. урона', 4, { armorPen: 26, critDmg: 15 }],
  ['Чумного Доктора', '+48% Усиления ядов • +25 ACC', 4, { poisonPower: 48, acc: 25 }],
  ['Истребителя', '+34% Урона по боссам • +14% Пробоя', 4, { bossBonus: 34, armorPen: 14 }],
  ['Абсолютного Контроля', '+40 Контроля • +14 SPD', 4, { controlAcc: 40, spd: 14 }]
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
  WEAPON: 'Оружие',
  ARMOR: 'Броня',
  BOOTS: 'Сапоги',
  GLOVES: 'Перчатки',
  RING: 'Кольцо (HP/Щиты)',
  AMULET: 'Амулет (Крит/Боссы)',
  BANNER: 'Знамя (Метк/Сопр)'
};

export const ALL_GEAR_SLOTS: GearSlot[] = [
  'WEAPON',
  'ARMOR',
  'BOOTS',
  'GLOVES',
  'RING',
  'AMULET',
  'BANNER'
];

export const DIFFICULTY_INFO: Record<
  CampaignDifficulty,
  { label: string; hpMult: number; atkMult: number; rewardMult: number }
> = {
  NORMAL: { label: 'Норма', hpMult: 1.0, atkMult: 1.0, rewardMult: 1.0 },
  HARD: { label: 'Сложно', hpMult: 1.45, atkMult: 1.3, rewardMult: 1.45 },
  NIGHTMARE: { label: 'Ад', hpMult: 2.1, atkMult: 1.65, rewardMult: 2.0 }
};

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
  targetType: 'SINGLE_ENEMY' | 'ALL_ENEMIES' | 'ALL_ALLIES';
  multiplier: number;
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
}

export interface Skill extends SkillTemplate {
  currentCooldown: number;
}

export interface HeroTemplate {
  baseId: string;
  visualSeed: number;
  name: string;
  role: string;
  passiveName: string;
  passiveHint: string;
  counterChance: number;
  auraLabel: string;
  auraType: LeaderAuraType;
  auraValue: number;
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
  rank: number;
  skillBooks: number;
  autoPriority?: AutoPriority;
}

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
}

export interface BattleUnit {
  uid: string;
  visualSeed?: number;
  isMythic?: boolean;
  heroInstanceId?: string;
  autoPriority?: AutoPriority;
  name: string;
  role: string;
  passiveName?: string;
  passiveHint?: string;
  counterChance?: number;
  lifestealPct?: number;
  dmgReduction?: number;
  healBonus?: number;
  armorPen: number;
  poisonPower: number;
  bossBonus: number;
  controlAcc: number;
  isBoss?: boolean;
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

export interface BossProfile {
  id: BossId;
  name: string;
  title: string;
  lootLabel: string;
  dropSet: GearSetId;
  affinity: Affinity;
  model: CharacterModel;
  color: string;
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  baseSpd: number;
}

export const BOSS_PROFILES: BossProfile[] = [
  {
    id: 'GOLEM_SPD',
    name: 'Каменный Колосс',
    title: 'Охота на сет Скорости',
    lootLabel: 'Сет Скорости + Шанс осколков',
    dropSet: 'SET_01',
    affinity: 'MAGIC',
    model: 'BASTION',
    color: '#38bdf8',
    baseHp: 17500,
    baseAtk: 225,
    baseDef: 210,
    baseSpd: 102
  },
  {
    id: 'VENOM_CRIT',
    name: 'Токсичная Гидра',
    title: 'Охота на сет Крит. Урона',
    lootLabel: 'Сет Крит. Урона + Шанс осколков',
    dropSet: 'SET_02',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#84cc16',
    baseHp: 18500,
    baseAtk: 245,
    baseDef: 190,
    baseSpd: 105
  },
  {
    id: 'WARDEN_VAMP',
    name: 'Кровавый Страж',
    title: 'Охота на сет Вампиризма',
    lootLabel: 'Сет Вампиризма + Шанс осколков',
    dropSet: 'SET_04',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#ef4444',
    baseHp: 21000,
    baseAtk: 260,
    baseDef: 230,
    baseSpd: 101
  },
  {
    id: 'REAPER_ACC',
    name: 'Жнец Бездны',
    title: 'Охота на сет Меткости',
    lootLabel: 'Сет Меткости + Шанс осколков',
    dropSet: 'SET_05',
    affinity: 'VOID',
    model: 'MORT',
    color: '#c084fc',
    baseHp: 24000,
    baseAtk: 280,
    baseDef: 245,
    baseSpd: 108
  }
];

export const RARITY_LABELS: Record<Rarity, { label: string; color: string; stars: number }> = {
  RARE: { label: 'РЕДКИЙ', color: '#38bdf8', stars: 3 },
  EPIC: { label: 'ЭПИК', color: '#c084fc', stars: 4 },
  LEGENDARY: { label: 'ЛЕГЕНДА', color: '#fbbf24', stars: 5 },
  MYTHIC: { label: 'МИФИК', color: '#f43f5e', stars: 6 }
};

export const SHARD_INFO: Record<ShardType, { label: string; color: string; desc: string }> = {
  ANCIENT: {
    label: 'Редкий (Древний)',
    color: '#38bdf8',
    desc: 'Редкий 60% • Эпик 38% • Легенда 2%'
  },
  VOID: {
    label: 'Эпический (Тёмный)',
    color: '#c084fc',
    desc: 'Редкий 30% • Эпик 66% • Легенда 4%'
  },
  MYTHIC: {
    label: 'Легендарный',
    color: '#fbbf24',
    desc: 'Эпик 90% • Легенда 10% (Миф. осколок: Эпик 50% • Лег 47% • Миф 3%)'
  }
};

export const AUTO_PRIORITY_LABELS: Record<AutoPriority, string> = {
  SMART: 'Умный',
  DEBUFF_FIRST: 'Дебафф первым',
  BUFF_FIRST: 'Бафф / залив',
  SAVE_A3: 'Беречь A3'
};

export function getTowerModifier(floor: number): {
  type: TowerModifierType;
  label: string;
} {
  if (floor % 3 === 1) {
    return { type: 'POISON_BOOST', label: 'Мод: Яды +40%' };
  }
  if (floor % 3 === 2) {
    return { type: 'DEBUFF_BOOST', label: 'Мод: +25% по целям со штрафами' };
  }
  return { type: 'HASTE_FOES', label: 'Мод: Темп врагов +15%' };
}

export function rollBossShardsDrop(): ShardType[] {
  const drops: ShardType[] = [];
  (Object.keys(BOSS_SHARD_DROP_CHANCES) as ShardType[]).forEach((sh) => {
    if (Math.random() * 100 < BOSS_SHARD_DROP_CHANCES[sh]) {
      drops.push(sh);
    }
  });
  return drops;
}

const sk = (
  a1Desc: string,
  a1Hint: string,
  a1Mult: number,
  a2Name: string,
  a2Desc: string,
  a2Hint: string,
  a2Mult: number,
  a2Target: SkillTemplate['targetType'],
  a2Eff: SkillTemplate['applyEffect'] | undefined,
  a3Name: string,
  a3Desc: string,
  a3Hint: string,
  a3Mult: number,
  a3Target: SkillTemplate['targetType'],
  a3Eff: SkillTemplate['applyEffect'] | undefined,
  extra?: Partial<SkillTemplate>
): SkillTemplate[] => [
  {
    id: 'a1',
    name: 'Базовый Выпад',
    effectHint: a1Hint,
    description: a1Desc,
    cooldown: 0,
    targetType: 'SINGLE_ENEMY',
    multiplier: a1Mult,
    healPercent: extra?.healPercent,
    tmChange: extra?.tmChange,
    hits: extra?.hits,
    applyEffect: extra?.applyEffect
  },
  {
    id: 'a2',
    name: a2Name,
    effectHint: a2Hint,
    description: a2Desc,
    cooldown: 3,
    targetType: a2Target,
    multiplier: a2Mult,
    applyEffect: a2Eff,
    healPercent: a2Target === 'ALL_ALLIES' && a2Mult === 0 ? 18 : undefined,
    detonatePoisons: extra?.detonatePoisons,
    cleanseDebuffs: extra?.cleanseDebuffs
  },
  {
    id: 'a3',
    name: a3Name,
    effectHint: a3Hint,
    description: a3Desc,
    cooldown: 4,
    targetType: a3Target,
    multiplier: a3Mult,
    hits: extra?.hits,
    tmChange: a3Target === 'ALL_ALLIES' && a3Mult === 0 ? 22 : undefined,
    applyEffect: a3Eff
  }
];

interface ArchetypeDef {
  role: string;
  pName: string;
  pHint: string;
  counterChance: number;
  aff: Affinity;
  model: CharacterModel;
  auraType: LeaderAuraType;
  auraValue: number;
  auraLabel: string;
  hp: number;
  atk: number;
  def: number;
  spd: number;
  cr: number;
  cd: number;
  acc: number;
  res: number;
  pen: number;
  pois: number;
  boss: number;
  ctrl: number;
  a1: [string, string, number];
  a2: [string, string, string, number, SkillTemplate['targetType'], SkillTemplate['applyEffect'] | undefined];
  a3: [string, string, string, number, SkillTemplate['targetType'], SkillTemplate['applyEffect'] | undefined];
  ex?: Partial<SkillTemplate>;
}

const ARCHETYPES: ArchetypeDef[] = [
  {
    role: 'Разлом брони',
    pName: 'Тяжёлый шаг',
    pHint: '+15% шанс дебаффов',
    counterChance: 15,
    aff: 'FORCE',
    model: 'BORG',
    auraType: 'ATK_PCT',
    auraValue: 12,
    auraLabel: 'Аура: +12% ATK команде',
    hp: 1950,
    atk: 145,
    def: 130,
    spd: 98,
    cr: 22,
    cd: 58,
    acc: 25,
    res: 18,
    pen: 10,
    pois: 0,
    boss: 10,
    ctrl: 10,
    a1: ['Удар молотом и срез хода', '1 цель • -15% ход', 1.95],
    a2: ['Раскол Плит', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.0, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 78, isDebuff: true }],
    a3: ['Оглушающий Гром', 'Урон и стан', '1 цель • Стан', 3.0, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 72, isDebuff: true }],
    ex: { tmChange: -15 }
  },
  {
    role: 'Лекарь',
    pName: 'Светлый покров',
    pHint: '+15% хил • Очищение',
    counterChance: 10,
    aff: 'MAGIC',
    model: 'SERAPH',
    auraType: 'HP_PCT',
    auraValue: 14,
    auraLabel: 'Аура: +14% HP команде',
    hp: 2100,
    atk: 125,
    def: 125,
    spd: 102,
    cr: 18,
    cd: 54,
    acc: 20,
    res: 28,
    pen: 4,
    pois: 0,
    boss: 8,
    ctrl: 8,
    a1: ['Удар и хил раненого', '1 цель • Хил 12%', 1.8],
    a2: ['Волна Очищения', 'Снимает дебаффы + Хил', 'Всем • Чистка+Хил', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }],
    a3: ['Ритм Потока', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }],
    ex: { healPercent: 12, cleanseDebuffs: true }
  },
  {
    role: 'Ядовик',
    pName: 'Токсин в крови',
    pHint: '+20% урон ядов',
    counterChance: 12,
    aff: 'SPIRIT',
    model: 'NIX',
    auraType: 'ACC_FLAT',
    auraValue: 25,
    auraLabel: 'Аура: +25 ACC команде',
    hp: 1750,
    atk: 158,
    def: 105,
    spd: 100,
    cr: 24,
    cd: 60,
    acc: 35,
    res: 18,
    pen: 6,
    pois: 16,
    boss: 12,
    ctrl: 12,
    a1: ['Порез с Ядом', '1 цель • Яд', 1.85],
    a2: ['Тёмный Шлейф', 'AOE и Яд всем', 'AOE • Яд', 1.75, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 76, isDebuff: true }],
    a3: ['Взрыв Реагента', 'Взрывает яды цели', '1 цель • Взрыв', 2.8, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 82, isDebuff: true }],
    ex: { detonatePoisons: true }
  },
  {
    role: 'Щитовик',
    pName: 'Каменный оплот',
    pHint: 'Щит при ходе • Контратака',
    counterChance: 25,
    aff: 'FORCE',
    model: 'BASTION',
    auraType: 'HP_PCT',
    auraValue: 16,
    auraLabel: 'Аура: +16% HP команде',
    hp: 2250,
    atk: 125,
    def: 145,
    spd: 95,
    cr: 16,
    cd: 52,
    acc: 20,
    res: 28,
    pen: 6,
    pois: 0,
    boss: 12,
    ctrl: 8,
    a1: ['Удар щитом и срез хода', '1 цель • -15% ход', 1.8],
    a2: ['Купол Крепости', 'Щит 24% HP всем', 'Всем • Щит 24%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 }],
    a3: ['Стена Боя', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }],
    ex: { tmChange: -15 }
  },
  {
    role: 'Заливщик',
    pName: 'Крыло ветра',
    pHint: '+10% ход союзнику',
    counterChance: 12,
    aff: 'MAGIC',
    model: 'VALKYR',
    auraType: 'SPD_PCT',
    auraValue: 10,
    auraLabel: 'Аура: +10% SPD команде',
    hp: 1850,
    atk: 140,
    def: 118,
    spd: 106,
    cr: 22,
    cd: 56,
    acc: 24,
    res: 22,
    pen: 6,
    pois: 0,
    boss: 10,
    ctrl: 10,
    a1: ['Выпад копьём и хил', '1 цель • Хил 12%', 1.9],
    a2: ['Попутный Вихрь', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }],
    a3: ['Горн Штурма', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }],
    ex: { healPercent: 12 }
  },
  {
    role: 'Нюкер / ДД',
    pName: 'Тёмный резонанс',
    pHint: '+20% по -DEF',
    counterChance: 15,
    aff: 'VOID',
    model: 'KELVIN',
    auraType: 'ATK_PCT',
    auraValue: 15,
    auraLabel: 'Аура: +15% ATK команде',
    hp: 1700,
    atk: 175,
    def: 108,
    spd: 101,
    cr: 30,
    cd: 68,
    acc: 22,
    res: 18,
    pen: 12,
    pois: 0,
    boss: 14,
    ctrl: 6,
    a1: ['Кромсающий удар', '1 цель • ДД', 2.15],
    a2: ['Казнь Бездны', 'Взрывной удар', '1 цель • Взрыв', 3.4, 'SINGLE_ENEMY', undefined],
    a3: ['Буря Клинков', 'Масс-урон всем', 'AOE • Масс-урон', 2.1, 'ALL_ENEMIES', undefined]
  },
  {
    role: 'Контроллер',
    pName: 'Жнец темпа',
    pHint: '+10% ход при крите',
    counterChance: 15,
    aff: 'VOID',
    model: 'MORT',
    auraType: 'ACC_FLAT',
    auraValue: 30,
    auraLabel: 'Аура: +30 ACC команде',
    hp: 1800,
    atk: 160,
    def: 115,
    spd: 103,
    cr: 26,
    cd: 62,
    acc: 35,
    res: 20,
    pen: 9,
    pois: 0,
    boss: 12,
    ctrl: 16,
    a1: ['Взмах косы и срез', '1 цель • -15% ход', 1.95],
    a2: ['Проклятие Брони', 'AOE и -60% DEF', 'AOE • -60% DEF', 1.9, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 78, isDebuff: true }],
    a3: ['Волна Ужаса', 'AOE и стан', 'AOE • Стан', 2.05, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 68, isDebuff: true }],
    ex: { tmChange: -15 }
  },
  {
    role: 'Боец',
    pName: 'Натиск',
    pHint: '+12% по боссам • Контратака',
    counterChance: 20,
    aff: 'SPIRIT',
    model: 'VEX',
    auraType: 'SPD_PCT',
    auraValue: 8,
    auraLabel: 'Аура: +8% SPD команде',
    hp: 1780,
    atk: 162,
    def: 112,
    spd: 102,
    cr: 26,
    cd: 62,
    acc: 26,
    res: 18,
    pen: 10,
    pois: 6,
    boss: 13,
    ctrl: 10,
    a1: ['Быстрый выпад', '1 цель', 2.0],
    a2: ['Прорыв Строя', 'Удар и -DEF', '1 цель • -DEF', 2.6, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 76, isDebuff: true }],
    a3: ['Шквал Ударов', 'AOE урон', 'AOE • Урон', 1.95, 'ALL_ENEMIES', undefined]
  }
];

const FIRST_NAMES = [
  'Аэрон', 'Борг', 'Валькир', 'Грей', 'Дарион', 'Зел', 'Игнис', 'Кай', 'Люмен', 'Морт',
  'Никс', 'Орион', 'Рен', 'Серафим', 'Торн', 'Ульф', 'Фен', 'Хард', 'Цир', 'Эйр',
  'Брам', 'Вейл', 'Драк', 'Кал', 'Лир', 'Мира', 'Рок', 'Сол', 'Тарн', 'Фрея',
  'Кайрос', 'Магнус', 'Вайпер', 'Танатос', 'Моргарот', 'Гелиос', 'Нокс', 'Лиара', 'Висп', 'Кор',
  'Аврора', 'Краг', 'Зорг', 'Брон', 'Астра', 'Эл', 'Век', 'Луна', 'Брут', 'Спор'
];

const TITLES = [
  'Железный', 'Светлый', 'Тёмный', 'Буревестник', 'Страж', 'Вестник', 'Клинок', 'Хранитель',
  'Жнец', 'Повелитель', 'Охотник', 'Странник', 'Воитель', 'Мастер', 'Владыка'
];

const AFFINITIES: Affinity[] = ['FORCE', 'MAGIC', 'SPIRIT', 'VOID'];

function buildThreeHundredCatalog(): HeroTemplate[] {
  const list: HeroTemplate[] = [];
  const plan: { rarity: Rarity; count: number; baseScale: number }[] = [
    { rarity: 'RARE', count: 60, baseScale: 1.0 },
    { rarity: 'EPIC', count: 60, baseScale: 1.48 },
    { rarity: 'LEGENDARY', count: 165, baseScale: 2.05 },
    { rarity: 'MYTHIC', count: 15, baseScale: 2.85 }
  ];

  let globalIdx = 0;

  for (const block of plan) {
    const rInfo = RARITY_LABELS[block.rarity];
    for (let i = 0; i < block.count; i++) {
      const uniqueSeed = globalIdx;
      const arch = ARCHETYPES[(uniqueSeed + i) % ARCHETYPES.length];
      const fName = FIRST_NAMES[(uniqueSeed * 7 + i * 3) % FIRST_NAMES.length];
      const title = TITLES[(uniqueSeed * 5 + i) % TITLES.length];
      const name = `${fName} ${title} ${uniqueSeed + 1}`;
      const baseId = `${block.rarity.toLowerCase()}_${i + 1}`;
      const scale = block.baseScale * (1 + (i % 7) * 0.025);
      const uniqueAffinity = AFFINITIES[uniqueSeed % AFFINITIES.length];

      list.push({
        baseId,
        visualSeed: uniqueSeed,
        name,
        role: arch.role,
        passiveName: arch.pName,
        passiveHint: arch.pHint,
        counterChance: arch.counterChance,
        auraLabel: arch.auraLabel,
        auraType: arch.auraType,
        auraValue: arch.auraValue,
        rarity: block.rarity,
        affinity: uniqueAffinity,
        model: arch.model,
        color: rInfo.color,
        baseHp: Math.round(arch.hp * scale),
        baseAtk: Math.round(arch.atk * scale),
        baseDef: Math.round(arch.def * scale),
        baseSpd: Math.round(
          arch.spd +
            (block.rarity === 'MYTHIC' ? 12 : block.rarity === 'LEGENDARY' ? 7 : block.rarity === 'EPIC' ? 3 : 0) +
            (i % 4)
        ),
        critRate: Math.min(
          85,
          Math.round(
            arch.cr +
              (block.rarity === 'MYTHIC' ? 16 : block.rarity === 'LEGENDARY' ? 10 : block.rarity === 'EPIC' ? 5 : 0)
          )
        ),
        critDmg: Math.round(
          arch.cd +
            (block.rarity === 'MYTHIC' ? 40 : block.rarity === 'LEGENDARY' ? 22 : block.rarity === 'EPIC' ? 10 : 0)
        ),
        acc: Math.round(arch.acc * (1 + (scale - 1) * 0.45)),
        res: Math.round(arch.res * (1 + (scale - 1) * 0.45)),
        armorPen: Math.round(arch.pen * scale),
        poisonPower: Math.round(
          arch.pois * (block.rarity === 'MYTHIC' ? 1.5 : block.rarity === 'LEGENDARY' ? 1.2 : 1)
        ),
        bossBonus: Math.round(arch.boss * scale),
        controlAcc: Math.round(arch.ctrl * scale),
        skills: sk(
          arch.a1[0],
          arch.a1[1],
          Number((arch.a1[2] * (1 + (scale - 1) * 0.25)).toFixed(2)),
          arch.a2[0],
          arch.a2[1],
          arch.a2[2],
          Number((arch.a2[3] * (1 + (scale - 1) * 0.25)).toFixed(2)),
          arch.a2[4],
          arch.a2[5],
          arch.a3[0],
          arch.a3[1],
          arch.a3[2],
          Number((arch.a3[3] * (1 + (scale - 1) * 0.25)).toFixed(2)),
          arch.a3[4],
          arch.a3[5],
          arch.ex
        )
      });
      globalIdx += 1;
    }
  }

  return list;
}

export const HERO_CATALOG: HeroTemplate[] = buildThreeHundredCatalog();

export function rollSummonByShard(shardType: ShardType): {
  template: HeroTemplate;
  wasRareRare: boolean;
} {
  let targetRarity: Rarity = 'RARE';
  const r = Math.random() * 100;

  if (shardType === 'ANCIENT') {
    if (r < 60) targetRarity = 'RARE';
    else if (r < 98) targetRarity = 'EPIC';
    else targetRarity = 'LEGENDARY';
  } else if (shardType === 'VOID') {
    if (r < 30) targetRarity = 'RARE';
    else if (r < 96) targetRarity = 'EPIC';
    else targetRarity = 'LEGENDARY';
  } else {
    if (r < 50) targetRarity = 'EPIC';
    else if (r < 97) targetRarity = 'LEGENDARY';
    else targetRarity = 'MYTHIC';
  }

  const pool = HERO_CATALOG.filter((h) => h.rarity === targetRarity);
  const candidates = pool.length > 0 ? pool : HERO_CATALOG;
  const template = candidates[Math.floor(Math.random() * candidates.length)];

  return { template, wasRareRare: targetRarity === 'MYTHIC' || targetRarity === 'LEGENDARY' };
}

export function pickAutoSkill(unit: BattleUnit): Skill {
  const avail = unit.skills.filter((s) => s.currentCooldown === 0);
  if (avail.length === 0) return unit.skills[0];

  const prio = unit.autoPriority || 'SMART';

  if (prio === 'DEBUFF_FIRST') {
    const debuffSkill = avail.find((s) => s.applyEffect?.isDebuff);
    if (debuffSkill) return debuffSkill;
  }

  if (prio === 'BUFF_FIRST') {
    const buffSkill = avail.find(
      (s) => s.targetType === 'ALL_ALLIES' || (s.tmChange && s.tmChange > 0)
    );
    if (buffSkill) return buffSkill;
  }

  if (prio === 'SAVE_A3') {
    const nonA3 = avail.filter((s) => s.id !== 'a3');
    if (nonA3.length > 0) {
      return [...nonA3].sort((a, b) => b.cooldown - a.cooldown)[0];
    }
  }

  return [...avail].sort((a, b) => b.cooldown - a.cooldown)[0];
}

export function rollItemRarity(): ItemRarity {
  const r = Math.random() * 100;
  if (r < 62) return 'RARE';
  if (r < 87) return 'EPIC';
  if (r < 97) return 'LEGENDARY';
  return 'MYTHIC';
}

export function rollRandomSubStats(count: number, mult: number): SubStatEntry[] {
  const pool: { key: SubStatEntry['key']; label: string; min: number; max: number }[] = [
    { key: 'hp', label: 'HP', min: 85, max: 210 },
    { key: 'atk', label: 'ATK', min: 14, max: 36 },
    { key: 'def', label: 'DEF', min: 12, max: 32 },
    { key: 'spd', label: 'SPD', min: 2, max: 7 },
    { key: 'critRate', label: 'Крит%', min: 2, max: 6 },
    { key: 'critDmg', label: 'КритУр%', min: 5, max: 14 },
    { key: 'acc', label: 'Метк', min: 5, max: 15 },
    { key: 'res', label: 'Сопр', min: 5, max: 15 },
    { key: 'armorPen', label: 'Пробой%', min: 2, max: 6 }
  ];

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map((item) => {
    const raw = item.min + Math.random() * (item.max - item.min);
    return {
      key: item.key,
      label: item.label,
      value: Math.max(1, Math.round(raw * mult))
    };
  });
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
  const mult = (1 + (stagePower - 1) * 0.22) * rInfo.statMult;

  const isRing = slot === 'RING';
  const isAmulet = slot === 'AMULET';
  const isBanner = slot === 'BANNER';

  return {
    id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `${GEAR_SLOT_LABELS[slot].split(' ')[0]} • ${setObj.name}`,
    slot,
    set: setObj.id,
    rarity,
    level: 1,
    flatAtk:
      slot === 'WEAPON' || isRing
        ? Math.round((28 + Math.random() * 14) * mult)
        : Math.round(6 * mult),
    flatHp:
      slot === 'ARMOR' || isRing
        ? Math.round((260 + Math.random() * 120) * mult)
        : Math.round(65 * mult),
    flatDef:
      slot === 'ARMOR' || isRing || isBanner
        ? Math.round((20 + Math.random() * 10) * mult)
        : Math.round(7 * mult),
    bonusSpd:
      slot === 'BOOTS'
        ? Math.round((6 + Math.random() * 4) * mult)
        : Math.round((1 + Math.random() * 2) * mult),
    bonusCritDmg:
      slot === 'GLOVES' || isAmulet
        ? Math.round((14 + Math.random() * 9) * mult)
        : Math.round(4 * mult),
    bonusAcc: isBanner
      ? Math.round((16 + Math.random() * 9) * mult)
      : isRing || isAmulet
      ? Math.round(6 * mult)
      : Math.round(4 * mult),
    subStats: rollRandomSubStats(rInfo.subCount, mult)
  };
}

export function getArtifactScaledBonus(art: Artifact) {
  const lvlMult = 1 + (art.level - 1) * 0.12;
  let subHp = 0;
  let subAtk = 0;
  let subDef = 0;
  let subSpd = 0;
  let subCritRate = 0;
  let subCritDmg = 0;
  let subAcc = 0;
  let subRes = 0;
  let subPen = 0;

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

export function getHeroFullStats(hero: OwnedHero, artifacts: Artifact[]) {
  const tpl = HERO_CATALOG.find((h) => h.baseId === hero.baseId) || HERO_CATALOG[0];
  const clampedLvl = Math.max(1, Math.min(MAX_HERO_LEVEL, hero.level));
  const books = hero.skillBooks || 0;
  const lvlMult = 1 + (clampedLvl - 1) * 0.048 + (hero.rank - 3) * 0.14 + books * 0.03;

  const equipped = artifacts.filter((a) => a.equippedBy === hero.instanceId);
  let artHp = 0;
  let artAtk = 0;
  let artDef = 0;
  let artSpd = 0;
  let artCritRate = 0;
  let artCritDmg = 0;
  let artAcc = 0;
  let artRes = 0;
  let artPen = 0;
  let jewelryRingBonus = 0;
  let jewelryAmuletBonus = 0;
  let jewelryBannerBonus = 0;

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

    if (art.slot === 'RING') jewelryRingBonus += 12 + art.level * 2;
    if (art.slot === 'AMULET') jewelryAmuletBonus += 10 + art.level * 2;
    if (art.slot === 'BANNER') jewelryBannerBonus += 12 + art.level * 2;
  }

  let setSpd = 0;
  let setCritRate = 0;
  let setCritDmg = 0;
  let setAcc = 0;
  let setRes = 0;
  let setPen = 0;
  let setPoison = 0;
  let setBoss = 0;
  let setCtrl = 0;
  let setLifesteal = 0;
  let setDmgRed = 0;
  let setHealBonus = 0;
  let setCounterBonus = 0;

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
  }

  const missingSlotsCount = Math.max(0, 7 - equipped.length);
  const incompleteSetsCount = Object.entries(setCounts).filter(([setId, cnt]) => {
    const defObj = GEAR_SET_MAP[setId];
    return defObj && cnt % defObj.piecesNeeded !== 0;
  }).length;

  return {
    tpl,
    equipped,
    missingSlotsCount,
    incompleteSetsCount,
    lifestealPct: setLifesteal,
    dmgReduction: Math.min(60, setDmgRed),
    healBonus: setHealBonus + jewelryRingBonus,
    counterBonus: setCounterBonus,
    maxHp: Math.round((tpl.baseHp * lvlMult + artHp) * (1 + jewelryRingBonus * 0.005)),
    atk: Math.round(tpl.baseAtk * lvlMult) + artAtk,
    def: Math.round(tpl.baseDef * lvlMult) + artDef,
    spd: tpl.baseSpd + Math.floor((clampedLvl - 1) * 0.6) + artSpd + setSpd,
    critRate: Math.min(100, tpl.critRate + Math.floor((clampedLvl - 1) / 4) * 2 + artCritRate + setCritRate),
    critDmg: tpl.critDmg + artCritDmg + setCritDmg + jewelryAmuletBonus,
    acc: tpl.acc + Math.round((clampedLvl - 1) * 1.4) + artAcc + setAcc + jewelryBannerBonus,
    res: tpl.res + Math.round((clampedLvl - 1) * 1.2) + artRes + setRes + jewelryBannerBonus,
    armorPen: tpl.armorPen + (hero.rank - 3) * 2 + Math.floor((clampedLvl - 1) / 10) + artPen + setPen,
    poisonPower: tpl.poisonPower + Math.floor((clampedLvl - 1) * 0.6) + setPoison,
    bossBonus: tpl.bossBonus + (hero.rank - 3) * 3 + Math.floor((clampedLvl - 1) / 5) + setBoss + jewelryAmuletBonus,
    controlAcc: tpl.controlAcc + Math.floor((clampedLvl - 1) * 0.9) + setCtrl
  };
}

export function buildBattleUnitFromOwned(
  hero: OwnedHero,
  artifacts: Artifact[],
  slotIndex: number,
  leaderAura?: { auraType: LeaderAuraType; auraValue: number }
): BattleUnit {
  const s = getHeroFullStats(hero, artifacts);
  let hp = s.maxHp;
  let atk = s.atk;
  let spd = s.spd;
  let acc = s.acc;

  if (leaderAura) {
    if (leaderAura.auraType === 'HP_PCT') hp = Math.round(hp * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'ATK_PCT') atk = Math.round(atk * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'SPD_PCT') spd = Math.round(spd * (1 + leaderAura.auraValue / 100));
    if (leaderAura.auraType === 'ACC_FLAT') acc += leaderAura.auraValue;
  }

  const isMythic = s.tpl.rarity === 'MYTHIC';
  const bookMult = 1 + (hero.skillBooks || 0) * 0.04;

  return {
    uid: `p_${hero.instanceId}_${slotIndex}`,
    visualSeed: s.tpl.visualSeed,
    isMythic,
    heroInstanceId: hero.instanceId,
    autoPriority: hero.autoPriority || 'SMART',
    name: s.tpl.name,
    role: `${s.tpl.role} • Ур.${hero.level}`,
    passiveName: s.tpl.passiveName,
    passiveHint: isMythic ? `${s.tpl.passiveHint} • +25% по <40% HP` : s.tpl.passiveHint,
    counterChance: Math.min(85, s.tpl.counterChance + s.counterBonus),
    lifestealPct: s.lifestealPct,
    dmgReduction: s.dmgReduction,
    healBonus: s.healBonus,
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
    shieldHp: isMythic ? Math.round(hp * 0.15) : 0,
    atk,
    def: s.def,
    spd,
    critRate: s.critRate,
    critDmg: s.critDmg,
    acc,
    res: s.res,
    turnMeter: isMythic ? 15 : 0,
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
  return u.spd * (u.effects.some((e) => e.type === 'SPD_UP') ? 1.3 : 1);
}

export function calculateDamage(
  att: BattleUnit,
  def: BattleUnit,
  mult: number,
  towerMod?: TowerModifierType
) {
  const rel = getAffinityRelation(att.affinity, def.affinity);
  const isWeak = rel === -1 && Math.random() < 0.35;

  const atkMult = att.effects.some((e) => e.type === 'ATK_UP') ? 1.5 : 1;
  const defMult = def.effects.some((e) => e.type === 'DEF_DOWN') ? 0.4 : 1;

  const effAtk = att.atk * atkMult;
  const penFactor = Math.max(0, 1 - att.armorPen / 100);
  const effDef = def.def * defMult * penFactor;

  const mitigation = 220 / (220 + effDef * 0.9);
  let dmg = effAtk * mult * mitigation * (0.93 + Math.random() * 0.14);

  let isCrit = false;
  if (isWeak) {
    dmg *= 0.72;
  } else {
    const critChance = Math.min(100, att.critRate + (rel === 1 ? 15 : 0));
    if (Math.random() * 100 < critChance) {
      isCrit = true;
      dmg *= 1 + att.critDmg / 100;
    }
  }

  if (att.isMythic && def.currentHp / def.maxHp < 0.4) {
    dmg *= 1.25;
  }

  if (def.isBoss && att.bossBonus > 0) {
    dmg *= 1 + att.bossBonus / 100;
  }

  if (def.isBoss && def.vulnerableTurns && def.vulnerableTurns > 0) {
    dmg *= 1.35;
  }

  if (
    towerMod === 'DEBUFF_BOOST' &&
    def.effects.some((e) => e.isDebuff)
  ) {
    dmg *= 1.25;
  }

  if (def.dmgReduction && def.dmgReduction > 0) {
    dmg *= 1 - def.dmgReduction / 100;
  }

  if (att.heroInstanceId?.includes('kelvin') && def.effects.some((e) => e.type === 'DEF_DOWN')) {
    dmg *= 1.2;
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
  const chance = Math.max(5, Math.min(97, 82 + (acc + controlAcc - res) * 0.5));
  return Math.random() * 100 < chance;
}

export const createStarterRoster = (): OwnedHero[] => [
  { instanceId: 'h_r_1', baseId: 'rare_1', level: 1, rank: 3, skillBooks: 0, autoPriority: 'SMART' },
  { instanceId: 'h_r_2', baseId: 'rare_2', level: 1, rank: 3, skillBooks: 0, autoPriority: 'BUFF_FIRST' },
  { instanceId: 'h_r_3', baseId: 'rare_3', level: 1, rank: 3, skillBooks: 0, autoPriority: 'DEBUFF_FIRST' },
  { instanceId: 'h_e_1', baseId: 'epic_1', level: 1, rank: 4, skillBooks: 0, autoPriority: 'DEBUFF_FIRST' }
];

export const createStarterArtifacts = (): Artifact[] => [
  generateArtifact(1, 'SET_01', 'WEAPON', 'RARE'),
  generateArtifact(1, 'SET_01', 'BOOTS', 'RARE'),
  generateArtifact(1, 'SET_02', 'RING', 'EPIC')
];

export const createCampaignWave = (
  stage: number,
  wave: 1 | 2,
  difficulty: CampaignDifficulty = 'NORMAL'
): BattleUnit[] => {
  const diff = DIFFICULTY_INFO[difficulty];
  const waveMult = wave === 1 ? 0.78 : 1;
  const hpMult = (1 + (stage - 1) * 0.22) * waveMult * diff.hpMult;
  const atkMult = (1 + (stage - 1) * 0.12) * waveMult * diff.atkMult;
  const spdBonus = (stage - 1) * 2;

  return [
    {
      uid: `w${wave}_e1`,
      visualSeed: 401 + stage,
      name: wave === 1 ? 'Страж Пути' : 'Громила',
      role: 'Боец',
      team: 'ENEMY',
      affinity: 'FORCE',
      model: 'BORG',
      color: '#ef4444',
      maxHp: Math.round(2100 * hpMult),
      currentHp: Math.round(2100 * hpMult),
      shieldHp: 0,
      atk: Math.round(160 * atkMult),
      def: 120 + (stage - 1) * 12,
      spd: 94 + spdBonus,
      critRate: 20,
      critDmg: 55,
      acc: 20,
      res: 15 + (stage - 1) * 3,
      armorPen: 5,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Выпад', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9 },
        { id: 'ea2', name: 'Рев Бездны', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.6, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true } }
      ]
    },
    {
      uid: `w${wave}_e2`,
      visualSeed: 411 + stage,
      name: wave === 1 ? 'Послушник' : 'Оракул',
      role: 'Лекарь',
      team: 'ENEMY',
      affinity: 'MAGIC',
      model: 'SERAPH',
      color: '#38bdf8',
      maxHp: Math.round(1950 * hpMult),
      currentHp: Math.round(1950 * hpMult),
      shieldHp: 0,
      atk: Math.round(140 * atkMult),
      def: 115 + (stage - 1) * 10,
      spd: 98 + spdBonus,
      critRate: 18,
      critDmg: 52,
      acc: 25,
      res: 20 + (stage - 1) * 3,
      armorPen: 0,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сгусток', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.75 },
        { id: 'ea2', name: 'Ритуал', effectHint: 'Всем • Хил', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 16 }
      ]
    },
    {
      uid: `w${wave}_e3`,
      visualSeed: 421 + stage,
      name: wave === 1 ? 'Лазутчик' : 'Клинок',
      role: 'Ассасин',
      team: 'ENEMY',
      affinity: 'SPIRIT',
      model: 'VEX',
      color: '#22c55e',
      maxHp: Math.round(1800 * hpMult),
      currentHp: Math.round(1800 * hpMult),
      shieldHp: 0,
      atk: Math.round(180 * atkMult),
      def: 105 + (stage - 1) * 9,
      spd: 102 + spdBonus,
      critRate: 28,
      critDmg: 65,
      acc: 25,
      res: 15 + (stage - 1) * 3,
      armorPen: 5,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Укол', effectHint: '1 цель • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.8, applyEffect: { type: 'POISON', turns: 2, chance: 65, isDebuff: true } },
        { id: 'ea2', name: 'Вихрь', effectHint: 'AOE', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.65 }
      ]
    },
    {
      uid: `w${wave}_e4`,
      visualSeed: 431 + stage,
      name: wave === 1 ? 'Страж' : 'Исполин',
      role: 'Танк',
      team: 'ENEMY',
      affinity: 'VOID',
      model: 'BASTION',
      color: '#a855f7',
      maxHp: Math.round(2550 * hpMult),
      currentHp: Math.round(2550 * hpMult),
      shieldHp: 0,
      atk: Math.round(150 * atkMult),
      def: 145 + (stage - 1) * 14,
      spd: 90 + spdBonus,
      critRate: 20,
      critDmg: 55,
      acc: 25,
      res: 20 + (stage - 1) * 4,
      armorPen: 6,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сокрушение', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9 },
        { id: 'ea2', name: 'Удар Земли', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.7, applyEffect: { type: 'STUN', turns: 1, chance: 50, isDebuff: true } }
      ]
    }
  ];
};

export const createSelectedBossEnemies = (bossId: BossId, tier = 1): BattleUnit[] => {
  const prof = BOSS_PROFILES.find((b) => b.id === bossId) || BOSS_PROFILES[0];
  const mult = 1 + (tier - 1) * 0.28;
  return [
    {
      uid: 'boss_main',
      visualSeed: 500 + tier,
      name: `${prof.name} (Ур.${tier})`,
      role: prof.title,
      isBoss: true,
      hitCounter: 0,
      vulnerableTurns: 0,
      team: 'ENEMY',
      affinity: prof.affinity,
      model: prof.model,
      color: prof.color,
      maxHp: Math.round(prof.baseHp * mult),
      currentHp: Math.round(prof.baseHp * mult),
      shieldHp: 0,
      atk: Math.round(prof.baseAtk * mult),
      def: prof.baseDef + (tier - 1) * 20,
      spd: prof.baseSpd + (tier - 1) * 2,
      critRate: 26,
      critDmg: 72,
      acc: 35,
      res: 25 + (tier - 1) * 6,
      armorPen: 10,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ba1', name: 'Тяжёлый Удар', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.0 },
        { id: 'ba2', name: 'Разрушение', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.8, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } }
      ]
    }
  ];
};

export const createTowerEnemies = (floor: number): BattleUnit[] => {
  const mult = 1 + (floor - 1) * 0.25;
  const mod = getTowerModifier(floor);
  const spdMult = mod.type === 'HASTE_FOES' ? 1.15 : 1;
  return [
    {
      uid: 'tw1',
      visualSeed: 600 + floor,
      name: `Страж Башни ${floor}`,
      role: 'Этаж Башни',
      isBoss: floor % 3 === 0,
      team: 'ENEMY',
      affinity: floor % 2 === 0 ? 'SPIRIT' : 'VOID',
      model: floor % 2 === 0 ? 'VEX' : 'MORT',
      color: floor % 3 === 0 ? '#f43f5e' : '#c084fc',
      maxHp: Math.round(6200 * mult),
      currentHp: Math.round(6200 * mult),
      shieldHp: 0,
      atk: Math.round(205 * mult),
      def: 155 + (floor - 1) * 16,
      spd: Math.round((102 + (floor - 1) * 2) * spdMult),
      critRate: 28,
      critDmg: 70,
      acc: 30,
      res: 20 + (floor - 1) * 5,
      armorPen: 8,
      poisonPower: 0,
      bossBonus: 0,
      controlAcc: 0,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'twa1', name: 'Выпад Башни', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.0 },
        { id: 'twa2', name: 'Волна Этажа', effectHint: 'AOE • Яд', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'POISON', turns: 2, chance: 72, isDebuff: true } }
      ]
    }
  ];
};

export const createClanBossEnemies = (): BattleUnit[] => [
  {
    uid: 'cb1',
    visualSeed: 777,
    name: 'Повелитель Бездны',
    role: 'Клановый Босс',
    isBoss: true,
    hitCounter: 0,
    vulnerableTurns: 0,
    team: 'ENEMY',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#f43f5e',
    maxHp: 450000,
    currentHp: 450000,
    shieldHp: 0,
    atk: 245,
    def: 210,
    spd: 102,
    critRate: 28,
    critDmg: 75,
    acc: 40,
    res: 30,
    armorPen: 10,
    poisonPower: 0,
    bossBonus: 0,
    controlAcc: 0,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'cba1', name: 'Удар Бездны', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.0 },
      { id: 'cba2', name: 'Дыхание Тьмы', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.75, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } },
      { id: 'cba3', name: 'Катаклизм', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.0, applyEffect: { type: 'STUN', turns: 1, chance: 60, isDebuff: true } }
    ]
  }
];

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
export type ShardType = 'ANCIENT' | 'VOID' | 'MYTHIC';
export type GearSlot = 'WEAPON' | 'ARMOR' | 'BOOTS' | 'GLOVES';
export type GearSet = 'SPEED' | 'CRIT_DMG' | 'LIFESTEAL' | 'ACCURACY';
export type AutoPriority = 'SMART' | 'DEBUFF_FIRST' | 'BUFF_FIRST' | 'SAVE_A3';
export type LeaderAuraType = 'SPD_PCT' | 'ATK_PCT' | 'HP_PCT' | 'ACC_FLAT';
export type TowerModifierType = 'POISON_BOOST' | 'DEBUFF_BOOST' | 'HASTE_FOES';

export const MAX_HERO_LEVEL = 100;

export const SHARD_PITY_LIMITS: Record<ShardType, number> = {
  ANCIENT: 110,
  VOID: 120,
  MYTHIC: 150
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

export interface Artifact {
  id: string;
  name: string;
  slot: GearSlot;
  set: GearSet;
  level: number;
  flatAtk: number;
  flatHp: number;
  flatDef: number;
  bonusSpd: number;
  bonusCritDmg: number;
  bonusAcc: number;
  equippedBy?: string;
}

export interface OwnedHero {
  instanceId: string;
  baseId: string;
  level: number;
  rank: number;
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
  heroInstanceId?: string;
  autoPriority?: AutoPriority;
  name: string;
  role: string;
  passiveName?: string;
  passiveHint?: string;
  counterChance?: number;
  lifestealPct?: number;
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
  dropSet: GearSet;
  bonusShard?: ShardType;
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
    lootLabel: 'Сет Скорости + Серебро',
    dropSet: 'SPEED',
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
    title: 'Охота на сет Крита',
    lootLabel: 'Сет Крита + Древний осколок',
    dropSet: 'CRIT_DMG',
    bonusShard: 'ANCIENT',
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
    lootLabel: 'Сет Вампиризма + Войд осколок',
    dropSet: 'LIFESTEAL',
    bonusShard: 'VOID',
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
    lootLabel: 'Сет Меткости + Миф. осколок',
    dropSet: 'ACCURACY',
    bonusShard: 'MYTHIC',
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
    label: 'Древний',
    color: '#38bdf8',
    desc: 'Жёсткий шанс: Легенда 2.2% • Эпик 11% • Редкий 86.8% • Гарант 110'
  },
  VOID: {
    label: 'Войд',
    color: '#c084fc',
    desc: 'Жёсткий шанс: Мифик 0.8% • Легенда 8% • Эпик 91.2% • Гарант 120'
  },
  MYTHIC: {
    label: 'Мифический',
    color: '#f43f5e',
    desc: 'Жёсткий шанс: Мифик 3.5% • Легенда 96.5% • Гарант 150'
  }
};

export const AUTO_PRIORITY_LABELS: Record<AutoPriority, string> = {
  SMART: 'Умный',
  DEBUFF_FIRST: 'Дебафф первым',
  BUFF_FIRST: 'Бафф / залив',
  SAVE_A3: 'Беречь A3'
};

export const GEAR_SET_LABELS: Record<GearSet, string> = {
  SPEED: 'Скорость (+12 SPD)',
  CRIT_DMG: 'Крит. урон (+25% CDMG)',
  LIFESTEAL: 'Кража жизни (15% хил)',
  ACCURACY: 'Меткость (+35 ACC)'
};

export const GEAR_SLOT_LABELS: Record<GearSlot, string> = {
  WEAPON: 'Оружие',
  ARMOR: 'Броня',
  BOOTS: 'Сапоги',
  GLOVES: 'Перчатки'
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
      const arch = ARCHETYPES[(globalIdx + i) % ARCHETYPES.length];
      const fName = FIRST_NAMES[(globalIdx * 7 + i * 3) % FIRST_NAMES.length];
      const title = TITLES[(globalIdx * 5 + i) % TITLES.length];
      const name = `${fName} ${title} ${i + 1}`;
      const baseId = `${block.rarity.toLowerCase()}_${i + 1}`;
      const scale = block.baseScale * (1 + (i % 7) * 0.025);

      list.push({
        baseId,
        name,
        role: arch.role,
        passiveName: arch.pName,
        passiveHint: arch.pHint,
        counterChance: arch.counterChance,
        auraLabel: arch.auraLabel,
        auraType: arch.auraType,
        auraValue: arch.auraValue,
        rarity: block.rarity,
        affinity: arch.aff,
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
    }
    globalIdx += block.count;
  }

  return list;
}

export const HERO_CATALOG: HeroTemplate[] = buildThreeHundredCatalog();

export function rollSummonByShard(
  shardType: ShardType,
  pityByShard: Record<ShardType, number>
): {
  template: HeroTemplate;
  nextPityByShard: Record<ShardType, number>;
  wasPity: boolean;
} {
  const curPity = pityByShard[shardType] || 0;
  const limit = SHARD_PITY_LIMITS[shardType];
  const isPityHit = curPity + 1 >= limit;

  let targetRarity: Rarity = 'RARE';

  if (shardType === 'MYTHIC') {
    if (isPityHit) {
      targetRarity = 'MYTHIC';
    } else {
      targetRarity = Math.random() * 100 < 3.5 ? 'MYTHIC' : 'LEGENDARY';
    }
  } else if (shardType === 'VOID') {
    if (isPityHit) {
      targetRarity = 'LEGENDARY';
    } else {
      const r = Math.random() * 100;
      if (r < 0.8) targetRarity = 'MYTHIC';
      else if (r < 8.8) targetRarity = 'LEGENDARY';
      else targetRarity = 'EPIC';
    }
  } else {
    if (isPityHit) {
      targetRarity = 'EPIC';
    } else {
      const r = Math.random() * 100;
      if (r < 2.2) targetRarity = 'LEGENDARY';
      else if (r < 13.2) targetRarity = 'EPIC';
      else targetRarity = 'RARE';
    }
  }

  const pool = HERO_CATALOG.filter((h) => h.rarity === targetRarity);
  const candidates = pool.length > 0 ? pool : HERO_CATALOG;
  const template = candidates[Math.floor(Math.random() * candidates.length)];

  const nextPityByShard: Record<ShardType, number> = {
    ...pityByShard,
    [shardType]: isPityHit ? 0 : curPity + 1
  };

  return { template, nextPityByShard, wasPity: isPityHit };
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

export function generateArtifact(stagePower = 1, forcedSet?: GearSet): Artifact {
  const slots: GearSlot[] = ['WEAPON', 'ARMOR', 'BOOTS', 'GLOVES'];
  const sets: GearSet[] = ['SPEED', 'CRIT_DMG', 'LIFESTEAL', 'ACCURACY'];
  const slot = slots[Math.floor(Math.random() * slots.length)];
  const set = forcedSet || sets[Math.floor(Math.random() * sets.length)];
  const mult = 1 + (stagePower - 1) * 0.25;

  return {
    id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `${GEAR_SLOT_LABELS[slot]} (${
      set === 'SPEED'
        ? 'Скорости'
        : set === 'CRIT_DMG'
        ? 'Крита'
        : set === 'LIFESTEAL'
        ? 'Вампиризма'
        : 'Меткости'
    })`,
    slot,
    set,
    level: 1,
    flatAtk: slot === 'WEAPON' ? Math.round(32 * mult) : Math.round(8 * mult),
    flatHp: slot === 'ARMOR' ? Math.round(260 * mult) : Math.round(70 * mult),
    flatDef: slot === 'ARMOR' ? Math.round(22 * mult) : Math.round(8 * mult),
    bonusSpd: slot === 'BOOTS' ? Math.round(6 * mult) : Math.round(2 * mult),
    bonusCritDmg: slot === 'GLOVES' ? Math.round(12 * mult) : Math.round(4 * mult),
    bonusAcc: set === 'ACCURACY' ? Math.round(10 * mult) : Math.round(4 * mult)
  };
}

export function getArtifactScaledBonus(art: Artifact) {
  const lvlMult = 1 + (art.level - 1) * 0.14;
  return {
    atk: Math.round(art.flatAtk * lvlMult),
    hp: Math.round(art.flatHp * lvlMult),
    def: Math.round(art.flatDef * lvlMult),
    spd: Math.round(art.bonusSpd * lvlMult),
    critDmg: Math.round(art.bonusCritDmg * lvlMult),
    acc: Math.round(art.bonusAcc * lvlMult)
  };
}

export function getHeroFullStats(hero: OwnedHero, artifacts: Artifact[]) {
  const tpl = HERO_CATALOG.find((h) => h.baseId === hero.baseId) || HERO_CATALOG[0];
  const clampedLvl = Math.max(1, Math.min(MAX_HERO_LEVEL, hero.level));
  const lvlMult = 1 + (clampedLvl - 1) * 0.048 + (hero.rank - 3) * 0.14;

  const equipped = artifacts.filter((a) => a.equippedBy === hero.instanceId);
  let artHp = 0;
  let artAtk = 0;
  let artDef = 0;
  let artSpd = 0;
  let artCritDmg = 0;
  let artAcc = 0;

  const setCounts: Record<GearSet, number> = {
    SPEED: 0,
    CRIT_DMG: 0,
    LIFESTEAL: 0,
    ACCURACY: 0
  };

  for (const art of equipped) {
    const b = getArtifactScaledBonus(art);
    artHp += b.hp;
    artAtk += b.atk;
    artDef += b.def;
    artSpd += b.spd;
    artCritDmg += b.critDmg;
    artAcc += b.acc;
    setCounts[art.set] += 1;
  }

  const speedSetBonus = setCounts.SPEED >= 2 ? 12 : 0;
  const critDmgSetBonus = setCounts.CRIT_DMG >= 2 ? 25 : 0;
  const accSetBonus = setCounts.ACCURACY >= 2 ? 35 : 0;
  const lifestealPct = setCounts.LIFESTEAL >= 2 ? 15 : 0;

  return {
    tpl,
    equipped,
    lifestealPct,
    maxHp: Math.round(tpl.baseHp * lvlMult) + artHp,
    atk: Math.round(tpl.baseAtk * lvlMult) + artAtk,
    def: Math.round(tpl.baseDef * lvlMult) + artDef,
    spd: tpl.baseSpd + Math.floor((clampedLvl - 1) * 0.6) + artSpd + speedSetBonus,
    critRate: Math.min(100, tpl.critRate + Math.floor((clampedLvl - 1) / 4) * 2),
    critDmg: tpl.critDmg + artCritDmg + critDmgSetBonus,
    acc: tpl.acc + Math.round((clampedLvl - 1) * 1.4) + artAcc + accSetBonus,
    res: tpl.res + Math.round((clampedLvl - 1) * 1.2),
    armorPen: tpl.armorPen + (hero.rank - 3) * 2 + Math.floor((clampedLvl - 1) / 10),
    poisonPower: tpl.poisonPower + Math.floor((clampedLvl - 1) * 0.6),
    bossBonus: tpl.bossBonus + (hero.rank - 3) * 3 + Math.floor((clampedLvl - 1) / 5),
    controlAcc: tpl.controlAcc + Math.floor((clampedLvl - 1) * 0.9)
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

  return {
    uid: `p_${hero.instanceId}_${slotIndex}`,
    heroInstanceId: hero.instanceId,
    autoPriority: hero.autoPriority || 'SMART',
    name: s.tpl.name,
    role: `${s.tpl.role} • Ур.${hero.level}`,
    passiveName: s.tpl.passiveName,
    passiveHint: s.tpl.passiveHint,
    counterChance: s.tpl.counterChance,
    lifestealPct: s.lifestealPct,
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
    shieldHp: 0,
    atk,
    def: s.def,
    spd,
    critRate: s.critRate,
    critDmg: s.critDmg,
    acc,
    res: s.res,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: s.tpl.skills.map((sk) => ({ ...sk, currentCooldown: 0 }))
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
  { instanceId: 'h_r_1', baseId: 'rare_1', level: 1, rank: 3, autoPriority: 'SMART' },
  { instanceId: 'h_r_2', baseId: 'rare_2', level: 1, rank: 3, autoPriority: 'BUFF_FIRST' },
  { instanceId: 'h_r_3', baseId: 'rare_3', level: 1, rank: 3, autoPriority: 'DEBUFF_FIRST' },
  { instanceId: 'h_e_1', baseId: 'epic_1', level: 1, rank: 4, autoPriority: 'DEBUFF_FIRST' }
];

export const createStarterArtifacts = (): Artifact[] => [
  {
    id: 'starter_w1',
    name: 'Оружие Скорости',
    slot: 'WEAPON',
    set: 'SPEED',
    level: 1,
    flatAtk: 30,
    flatHp: 60,
    flatDef: 8,
    bonusSpd: 3,
    bonusCritDmg: 5,
    bonusAcc: 4
  },
  {
    id: 'starter_b1',
    name: 'Сапоги Скорости',
    slot: 'BOOTS',
    set: 'SPEED',
    level: 1,
    flatAtk: 8,
    flatHp: 70,
    flatDef: 8,
    bonusSpd: 7,
    bonusCritDmg: 4,
    bonusAcc: 4
  }
];

export const createCampaignWave = (stage: number, wave: 1 | 2): BattleUnit[] => {
  const waveMult = wave === 1 ? 0.78 : 1;
  const hpMult = (1 + (stage - 1) * 0.22) * waveMult;
  const atkMult = (1 + (stage - 1) * 0.12) * waveMult;
  const spdBonus = (stage - 1) * 2;

  return [
    {
      uid: `w${wave}_e1`,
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

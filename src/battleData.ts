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
export type BattleMode = 'CAMPAIGN' | 'DUNGEON' | 'CLAN_BOSS';
export type Rarity = 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ShardType = 'ANCIENT' | 'VOID' | 'MYTHIC';
export type GearSlot = 'WEAPON' | 'ARMOR' | 'BOOTS' | 'GLOVES';
export type GearSet = 'SPEED' | 'CRIT_DMG' | 'LIFESTEAL' | 'ACCURACY';
export type AutoPriority = 'SMART' | 'DEBUFF_FIRST' | 'BUFF_FIRST' | 'SAVE_A3';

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

export interface BattleUnit {
  uid: string;
  heroInstanceId?: string;
  autoPriority?: AutoPriority;
  name: string;
  role: string;
  passiveName?: string;
  passiveHint?: string;
  lifestealPct?: number;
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
  EPIC: { label: 'ЭПИК', color: '#c084fc', stars: 4 },
  LEGENDARY: { label: 'ЛЕГЕНДА', color: '#fbbf24', stars: 5 },
  MYTHIC: { label: 'МИФИК', color: '#f43f5e', stars: 6 }
};

export const SHARD_INFO: Record<ShardType, { label: string; color: string; desc: string }> = {
  ANCIENT: {
    label: 'Древний',
    color: '#38bdf8',
    desc: 'Редкие 62% • Эпики 28% • Легенды 10%'
  },
  VOID: {
    label: 'Войд',
    color: '#c084fc',
    desc: 'Эпики 65% • Легенды 30% • Мифики 5%'
  },
  MYTHIC: {
    label: 'Мифический',
    color: '#f43f5e',
    desc: 'Легенды 75% • Мифики 25% (гарант на 5-й)'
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

const makeStandardSkills = (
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
    detonatePoisons: extra?.detonatePoisons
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

export const HERO_CATALOG: HeroTemplate[] = [
  // ================= РЕДКИЕ (10 героев) — базовая шкала статов =================
  {
    baseId: 'r_guard',
    name: 'Рекрут Гард',
    role: 'Боец',
    passiveName: 'Выучка',
    passiveHint: '+5% к шансу крита',
    rarity: 'RARE',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#38bdf8',
    baseHp: 1750,
    baseAtk: 130,
    baseDef: 110,
    baseSpd: 95,
    critRate: 18,
    critDmg: 50,
    acc: 15,
    res: 15,
    skills: makeStandardSkills(
      'Удар клинком по цели.',
      '1 цель',
      1.75,
      'Рассечение',
      'Атака по цели с шансом повесить -DEF.',
      '1 цель • -DEF',
      2.1,
      'SINGLE_ENEMY',
      { type: 'DEF_DOWN', turns: 2, chance: 65, isDebuff: true },
      'Боевой Напор',
      'Даёт команде +ATK на 2 хода.',
      'Всем • +ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
    )
  },
  {
    baseId: 'r_acolyte',
    name: 'Послушник Эйр',
    role: 'Лекарь',
    passiveName: 'Тихая Молитва',
    passiveHint: 'Лечит на 8% сильнее',
    rarity: 'RARE',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#38bdf8',
    baseHp: 1900,
    baseAtk: 115,
    baseDef: 115,
    baseSpd: 98,
    critRate: 15,
    critDmg: 50,
    acc: 15,
    res: 20,
    skills: makeStandardSkills(
      'Лёгкий разряд по врагу.',
      '1 цель',
      1.6,
      'Исцеляющий Свет',
      'Лечит союзников на 18% HP.',
      'Всем • Хил 18%',
      0,
      'ALL_ALLIES',
      undefined,
      'Поток Скорости',
      'Заливает +22% ход всем союзникам.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
    )
  },
  {
    baseId: 'r_herbalist',
    name: 'Травник Брим',
    role: 'Ядовик',
    passiveName: 'Едкая Пыльца',
    passiveHint: '+10% шанс яда',
    rarity: 'RARE',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#38bdf8',
    baseHp: 1650,
    baseAtk: 145,
    baseDef: 95,
    baseSpd: 96,
    critRate: 18,
    critDmg: 52,
    acc: 25,
    res: 15,
    skills: makeStandardSkills(
      'Бросок склянки с ядом.',
      '1 цель • Яд',
      1.65,
      'Облако Спор',
      'Накладывает Яд на всех врагов.',
      'AOE • Яд 2х',
      1.4,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 65, isDebuff: true },
      'Концентрат',
      'Сильный удар и Яд по цели.',
      '1 цель • Яд 2х',
      2.3,
      'SINGLE_ENEMY',
      { type: 'POISON', turns: 2, chance: 75, isDebuff: true }
    )
  },
  {
    baseId: 'r_scout',
    name: 'Следопыт Тарн',
    role: 'Контроллер',
    passiveName: 'Зоркий Глаз',
    passiveHint: '+10 меткости',
    rarity: 'RARE',
    affinity: 'VOID',
    model: 'VEX',
    color: '#38bdf8',
    baseHp: 1700,
    baseAtk: 150,
    baseDef: 100,
    baseSpd: 100,
    critRate: 22,
    critDmg: 55,
    acc: 25,
    res: 15,
    skills: makeStandardSkills(
      'Быстрый выпад клинком.',
      '1 цель',
      1.8,
      'Ослабляющий Удар',
      'Накладывает -DEF на цель.',
      '1 цель • -DEF',
      2.0,
      'SINGLE_ENEMY',
      { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true },
      'Оглушающий Толчок',
      'Шанс оглушить цель на 1 ход.',
      '1 цель • Стан',
      2.4,
      'SINGLE_ENEMY',
      { type: 'STUN', turns: 1, chance: 60, isDebuff: true }
    )
  },
  {
    baseId: 'r_bulwark',
    name: 'Стражник Дорн',
    role: 'Щитовик',
    passiveName: 'Твёрдая Стойка',
    passiveHint: '+8% защиты при полном HP',
    rarity: 'RARE',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#38bdf8',
    baseHp: 2050,
    baseAtk: 120,
    baseDef: 130,
    baseSpd: 92,
    critRate: 15,
    critDmg: 50,
    acc: 15,
    res: 20,
    skills: makeStandardSkills(
      'Удар щитом по цели.',
      '1 цель',
      1.65,
      'Щитовой Барьер',
      'Накладывает Щит 18% HP на команду.',
      'Всем • Щит',
      0,
      'ALL_ALLIES',
      { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 18 },
      'Укрепление',
      'Щит 22% HP и +ATK команде.',
      'Всем • Щит + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 22 }
    )
  },
  {
    baseId: 'r_striker',
    name: 'Дуэлянт Кал',
    role: 'ДД',
    passiveName: 'Точный Укол',
    passiveHint: '+10% крит. урона',
    rarity: 'RARE',
    affinity: 'SPIRIT',
    model: 'KELVIN',
    color: '#38bdf8',
    baseHp: 1600,
    baseAtk: 165,
    baseDef: 95,
    baseSpd: 99,
    critRate: 25,
    critDmg: 60,
    acc: 15,
    res: 15,
    skills: makeStandardSkills(
      'Резкий выпад в цель.',
      '1 цель',
      1.95,
      'Двойной Выпад',
      'Мощный удар по одной цели.',
      '1 цель • Урон',
      2.6,
      'SINGLE_ENEMY',
      undefined,
      'Шквал Ударов',
      'Массовый удар по всем врагам.',
      'AOE • Урон',
      1.65,
      'ALL_ENEMIES',
      undefined
    )
  },
  {
    baseId: 'r_zephyr',
    name: 'Вестник Лир',
    role: 'Заливщик',
    passiveName: 'Лёгкий Шаг',
    passiveHint: '+4 базовой скорости',
    rarity: 'RARE',
    affinity: 'MAGIC',
    model: 'VALKYR',
    color: '#38bdf8',
    baseHp: 1750,
    baseAtk: 130,
    baseDef: 105,
    baseSpd: 103,
    critRate: 18,
    critDmg: 52,
    acc: 15,
    res: 20,
    skills: makeStandardSkills(
      'Выпад с лёгким лечением.',
      '1 цель',
      1.7,
      'Ветер в Спину',
      'Даёт +SPD всей команде.',
      'Всем • +SPD',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      'Заряд Темпа',
      'Заливает +22% ход и даёт +ATK.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
    )
  },
  {
    baseId: 'r_shade',
    name: 'Тень Морган',
    role: 'Контроллер',
    passiveName: 'Холод Могил',
    passiveHint: 'Снижает сопротивление целей',
    rarity: 'RARE',
    affinity: 'VOID',
    model: 'MORT',
    color: '#38bdf8',
    baseHp: 1700,
    baseAtk: 155,
    baseDef: 100,
    baseSpd: 97,
    critRate: 20,
    critDmg: 55,
    acc: 25,
    res: 15,
    skills: makeStandardSkills(
      'Взмах клинком.',
      '1 цель',
      1.8,
      'Проклятие Брони',
      'Вешает -DEF на цель.',
      '1 цель • -DEF',
      2.05,
      'SINGLE_ENEMY',
      { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true },
      'Страх',
      'Массовый удар с шансом стана.',
      'AOE • Стан',
      1.55,
      'ALL_ENEMIES',
      { type: 'STUN', turns: 1, chance: 55, isDebuff: true }
    )
  },
  {
    baseId: 'r_crusher',
    name: 'Дробитель Гром',
    role: 'Разлом брони',
    passiveName: 'Тяжёлый Молот',
    passiveHint: '+10% урона по целям с -DEF',
    rarity: 'RARE',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#38bdf8',
    baseHp: 1900,
    baseAtk: 145,
    baseDef: 120,
    baseSpd: 94,
    critRate: 20,
    critDmg: 55,
    acc: 25,
    res: 15,
    skills: makeStandardSkills(
      'Удар молотом.',
      '1 цель',
      1.8,
      'Трещина Брони',
      'Накладывает -DEF на цель.',
      '1 цель • -DEF',
      2.15,
      'SINGLE_ENEMY',
      { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true },
      'Сокрушительный Удар',
      'Тяжёлый урон по одной цели.',
      '1 цель • Урон',
      2.8,
      'SINGLE_ENEMY',
      undefined
    )
  },
  {
    baseId: 'r_mender',
    name: 'Целитель Орион',
    role: 'Лекарь',
    passiveName: 'Светлый Дух',
    passiveHint: '+15 сопротивления',
    rarity: 'RARE',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#38bdf8',
    baseHp: 1950,
    baseAtk: 115,
    baseDef: 115,
    baseSpd: 97,
    critRate: 15,
    critDmg: 50,
    acc: 15,
    res: 25,
    skills: makeStandardSkills(
      'Удар посохом.',
      '1 цель',
      1.6,
      'Волна Света',
      'Лечит команду на 18% HP.',
      'Всем • Хил 18%',
      0,
      'ALL_ALLIES',
      undefined,
      'Благословение',
      'Заливает +22% ход и даёт +SPD.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
    )
  },

  // ================= ЭПИЧЕСКИЕ (10 героев) — сильнее редких =================
  {
    baseId: 'borg',
    name: 'Борг Железный',
    role: 'Разлом брони',
    passiveName: 'Тяжёлый Шаг',
    passiveHint: '+15% шанс дебаффов',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#c084fc',
    baseHp: 2850,
    baseAtk: 215,
    baseDef: 185,
    baseSpd: 102,
    critRate: 28,
    critDmg: 65,
    acc: 40,
    res: 25,
    skills: makeStandardSkills(
      'Удар молотом и срез хода.',
      '1 цель • -15% ход',
      2.1,
      'Раскол Плит',
      'AOE и Разлом брони (-60% DEF) на 2 хода.',
      'AOE • -60% DEF',
      2.15,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true },
      'Оглушающий Гром',
      'Мощный удар и шанс оглушения.',
      '1 цель • Стан',
      3.3,
      'SINGLE_ENEMY',
      { type: 'STUN', turns: 1, chance: 80, isDebuff: true },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'seraph',
    name: 'Серафим',
    role: 'Лекарь',
    passiveName: 'Светлый Покров',
    passiveHint: 'Лечение усилено на +15%',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#c084fc',
    baseHp: 3050,
    baseAtk: 180,
    baseDef: 175,
    baseSpd: 106,
    critRate: 22,
    critDmg: 60,
    acc: 30,
    res: 35,
    skills: makeStandardSkills(
      'Удар и лечение раненого.',
      '1 цель • Хил 12%',
      1.95,
      'Волна Исцеления',
      'Лечит команду на 20% HP и даёт +ATK.',
      'Всем • Хил + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      'Ритм Потока',
      'Заливает +22% ход и даёт +SPD.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 12 }
    )
  },
  {
    baseId: 'nix',
    name: 'Никс',
    role: 'Подрывник ядов',
    passiveName: 'Детонация Склянок',
    passiveHint: 'Взрывает яды на цели',
    rarity: 'EPIC',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#c084fc',
    baseHp: 2550,
    baseAtk: 245,
    baseDef: 150,
    baseSpd: 103,
    critRate: 28,
    critDmg: 68,
    acc: 45,
    res: 20,
    skills: makeStandardSkills(
      'Удар с шансом наложить Яд.',
      '1 цель • Яд 2х',
      2.0,
      'Взрыв Реагента',
      'Взрывает висящие на цели яды.',
      '1 цель • Взрыв ядов',
      2.45,
      'SINGLE_ENEMY',
      undefined,
      'Туман Алхимии',
      'AOE атака и Яд всем врагам.',
      'AOE • Яд всем',
      1.85,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 80, isDebuff: true },
      { applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true }, detonatePoisons: true }
    )
  },
  {
    baseId: 'bastion',
    name: 'Бастион',
    role: 'Щитовик',
    passiveName: 'Каменный Оплот',
    passiveHint: 'Даёт себе щит при ходе',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#c084fc',
    baseHp: 3250,
    baseAtk: 185,
    baseDef: 210,
    baseSpd: 97,
    critRate: 20,
    critDmg: 58,
    acc: 30,
    res: 35,
    skills: makeStandardSkills(
      'Удар щитом со срезом хода.',
      '1 цель • -15% ход',
      2.0,
      'Купол Крепости',
      'Щит 24% HP всей команде на 2 хода.',
      'Всем • Щит 24%',
      0,
      'ALL_ALLIES',
      { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 },
      'Стена Боя',
      'Щит 20% HP и +ATK команде.',
      'Всем • Щит + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'e_vanguard',
    name: 'Авангард Грей',
    role: 'Боец',
    passiveName: 'Натиск',
    passiveHint: '+12% к шансу крита',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#c084fc',
    baseHp: 2800,
    baseAtk: 230,
    baseDef: 175,
    baseSpd: 104,
    critRate: 34,
    critDmg: 70,
    acc: 35,
    res: 25,
    skills: makeStandardSkills(
      'Мощный выпад клинком.',
      '1 цель',
      2.15,
      'Прорыв Строя',
      'Удар по цели с наложением -DEF.',
      '1 цель • -DEF',
      2.85,
      'SINGLE_ENEMY',
      { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true },
      'Ураганный Удар',
      'AOE атака по всем врагам.',
      'AOE • Урон',
      2.1,
      'ALL_ENEMIES',
      undefined
    )
  },
  {
    baseId: 'e_viper',
    name: 'Гадюка Сильвия',
    role: 'Ядовик',
    passiveName: 'Смертельный Яд',
    passiveHint: '+15% меткости',
    rarity: 'EPIC',
    affinity: 'SPIRIT',
    model: 'VEX',
    color: '#c084fc',
    baseHp: 2500,
    baseAtk: 250,
    baseDef: 145,
    baseSpd: 105,
    critRate: 30,
    critDmg: 70,
    acc: 50,
    res: 20,
    skills: makeStandardSkills(
      'Быстрый укол с ядом.',
      '1 цель • Яд',
      2.05,
      'Ядовитый Веер',
      'AOE атака и Яд всем врагам.',
      'AOE • Яд 2х',
      1.9,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 80, isDebuff: true },
      'Укус Кобры',
      'Сильный удар и Яд в одну цель.',
      '1 цель • Яд 2х',
      3.1,
      'SINGLE_ENEMY',
      { type: 'POISON', turns: 2, chance: 85, isDebuff: true }
    )
  },
  {
    baseId: 'e_warden',
    name: 'Страж Рун Маркус',
    role: 'Контроллер',
    passiveName: 'Печать Тишины',
    passiveHint: '+15% шанс стана',
    rarity: 'EPIC',
    affinity: 'VOID',
    model: 'MORT',
    color: '#c084fc',
    baseHp: 2700,
    baseAtk: 235,
    baseDef: 170,
    baseSpd: 103,
    critRate: 28,
    critDmg: 68,
    acc: 45,
    res: 25,
    skills: makeStandardSkills(
      'Удар с лёгким срезом хода.',
      '1 цель • -15% ход',
      2.0,
      'Разлом Защиты',
      'AOE и -DEF всем врагам.',
      'AOE • -DEF',
      2.0,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true },
      'Шок Rун',
      'AOE атака с шансом стана.',
      'AOE • Стан',
      2.15,
      'ALL_ENEMIES',
      { type: 'STUN', turns: 1, chance: 70, isDebuff: true },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'e_oracle',
    name: 'Ведунья Астра',
    role: 'Заливщик',
    passiveName: 'Поток Маны',
    passiveHint: '+5 базовой скорости',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#c084fc',
    baseHp: 2750,
    baseAtk: 195,
    baseDef: 165,
    baseSpd: 108,
    critRate: 25,
    critDmg: 62,
    acc: 35,
    res: 30,
    skills: makeStandardSkills(
      'Удар и лечение союзника.',
      '1 цель • Хил 10%',
      1.9,
      'Ускорение',
      'Даёт +SPD всей команде.',
      'Всем • +SPD',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      'Волна Духа',
      'Заливает +22% ход и даёт +ATK.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 10 }
    )
  },
  {
    baseId: 'e_reaper',
    name: 'Клинок Тьмы Рен',
    role: 'ДД',
    passiveName: 'Жажда Крови',
    passiveHint: '+15% крит. урона',
    rarity: 'EPIC',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#c084fc',
    baseHp: 2450,
    baseAtk: 265,
    baseDef: 145,
    baseSpd: 102,
    critRate: 35,
    critDmg: 75,
    acc: 25,
    res: 20,
    skills: makeStandardSkills(
      'Стремительный удар.',
      '1 цель',
      2.25,
      'Тёмный Выпад',
      'Сильный одиночный удар.',
      '1 цель • Урон',
      3.35,
      'SINGLE_ENEMY',
      undefined,
      'Вихрь Клинков',
      'AOE атака по всем врагам.',
      'AOE • Урон',
      2.2,
      'ALL_ENEMIES',
      undefined
    )
  },
  {
    baseId: 'e_aegis',
    name: 'Хранитель Торн',
    role: 'Щитовик',
    passiveName: 'Непоколебимость',
    passiveHint: '+20 сопротивления',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#c084fc',
    baseHp: 3150,
    baseAtk: 180,
    baseDef: 205,
    baseSpd: 98,
    critRate: 20,
    critDmg: 58,
    acc: 30,
    res: 40,
    skills: makeStandardSkills(
      'Удар щитом.',
      '1 цель',
      1.95,
      'Сфера Защиты',
      'Щит 24% HP всей команде.',
      'Всем • Щит 24%',
      0,
      'ALL_ALLIES',
      { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 },
      'Крепкий Строй',
      'Щит 20% HP и +ATK команде.',
      'Всем • Щит + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }
    )
  },

  // ================= ЛЕГЕНДАРНЫЕ (10 героев) — ещё сильнее эпиков =================
  {
    baseId: 'valkyr',
    name: 'Валькир',
    role: 'Заливщик',
    passiveName: 'Крыло Ветра',
    passiveHint: 'Атака заливает +10% ход союзнику',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'VALKYR',
    color: '#fbbf24',
    baseHp: 3650,
    baseAtk: 295,
    baseDef: 235,
    baseSpd: 115,
    critRate: 35,
    critDmg: 80,
    acc: 45,
    res: 35,
    skills: makeStandardSkills(
      'Выпад копьём и лечение союзника.',
      '1 цель • Хил 14%',
      2.45,
      'Попутный Вихрь',
      '+SPD всей команде на 2 хода.',
      'Всем • +SPD',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      'Горн Штурма',
      '+22% ход и +ATK всей команде.',
      'Всем • +22% ход + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 14 }
    )
  },
  {
    baseId: 'vex',
    name: 'Векс',
    role: 'Ядовик',
    passiveName: 'Токсин в Крови',
    passiveHint: 'Яды бьют на 25% сильнее по -DEF',
    rarity: 'LEGENDARY',
    affinity: 'SPIRIT',
    model: 'VEX',
    color: '#fbbf24',
    baseHp: 3350,
    baseAtk: 355,
    baseDef: 205,
    baseSpd: 108,
    critRate: 38,
    critDmg: 85,
    acc: 65,
    res: 25,
    skills: makeStandardSkills(
      'Порез клинками с Ядом.',
      '1 цель • Яд 2х',
      2.4,
      'Тёмный Шлейф',
      'AOE атака и Яд всем врагам.',
      'AOE • Яд всем',
      2.25,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 88, isDebuff: true },
      'Тройной Укол',
      'Тяжёлый удар и Яд по цели.',
      '1 цель • Яд 2х',
      3.85,
      'SINGLE_ENEMY',
      { type: 'POISON', turns: 2, chance: 90, isDebuff: true },
      { applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true } }
    )
  },
  {
    baseId: 'kelvin',
    name: 'Кельвин',
    role: 'Нюкер / ДД',
    passiveName: 'Тёмный Резонанс',
    passiveHint: '+20% урона по целям с -DEF',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#fbbf24',
    baseHp: 3300,
    baseAtk: 395,
    baseDef: 210,
    baseSpd: 105,
    critRate: 48,
    critDmg: 100,
    acc: 35,
    res: 25,
    skills: makeStandardSkills(
      'Кромсающий удар клинком.',
      '1 цель • ДД',
      2.75,
      'Казнь Бездны',
      'Взрывной удар в одну цель.',
      '1 цель • Взрыв',
      4.25,
      'SINGLE_ENEMY',
      undefined,
      'Буря Клинков',
      'Массовый удар по всем врагам.',
      'AOE • Масс-урон',
      2.55,
      'ALL_ENEMIES',
      undefined
    )
  },
  {
    baseId: 'mort',
    name: 'Морт',
    role: 'Контроллер / ДД',
    passiveName: 'Жнец Темпа',
    passiveHint: 'При крите +10% шкалы хода',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'MORT',
    color: '#fbbf24',
    baseHp: 3500,
    baseAtk: 360,
    baseDef: 225,
    baseSpd: 109,
    critRate: 40,
    critDmg: 90,
    acc: 60,
    res: 30,
    skills: makeStandardSkills(
      'Взмах косой и срез хода.',
      '1 цель • -15% ход',
      2.5,
      'Проклятие Брони',
      'AOE атака и -DEF всем врагам.',
      'AOE • -60% DEF',
      2.35,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 88, isDebuff: true },
      'Волна Ужаса',
      'AOE атака с шансом стана.',
      'AOE • Стан',
      2.6,
      'ALL_ENEMIES',
      { type: 'STUN', turns: 1, chance: 80, isDebuff: true },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'l_titan',
    name: 'Титан Краг',
    role: 'Разлом брони',
    passiveName: 'Сейсмический Удар',
    passiveHint: '+15% урона по целям с -DEF',
    rarity: 'LEGENDARY',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#fbbf24',
    baseHp: 3900,
    baseAtk: 335,
    baseDef: 270,
    baseSpd: 101,
    critRate: 35,
    critDmg: 82,
    acc: 55,
    res: 35,
    skills: makeStandardSkills(
      'Мощный удар молотом.',
      '1 цель',
      2.5,
      'Раскол Горы',
      'AOE атака и -DEF всем врагам.',
      'AOE • -60% DEF',
      2.35,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 90, isDebuff: true },
      'Сокрушение Титана',
      'Тяжёлый удар и стан цели.',
      '1 цель • Стан',
      4.0,
      'SINGLE_ENEMY',
      { type: 'STUN', turns: 1, chance: 85, isDebuff: true }
    )
  },
  {
    baseId: 'l_archon',
    name: 'Архонт Люмен',
    role: 'Лекарь',
    passiveName: 'Сияние Жизни',
    passiveHint: 'Лечение усилено на +20%',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#fbbf24',
    baseHp: 4100,
    baseAtk: 275,
    baseDef: 245,
    baseSpd: 110,
    critRate: 30,
    critDmg: 75,
    acc: 45,
    res: 45,
    skills: makeStandardSkills(
      'Удар и лечение союзника.',
      '1 цель • Хил 15%',
      2.3,
      'Благодать Света',
      'Лечит команду на 24% HP и даёт +ATK.',
      'Всем • Хил + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      'Аура Потока',
      'Заливает +22% ход и даёт +SPD.',
      'Всем • +22% ход',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 15 }
    )
  },
  {
    baseId: 'l_basilisk',
    name: 'Василиск Зорг',
    role: 'Ядовик',
    passiveName: 'Смертельный Токсин',
    passiveHint: '+20 меткости',
    rarity: 'LEGENDARY',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#fbbf24',
    baseHp: 3450,
    baseAtk: 350,
    baseDef: 215,
    baseSpd: 106,
    critRate: 35,
    critDmg: 82,
    acc: 65,
    res: 30,
    skills: makeStandardSkills(
      'Удар с Ядом.',
      '1 цель • Яд 2х',
      2.4,
      'Ядовитая Буря',
      'AOE атака и Яд всем врагам.',
      'AOE • Яд 2х',
      2.25,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 88, isDebuff: true },
      'Парализующий Укус',
      'Сильный удар и Яд в цель.',
      '1 цель • Яд 2х',
      3.7,
      'SINGLE_ENEMY',
      { type: 'POISON', turns: 2, chance: 90, isDebuff: true },
      { applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true } }
    )
  },
  {
    baseId: 'l_citadel',
    name: 'Цитадель Брон',
    role: 'Щитовик',
    passiveName: 'Непробиваемый Щит',
    passiveHint: 'Даёт себе щит при ходе',
    rarity: 'LEGENDARY',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#fbbf24',
    baseHp: 4300,
    baseAtk: 270,
    baseDef: 285,
    baseSpd: 100,
    critRate: 28,
    critDmg: 72,
    acc: 45,
    res: 45,
    skills: makeStandardSkills(
      'Удар щитом и срез хода.',
      '1 цель • -15% ход',
      2.35,
      'Бастион Света',
      'Щит 28% HP всей команде на 2 хода.',
      'Всем • Щит 28%',
      0,
      'ALL_ALLIES',
      { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 28 },
      'Эгида Войны',
      'Щит 24% HP и +ATK команде.',
      'Всем • Щит + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'l_zephyr_lord',
    name: 'Повелитель Ветра Аэон',
    role: 'Заливщик',
    passiveName: 'Сверхскорость',
    passiveHint: '+6 базовой скорости',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'VALKYR',
    color: '#fbbf24',
    baseHp: 3550,
    baseAtk: 310,
    baseDef: 230,
    baseSpd: 116,
    critRate: 38,
    critDmg: 85,
    acc: 50,
    res: 35,
    skills: makeStandardSkills(
      'Выпад с лечением.',
      '1 цель • Хил 12%',
      2.4,
      'Попутный Шторм',
      '+SPD всей команде на 2 хода.',
      'Всем • +SPD',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      'Разгон Бури',
      '+22% ход и +ATK команде.',
      'Всем • +22% ход + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 12 }
    )
  },
  {
    baseId: 'l_shadow_king',
    name: 'Владыка Тьмы Нокс',
    role: 'Нюкер / ДД',
    passiveName: 'Пожиратель Брони',
    passiveHint: '+20% урона по целям с -DEF',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#fbbf24',
    baseHp: 3400,
    baseAtk: 385,
    baseDef: 215,
    baseSpd: 107,
    critRate: 45,
    critDmg: 98,
    acc: 45,
    res: 30,
    skills: makeStandardSkills(
      'Тёмный разрез.',
      '1 цель',
      2.7,
      'Удар Бездны',
      'Мощный удар в одну цель.',
      '1 цель • Урон',
      4.15,
      'SINGLE_ENEMY',
      undefined,
      'Затмение',
      'AOE атака по всем врагам.',
      'AOE • Масс-урон',
      2.5,
      'ALL_ENEMIES',
      undefined
    )
  },

  // ================= МИФИЧЕСКИЕ (6 героев) — самые сильные характеристики =================
  {
    baseId: 'm_sovereign',
    name: 'Владыка Бездны Кайрос',
    role: 'Мифический ДД',
    passiveName: 'Абсолютный Разлом',
    passiveHint: '+30% урона по целям с -DEF',
    rarity: 'MYTHIC',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#f43f5e',
    baseHp: 4800,
    baseAtk: 520,
    baseDef: 310,
    baseSpd: 118,
    critRate: 55,
    critDmg: 125,
    acc: 70,
    res: 45,
    skills: makeStandardSkills(
      'Удар клинком Бездны.',
      '1 цель • Миф-ДД',
      3.2,
      'Кара Судьбы',
      'Сверхмощный удар в цель.',
      '1 цель • Взрыв',
      5.0,
      'SINGLE_ENEMY',
      undefined,
      'Катаклизм Бездны',
      'Сокрушительный AOE по всем врагам.',
      'AOE • Миф-урон',
      3.15,
      'ALL_ENEMIES',
      undefined
    )
  },
  {
    baseId: 'm_seraph_god',
    name: 'Серафим Восходящий',
    role: 'Мифический Саппорт',
    passiveName: 'Божественный Поток',
    passiveHint: 'Лечение и щиты +25%',
    rarity: 'MYTHIC',
    affinity: 'MAGIC',
    model: 'SERAPH',
    color: '#f43f5e',
    baseHp: 5300,
    baseAtk: 390,
    baseDef: 330,
    baseSpd: 122,
    critRate: 40,
    critDmg: 95,
    acc: 65,
    res: 60,
    skills: makeStandardSkills(
      'Светлый удар и лечение.',
      '1 цель • Хил 18%',
      2.8,
      'Небесное Исцеление',
      'Лечит команду на 28% HP и даёт +ATK.',
      'Всем • Хил + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false },
      'Звёздный Разгон',
      '+22% ход и +SPD всей команде.',
      'Всем • +22% ход + SPD',
      0,
      'ALL_ALLIES',
      { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false },
      { healPercent: 18 }
    )
  },
  {
    baseId: 'm_colossus',
    name: 'Колосс Судьбы Магнус',
    role: 'Мифический Разлом / Танк',
    passiveName: 'Несокрушимая Воля',
    passiveHint: '+20% к шансу дебаффов',
    rarity: 'MYTHIC',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#f43f5e',
    baseHp: 5400,
    baseAtk: 460,
    baseDef: 365,
    baseSpd: 112,
    critRate: 45,
    critDmg: 105,
    acc: 75,
    res: 50,
    skills: makeStandardSkills(
      'Удар молотом и срез хода.',
      '1 цель • -15% ход',
      2.9,
      'Крушение Твердынь',
      'AOE и -DEF всем врагам на 2 хода.',
      'AOE • -60% DEF',
      2.85,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 95, isDebuff: true },
      'Громовой Приговор',
      'Мощный удар и стан цели.',
      '1 цель • Стан',
      4.6,
      'SINGLE_ENEMY',
      { type: 'STUN', turns: 1, chance: 90, isDebuff: true },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'm_hydra_venom',
    name: 'Гидра Токсинов Вайпер',
    role: 'Мифический Ядовик',
    passiveName: 'Вечный Яд',
    passiveHint: 'Яды наносят +30% урона',
    rarity: 'MYTHIC',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#f43f5e',
    baseHp: 4700,
    baseAtk: 485,
    baseDef: 295,
    baseSpd: 116,
    critRate: 45,
    critDmg: 110,
    acc: 80,
    res: 45,
    skills: makeStandardSkills(
      'Смертельный укол с Ядом.',
      '1 цель • Яд 2х',
      2.85,
      'Ядовитый Катаклизм',
      'AOE атака и Яд всем врагам.',
      'AOE • Яд всем',
      2.75,
      'ALL_ENEMIES',
      { type: 'POISON', turns: 2, chance: 95, isDebuff: true },
      'Взрывная Склянка',
      'Сильный удар и Яд по цели.',
      '1 цель • Яд 2х',
      4.3,
      'SINGLE_ENEMY',
      { type: 'POISON', turns: 2, chance: 95, isDebuff: true },
      { applyEffect: { type: 'POISON', turns: 2, chance: 95, isDebuff: true } }
    )
  },
  {
    baseId: 'm_aegis_god',
    name: 'Страж Вечности Эгида',
    role: 'Мифический Щитовик',
    passiveName: 'Вечный Купол',
    passiveHint: 'Даёт себе щит при своём ходе',
    rarity: 'MYTHIC',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#f43f5e',
    baseHp: 5600,
    baseAtk: 385,
    baseDef: 375,
    baseSpd: 110,
    critRate: 38,
    critDmg: 95,
    acc: 60,
    res: 60,
    skills: makeStandardSkills(
      'Удар щитом и срез хода.',
      '1 цель • -15% ход',
      2.75,
      'Купол Бессмертия',
      'Щит 32% HP всей команде на 2 хода.',
      'Всем • Щит 32%',
      0,
      'ALL_ALLIES',
      { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 32 },
      'Стена Миров',
      'Щит 26% HP и +ATK команде.',
      'Всем • Щит + ATK',
      0,
      'ALL_ALLIES',
      { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 26 },
      { tmChange: -15 }
    )
  },
  {
    baseId: 'm_reaper_lord',
    name: 'Повелитель Жнецов Танатос',
    role: 'Мифический Контроллер',
    passiveName: 'Пожиратель Темпа',
    passiveHint: 'При крите +12% шкалы хода',
    rarity: 'MYTHIC',
    affinity: 'VOID',
    model: 'MORT',
    color: '#f43f5e',
    baseHp: 4900,
    baseAtk: 495,
    baseDef: 315,
    baseSpd: 119,
    critRate: 50,
    critDmg: 118,
    acc: 75,
    res: 50,
    skills: makeStandardSkills(
      'Взмах косы и срез хода.',
      '1 цель • -15% ход',
      3.0,
      'Раскол Душ',
      'AOE и -DEF всем врагам на 2 хода.',
      'AOE • -60% DEF',
      2.85,
      'ALL_ENEMIES',
      { type: 'DEF_DOWN', turns: 2, chance: 95, isDebuff: true },
      'Жатва Ужаса',
      'AOE атака с шансом стана.',
      'AOE • Стан',
      3.05,
      'ALL_ENEMIES',
      { type: 'STUN', turns: 1, chance: 88, isDebuff: true },
      { tmChange: -15 }
    )
  }
];

export function rollSummonByShard(
  shardType: ShardType,
  mythicPity = 0
): { template: HeroTemplate; nextMythicPity: number } {
  let targetRarity: Rarity = 'RARE';

  if (shardType === 'MYTHIC') {
    if (mythicPity >= 4) {
      targetRarity = 'MYTHIC';
    } else {
      targetRarity = Math.random() * 100 < 25 ? 'MYTHIC' : 'LEGENDARY';
    }
  } else if (shardType === 'VOID') {
    const r = Math.random() * 100;
    if (r < 5) targetRarity = 'MYTHIC';
    else if (r < 35) targetRarity = 'LEGENDARY';
    else targetRarity = 'EPIC';
  } else {
    const r = Math.random() * 100;
    if (r < 10) targetRarity = 'LEGENDARY';
    else if (r < 38) targetRarity = 'EPIC';
    else targetRarity = 'RARE';
  }

  const pool = HERO_CATALOG.filter((h) => h.rarity === targetRarity);
  const candidates = pool.length > 0 ? pool : HERO_CATALOG;
  const template = candidates[Math.floor(Math.random() * candidates.length)];

  const nextMythicPity =
    shardType === 'MYTHIC' ? (targetRarity === 'MYTHIC' ? 0 : mythicPity + 1) : mythicPity;

  return { template, nextMythicPity };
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

export function generateArtifact(stagePower = 1): Artifact {
  const slots: GearSlot[] = ['WEAPON', 'ARMOR', 'BOOTS', 'GLOVES'];
  const sets: GearSet[] = ['SPEED', 'CRIT_DMG', 'LIFESTEAL', 'ACCURACY'];
  const slot = slots[Math.floor(Math.random() * slots.length)];
  const set = sets[Math.floor(Math.random() * sets.length)];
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
  const lvlMult = 1 + (hero.level - 1) * 0.08 + (hero.rank - 3) * 0.14;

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
    spd: tpl.baseSpd + (hero.level - 1) * 2 + artSpd + speedSetBonus,
    critRate: Math.min(100, tpl.critRate + Math.floor((hero.level - 1) / 3) * 3),
    critDmg: tpl.critDmg + artCritDmg + critDmgSetBonus,
    acc: tpl.acc + (hero.level - 1) * 3 + artAcc + accSetBonus,
    res: tpl.res + (hero.level - 1) * 2
  };
}

export function buildBattleUnitFromOwned(
  hero: OwnedHero,
  artifacts: Artifact[],
  slotIndex: number
): BattleUnit {
  const s = getHeroFullStats(hero, artifacts);
  return {
    uid: `p_${hero.instanceId}_${slotIndex}`,
    heroInstanceId: hero.instanceId,
    autoPriority: hero.autoPriority || 'SMART',
    name: s.tpl.name,
    role: `${s.tpl.role} • Ур.${hero.level}`,
    passiveName: s.tpl.passiveName,
    passiveHint: s.tpl.passiveHint,
    lifestealPct: s.lifestealPct,
    team: 'PLAYER',
    affinity: s.tpl.affinity,
    model: s.tpl.model,
    color: s.tpl.color,
    maxHp: s.maxHp,
    currentHp: s.maxHp,
    shieldHp: 0,
    atk: s.atk,
    def: s.def,
    spd: s.spd,
    critRate: s.critRate,
    critDmg: s.critDmg,
    acc: s.acc,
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

export function calculateDamage(att: BattleUnit, def: BattleUnit, mult: number) {
  const rel = getAffinityRelation(att.affinity, def.affinity);
  const isWeak = rel === -1 && Math.random() < 0.35;

  const atkMult = att.effects.some((e) => e.type === 'ATK_UP') ? 1.5 : 1;
  const defMult = def.effects.some((e) => e.type === 'DEF_DOWN') ? 0.4 : 1;

  const effAtk = att.atk * atkMult;
  const effDef = def.def * defMult;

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

  if (att.heroInstanceId?.includes('kelvin') && def.effects.some((e) => e.type === 'DEF_DOWN')) {
    dmg *= 1.2;
  }

  return { damage: Math.max(1, Math.round(dmg)), isCrit, isWeak };
}

export function checkDebuffLanded(
  acc: number,
  res: number,
  baseChance: number,
  bonusChance = 0
): boolean {
  const rawChance = Math.min(100, baseChance + bonusChance);
  if (Math.random() * 100 > rawChance) return false;
  const chance = Math.max(5, Math.min(96, 82 + (acc - res) * 0.5));
  return Math.random() * 100 < chance;
}

export const createStarterRoster = (): OwnedHero[] => [
  { instanceId: 'h_r_guard', baseId: 'r_guard', level: 1, rank: 3, autoPriority: 'SMART' },
  { instanceId: 'h_r_acolyte', baseId: 'r_acolyte', level: 1, rank: 3, autoPriority: 'BUFF_FIRST' },
  { instanceId: 'h_r_herbalist', baseId: 'r_herbalist', level: 1, rank: 3, autoPriority: 'DEBUFF_FIRST' },
  { instanceId: 'h_borg', baseId: 'borg', level: 1, rank: 4, autoPriority: 'DEBUFF_FIRST' }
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

export const createCampaignEnemies = (stage: number): BattleUnit[] => {
  const hpMult = 1 + (stage - 1) * 0.22;
  const atkMult = 1 + (stage - 1) * 0.12;
  const spdBonus = (stage - 1) * 2;

  return [
    {
      uid: 'e1',
      name: 'Громила',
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
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Выпад', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9 },
        { id: 'ea2', name: 'Рев Бездны', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.6, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true } }
      ]
    },
    {
      uid: 'e2',
      name: 'Оракул',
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
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сгусток', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.75 },
        { id: 'ea2', name: 'Ритуал', effectHint: 'Всем • Хил + ATK', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 16, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
      ]
    },
    {
      uid: 'e3',
      name: 'Клинок',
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
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Укол', effectHint: '1 цель • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.8, applyEffect: { type: 'POISON', turns: 2, chance: 65, isDebuff: true } },
        { id: 'ea2', name: 'Вихрь', effectHint: 'AOE', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.65 }
      ]
    },
    {
      uid: 'e4',
      name: 'Исполин',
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

export const createDungeonBoss = (floor: number): BattleUnit[] => {
  const mult = 1 + (floor - 1) * 0.32;
  const isPoisonBoss = floor % 2 === 0;
  return [
    {
      uid: 'dg1',
      name: isPoisonBoss ? `Токсичный Страж ${floor}` : `Каменный Страж ${floor}`,
      role: 'Босс Подземелья',
      team: 'ENEMY',
      affinity: isPoisonBoss ? 'SPIRIT' : 'MAGIC',
      model: isPoisonBoss ? 'NIX' : 'BASTION',
      color: isPoisonBoss ? '#84cc16' : '#38bdf8',
      maxHp: Math.round(16000 * mult),
      currentHp: Math.round(16000 * mult),
      shieldHp: 0,
      atk: Math.round(220 * mult),
      def: 180 + (floor - 1) * 22,
      spd: 100 + (floor - 1) * 2,
      critRate: 25,
      critDmg: 70,
      acc: 35,
      res: 25 + (floor - 1) * 7,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: isPoisonBoss
        ? [
            { id: 'dga1', name: 'Ядовитый Выпад', effectHint: '1 цель • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.8, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } },
            { id: 'dga2', name: 'Споровый Всплеск', effectHint: 'AOE • Яд всем', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.7, applyEffect: { type: 'POISON', turns: 2, chance: 70, isDebuff: true } }
          ]
        : [
            { id: 'dga1', name: 'Удар Монумента', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.0 },
            { id: 'dga2', name: 'Волна Данжа', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.8, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } }
          ]
    }
  ];
};

export const createClanBossEnemies = (): BattleUnit[] => [
  {
    uid: 'cb1',
    name: 'Повелитель Бездны',
    role: 'Клановый Босс',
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

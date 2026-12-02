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
  // Рейдовые характеристики
  armorPen: number;   // % игнорирования защиты цели
  poisonPower: number; // % усиления урона от ядов
  bossBonus: number;   // % доп. урона по боссам
  controlAcc: number;  // доп. меткость для контроля/дебаффов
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
  armorPen: number;
  poisonPower: number;
  bossBonus: number;
  controlAcc: number;
  isBoss?: boolean;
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
    baseHp: 15500,
    baseAtk: 215,
    baseDef: 195,
    baseSpd: 100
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
    baseHp: 16500,
    baseAtk: 235,
    baseDef: 175,
    baseSpd: 103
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
    baseHp: 18500,
    baseAtk: 245,
    baseDef: 215,
    baseSpd: 99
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
    baseHp: 21000,
    baseAtk: 265,
    baseDef: 225,
    baseSpd: 106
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

interface HeroSpec {
  id: string;
  name: string;
  role: string;
  pName: string;
  pHint: string;
  rarity: Rarity;
  aff: Affinity;
  model: CharacterModel;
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

const buildHero = (s: HeroSpec): HeroTemplate => ({
  baseId: s.id,
  name: s.name,
  role: s.role,
  passiveName: s.pName,
  passiveHint: s.pHint,
  rarity: s.rarity,
  affinity: s.aff,
  model: s.model,
  color: RARITY_LABELS[s.rarity].color,
  baseHp: s.hp,
  baseAtk: s.atk,
  baseDef: s.def,
  baseSpd: s.spd,
  critRate: s.cr,
  critDmg: s.cd,
  acc: s.acc,
  res: s.res,
  armorPen: s.pen,
  poisonPower: s.pois,
  bossBonus: s.boss,
  controlAcc: s.ctrl,
  skills: sk(
    s.a1[0], s.a1[1], s.a1[2],
    s.a2[0], s.a2[1], s.a2[2], s.a2[3], s.a2[4], s.a2[5],
    s.a3[0], s.a3[1], s.a3[2], s.a3[3], s.a3[4], s.a3[5],
    s.ex
  )
});

const SPECS: HeroSpec[] = [
  // ================= РЕДКИЕ (20 героев) =================
  { id: 'r_guard', name: 'Рекрут Гард', role: 'Боец', pName: 'Выучка', pHint: '+5% крит', rarity: 'RARE', aff: 'FORCE', model: 'BORG', hp: 1750, atk: 130, def: 110, spd: 95, cr: 18, cd: 50, acc: 15, res: 15, pen: 5, pois: 0, boss: 5, ctrl: 5, a1: ['Удар клинком', '1 цель', 1.75], a2: ['Рассечение', 'Вешает -DEF', '1 цель • -DEF', 2.1, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 65, isDebuff: true }], a3: ['Боевой Напор', '+ATK команде', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_acolyte', name: 'Послушник Эйр', role: 'Лекарь', pName: 'Молитва', pHint: '+8% хил', rarity: 'RARE', aff: 'MAGIC', model: 'SERAPH', hp: 1900, atk: 115, def: 115, spd: 98, cr: 15, cd: 50, acc: 15, res: 20, pen: 0, pois: 0, boss: 5, ctrl: 5, a1: ['Разряд света', '1 цель', 1.6], a2: ['Исцеление', 'Хил 18% всем', 'Всем • Хил', 0, 'ALL_ALLIES', undefined], a3: ['Поток', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_herbalist', name: 'Травник Брим', role: 'Ядовик', pName: 'Споры', pHint: '+10% шанс яда', rarity: 'RARE', aff: 'SPIRIT', model: 'NIX', hp: 1650, atk: 145, def: 95, spd: 96, cr: 18, cd: 52, acc: 25, res: 15, pen: 0, pois: 10, boss: 8, ctrl: 8, a1: ['Склянка яда', '1 цель • Яд', 1.65], a2: ['Облако спор', 'Яд всем врагам', 'AOE • Яд', 1.4, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 65, isDebuff: true }], a3: ['Концентрат', 'Сильный яд в цель', '1 цель • Яд', 2.3, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 75, isDebuff: true }] },
  { id: 'r_scout', name: 'Следопыт Тарн', role: 'Контроллер', pName: 'Зоркость', pHint: '+10 меткости', rarity: 'RARE', aff: 'VOID', model: 'VEX', hp: 1700, atk: 150, def: 100, spd: 100, cr: 22, cd: 55, acc: 25, res: 15, pen: 5, pois: 0, boss: 5, ctrl: 12, a1: ['Быстрый выпад', '1 цель', 1.8], a2: ['Ослабление', 'Вешает -DEF', '1 цель • -DEF', 2.0, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true }], a3: ['Толчок', 'Шанс стана', '1 цель • Стан', 2.4, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 60, isDebuff: true }] },
  { id: 'r_bulwark', name: 'Стражник Дорн', role: 'Щитовик', pName: 'Стойка', pHint: '+8% DEF', rarity: 'RARE', aff: 'FORCE', model: 'BASTION', hp: 2050, atk: 120, def: 130, spd: 92, cr: 15, cd: 50, acc: 15, res: 20, pen: 5, pois: 0, boss: 8, ctrl: 5, a1: ['Удар щитом', '1 цель', 1.65], a2: ['Барьер', 'Щит 18% HP', 'Всем • Щит', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 18 }], a3: ['Укрепление', 'Щит 22% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 22 }] },
  { id: 'r_striker', name: 'Дуэлянт Кал', role: 'ДД', pName: 'Точность', pHint: '+10% крит. урон', rarity: 'RARE', aff: 'SPIRIT', model: 'KELVIN', hp: 1600, atk: 165, def: 95, spd: 99, cr: 25, cd: 60, acc: 15, res: 15, pen: 8, pois: 0, boss: 8, ctrl: 0, a1: ['Резкий выпад', '1 цель', 1.95], a2: ['Сильный удар', 'Урон по цели', '1 цель • Урон', 2.6, 'SINGLE_ENEMY', undefined], a3: ['Шквал', 'AOE урон', 'AOE • Урон', 1.65, 'ALL_ENEMIES', undefined] },
  { id: 'r_zephyr', name: 'Вестник Лир', role: 'Заливщик', pName: 'Лёгкий шаг', pHint: '+4 SPD', rarity: 'RARE', aff: 'MAGIC', model: 'VALKYR', hp: 1750, atk: 130, def: 105, spd: 103, cr: 18, cd: 52, acc: 15, res: 20, pen: 0, pois: 0, boss: 5, ctrl: 5, a1: ['Выпад ветра', '1 цель', 1.7], a2: ['Ветер', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Заряд', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_shade', name: 'Тень Морган', role: 'Контроллер', pName: 'Холод', pHint: '+10 меткости', rarity: 'RARE', aff: 'VOID', model: 'MORT', hp: 1700, atk: 155, def: 100, spd: 97, cr: 20, cd: 55, acc: 25, res: 15, pen: 5, pois: 0, boss: 5, ctrl: 12, a1: ['Взмах тени', '1 цель', 1.8], a2: ['Проклятие', 'Вешает -DEF', '1 цель • -DEF', 2.05, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true }], a3: ['Страх', 'AOE с шансом стана', 'AOE • Стан', 1.55, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 55, isDebuff: true }] },
  { id: 'r_crusher', name: 'Дробитель Гром', role: 'Разлом брони', pName: 'Молот', pHint: '+10% по -DEF', rarity: 'RARE', aff: 'FORCE', model: 'BORG', hp: 1900, atk: 145, def: 120, spd: 94, cr: 20, cd: 55, acc: 25, res: 15, pen: 10, pois: 0, boss: 8, ctrl: 8, a1: ['Удар молотом', '1 цель', 1.8], a2: ['Трещина', 'Вешает -DEF', '1 цель • -DEF', 2.15, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true }], a3: ['Сокрушение', 'Тяжёлый удар', '1 цель • Урон', 2.8, 'SINGLE_ENEMY', undefined] },
  { id: 'r_mender', name: 'Целитель Орион', role: 'Лекарь', pName: 'Свет', pHint: '+15 сопрот.', rarity: 'RARE', aff: 'MAGIC', model: 'SERAPH', hp: 1950, atk: 115, def: 115, spd: 97, cr: 15, cd: 50, acc: 15, res: 25, pen: 0, pois: 0, boss: 5, ctrl: 5, a1: ['Удар посохом', '1 цель', 1.6], a2: ['Волна света', 'Хил 18% всем', 'Всем • Хил', 0, 'ALL_ALLIES', undefined], a3: ['Благодать', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_archer', name: 'Стрелок Кир', role: 'ДД', pName: 'Глаз орла', pHint: '+6% крит', rarity: 'RARE', aff: 'SPIRIT', model: 'VEX', hp: 1620, atk: 160, def: 96, spd: 101, cr: 24, cd: 58, acc: 15, res: 15, pen: 6, pois: 0, boss: 8, ctrl: 0, a1: ['Точный выстрел', '1 цель', 1.9], a2: ['Пронзающий', 'Урон по цели', '1 цель • Урон', 2.55, 'SINGLE_ENEMY', undefined], a3: ['Ливень стрел', 'AOE урон', 'AOE • Урон', 1.6, 'ALL_ENEMIES', undefined] },
  { id: 'r_monk', name: 'Монах Лин', role: 'Боец', pName: 'Дзен', pHint: '+10 сопрот.', rarity: 'RARE', aff: 'FORCE', model: 'KELVIN', hp: 1800, atk: 140, def: 112, spd: 98, cr: 20, cd: 54, acc: 18, res: 22, pen: 6, pois: 0, boss: 6, ctrl: 6, a1: ['Удар кулаком', '1 цель', 1.8], a2: ['Точка уязвимости', 'Вешает -DEF', '1 цель • -DEF', 2.0, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 65, isDebuff: true }], a3: ['Ярость духа', '+ATK команде', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_witch', name: 'Знахарка Мира', role: 'Ядовик', pName: 'Отвар', pHint: '+8% урон ядов', rarity: 'RARE', aff: 'SPIRIT', model: 'NIX', hp: 1680, atk: 142, def: 98, spd: 96, cr: 18, cd: 52, acc: 24, res: 16, pen: 0, pois: 12, boss: 8, ctrl: 8, a1: ['Капля яда', '1 цель • Яд', 1.65], a2: ['Дым яда', 'Яд всем врагам', 'AOE • Яд', 1.45, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 65, isDebuff: true }], a3: ['Сильный яд', 'Яд в одну цель', '1 цель • Яд', 2.25, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 75, isDebuff: true }] },
  { id: 'r_warden_s', name: 'Часовой Брам', role: 'Щитовик', pName: 'Дозор', pHint: '+8% щит', rarity: 'RARE', aff: 'FORCE', model: 'BASTION', hp: 2000, atk: 118, def: 125, spd: 93, cr: 15, cd: 50, acc: 15, res: 20, pen: 4, pois: 0, boss: 8, ctrl: 5, a1: ['Толчок', '1 цель', 1.65], a2: ['Покров', 'Щит 18% HP', 'Всем • Щит', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 18 }], a3: ['Сплочение', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }] },
  { id: 'r_runner', name: 'Гонец Свифт', role: 'Заливщик', pName: 'Рывок', pHint: '+5 SPD', rarity: 'RARE', aff: 'MAGIC', model: 'VALKYR', hp: 1720, atk: 128, def: 102, spd: 104, cr: 18, cd: 52, acc: 15, res: 18, pen: 0, pois: 0, boss: 5, ctrl: 5, a1: ['Быстрый тычок', '1 цель', 1.7], a2: ['Разгон', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Воодушевление', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_hexer', name: 'Колдун Вейл', role: 'Контроллер', pName: 'Порча', pHint: '+10 меткости', rarity: 'RARE', aff: 'VOID', model: 'MORT', hp: 1690, atk: 152, def: 98, spd: 98, cr: 20, cd: 54, acc: 25, res: 15, pen: 5, pois: 0, boss: 6, ctrl: 12, a1: ['Тёмный луч', '1 цель', 1.75], a2: ['Ослабление брони', 'Вешает -DEF', '1 цель • -DEF', 2.0, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 70, isDebuff: true }], a3: ['Оцепенение', 'AOE с шансом стана', 'AOE • Стан', 1.5, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 55, isDebuff: true }] },
  { id: 'r_squire', name: 'Оруженосец Рок', role: 'Разлом брони', pName: 'Навык', pHint: '+8% пробой', rarity: 'RARE', aff: 'FORCE', model: 'BORG', hp: 1850, atk: 142, def: 116, spd: 95, cr: 20, cd: 54, acc: 22, res: 15, pen: 8, pois: 0, boss: 7, ctrl: 7, a1: ['Удар булавой', '1 цель', 1.75], a2: ['Надлом', 'Вешает -DEF', '1 цель • -DEF', 2.1, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 72, isDebuff: true }], a3: ['Сильный выпад', 'Урон по цели', '1 цель • Урон', 2.7, 'SINGLE_ENEMY', undefined] },
  { id: 'r_cleric', name: 'Капеллан Сол', role: 'Лекарь', pName: 'Обет', pHint: '+8% хил', rarity: 'RARE', aff: 'MAGIC', model: 'SERAPH', hp: 1920, atk: 116, def: 114, spd: 97, cr: 15, cd: 50, acc: 15, res: 22, pen: 0, pois: 0, boss: 5, ctrl: 5, a1: ['Удар жезлом', '1 цель', 1.6], a2: ['Светлый пульс', 'Хил 18% всем', 'Всем • Хил', 0, 'ALL_ALLIES', undefined], a3: ['Попутный ритм', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'r_fang', name: 'Клык Сэв', role: 'ДД', pName: 'Острота', pHint: '+10% крит. урон', rarity: 'RARE', aff: 'SPIRIT', model: 'KELVIN', hp: 1610, atk: 162, def: 95, spd: 100, cr: 25, cd: 60, acc: 15, res: 15, pen: 7, pois: 0, boss: 8, ctrl: 0, a1: ['Удар лезвием', '1 цель', 1.9], a2: ['Казнь', 'Урон по цели', '1 цель • Урон', 2.65, 'SINGLE_ENEMY', undefined], a3: ['Буря лезвий', 'AOE урон', 'AOE • Урон', 1.65, 'ALL_ENEMIES', undefined] },
  { id: 'r_bastion_s', name: 'Оплот Гард', role: 'Щитовик', pName: 'Защита', pHint: '+15 сопрот.', rarity: 'RARE', aff: 'FORCE', model: 'BASTION', hp: 2020, atk: 118, def: 128, spd: 93, cr: 15, cd: 50, acc: 15, res: 25, pen: 4, pois: 0, boss: 8, ctrl: 5, a1: ['Удар панцирем', '1 цель', 1.65], a2: ['Купол', 'Щит 18% HP', 'Всем • Щит', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 18 }], a3: ['Стена', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }] },

  // ================= ЭПИЧЕСКИЕ (20 героев) =================
  { id: 'borg', name: 'Борг Железный', role: 'Разлом брони', pName: 'Тяжёлый шаг', pHint: '+15% шанс дебаффов', rarity: 'EPIC', aff: 'FORCE', model: 'BORG', hp: 2850, atk: 215, def: 185, spd: 102, cr: 28, cd: 65, acc: 40, res: 25, pen: 15, pois: 0, boss: 14, ctrl: 15, a1: ['Удар молотом и срез хода', '1 цель • -15% ход', 2.1], a2: ['Раскол Плит', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.15, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true }], a3: ['Оглушающий Гром', 'Урон и стан', '1 цель • Стан', 3.3, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 80, isDebuff: true }], ex: { tmChange: -15 } },
  { id: 'seraph', name: 'Серафим', role: 'Лекарь', pName: 'Светлый покров', pHint: '+15% хил', rarity: 'EPIC', aff: 'MAGIC', model: 'SERAPH', hp: 3050, atk: 180, def: 175, spd: 106, cr: 22, cd: 60, acc: 30, res: 35, pen: 5, pois: 0, boss: 12, ctrl: 10, a1: ['Удар и хил раненого', '1 цель • Хил 12%', 1.95], a2: ['Волна Исцеления', 'Хил 20% + ATK', 'Всем • Хил+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Ритм Потока', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 12 } },
  { id: 'nix', name: 'Никс', role: 'Подрывник ядов', pName: 'Детонация', pHint: 'Взрывает яды', rarity: 'EPIC', aff: 'SPIRIT', model: 'NIX', hp: 2550, atk: 245, def: 150, spd: 103, cr: 28, cd: 68, acc: 45, res: 20, pen: 8, pois: 18, boss: 16, ctrl: 12, a1: ['Удар с Ядом', '1 цель • Яд', 2.0], a2: ['Взрыв Реагента', 'Взрывает яды цели', '1 цель • Взрыв', 2.45, 'SINGLE_ENEMY', undefined], a3: ['Туман Алхимии', 'AOE и Яд всем', 'AOE • Яд', 1.85, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 80, isDebuff: true }], ex: { applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true }, detonatePoisons: true } },
  { id: 'bastion', name: 'Бастион', role: 'Щитовик', pName: 'Каменный оплот', pHint: 'Щит при своём ходе', rarity: 'EPIC', aff: 'FORCE', model: 'BASTION', hp: 3250, atk: 185, def: 210, spd: 97, cr: 20, cd: 58, acc: 30, res: 35, pen: 10, pois: 0, boss: 15, ctrl: 10, a1: ['Удар щитом и срез хода', '1 цель • -15% ход', 2.0], a2: ['Купол Крепости', 'Щит 24% HP всем', 'Всем • Щит 24%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 }], a3: ['Стена Боя', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }], ex: { tmChange: -15 } },
  { id: 'e_vanguard', name: 'Авангард Грей', role: 'Боец', pName: 'Натиск', pHint: '+12% крит', rarity: 'EPIC', aff: 'FORCE', model: 'BORG', hp: 2800, atk: 230, def: 175, spd: 104, cr: 34, cd: 70, acc: 35, res: 25, pen: 14, pois: 0, boss: 14, ctrl: 10, a1: ['Выпад клинком', '1 цель', 2.15], a2: ['Прорыв Строя', 'Удар и -DEF', '1 цель • -DEF', 2.85, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true }], a3: ['Ураганный Удар', 'AOE урон', 'AOE • Урон', 2.1, 'ALL_ENEMIES', undefined] },
  { id: 'e_viper', name: 'Гадюка Сильвия', role: 'Ядовик', pName: 'Смертельный яд', pHint: '+15% урон ядов', rarity: 'EPIC', aff: 'SPIRIT', model: 'VEX', hp: 2500, atk: 250, def: 145, spd: 105, cr: 30, cd: 70, acc: 50, res: 20, pen: 8, pois: 16, boss: 15, ctrl: 12, a1: ['Быстрый укол', '1 цель • Яд', 2.05], a2: ['Ядовитый Веер', 'AOE и Яд всем', 'AOE • Яд', 1.9, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 80, isDebuff: true }], a3: ['Укус Кобры', 'Сильный яд в цель', '1 цель • Яд', 3.1, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 85, isDebuff: true }] },
  { id: 'e_warden', name: 'Страж Рун Маркус', role: 'Контроллер', pName: 'Печать', pHint: '+15 меткости контроля', rarity: 'EPIC', aff: 'VOID', model: 'MORT', hp: 2700, atk: 235, def: 170, spd: 103, cr: 28, cd: 68, acc: 45, res: 25, pen: 10, pois: 0, boss: 12, ctrl: 18, a1: ['Удар и срез хода', '1 цель • -15% ход', 2.0], a2: ['Разлом Защиты', 'AOE и -DEF', 'AOE • -DEF', 2.0, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true }], a3: ['Шок Рун', 'AOE с шансом стана', 'AOE • Стан', 2.15, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 70, isDebuff: true }], ex: { tmChange: -15 } },
  { id: 'e_oracle', name: 'Ведунья Астра', role: 'Заливщик', pName: 'Поток маны', pHint: '+5 SPD', rarity: 'EPIC', aff: 'MAGIC', model: 'SERAPH', hp: 2750, atk: 195, def: 165, spd: 108, cr: 25, cd: 62, acc: 35, res: 30, pen: 6, pois: 0, boss: 12, ctrl: 10, a1: ['Удар и хил', '1 цель • Хил 10%', 1.9], a2: ['Ускорение', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Волна Духа', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 10 } },
  { id: 'e_reaper', name: 'Клинок Тьмы Рен', role: 'ДД', pName: 'Жажда крови', pHint: '+15% крит. урон', rarity: 'EPIC', aff: 'VOID', model: 'KELVIN', hp: 2450, atk: 265, def: 145, spd: 102, cr: 35, cd: 75, acc: 25, res: 20, pen: 15, pois: 0, boss: 16, ctrl: 5, a1: ['Стремительный удар', '1 цель', 2.25], a2: ['Тёмный Выпад', 'Сильный удар', '1 цель • Урон', 3.35, 'SINGLE_ENEMY', undefined], a3: ['Вихрь Клинков', 'AOE урон', 'AOE • Урон', 2.2, 'ALL_ENEMIES', undefined] },
  { id: 'e_aegis', name: 'Хранитель Торн', role: 'Щитовик', pName: 'Оплот', pHint: '+20 сопрот.', rarity: 'EPIC', aff: 'FORCE', model: 'BASTION', hp: 3150, atk: 180, def: 205, spd: 98, cr: 20, cd: 58, acc: 30, res: 40, pen: 10, pois: 0, boss: 15, ctrl: 10, a1: ['Удар щитом', '1 цель', 1.95], a2: ['Сфера Защиты', 'Щит 24% HP всем', 'Всем • Щит 24%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 }], a3: ['Крепкий Строй', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }] },
  { id: 'e_paladin', name: 'Паладин Дарион', role: 'Боец', pName: 'Светлый меч', pHint: '+12% по боссам', rarity: 'EPIC', aff: 'FORCE', model: 'BORG', hp: 2900, atk: 225, def: 185, spd: 101, cr: 28, cd: 66, acc: 35, res: 28, pen: 14, pois: 0, boss: 16, ctrl: 10, a1: ['Удар клинком', '1 цель', 2.1], a2: ['Карающий Удар', 'Урон и -DEF', '1 цель • -DEF', 2.8, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true }], a3: ['Праведный Гнев', 'AOE урон', 'AOE • Урон', 2.05, 'ALL_ENEMIES', undefined] },
  { id: 'e_alchemist', name: 'Алхимик Зел', role: 'Ядовик', pName: 'Реактив', pHint: '+14% урон ядов', rarity: 'EPIC', aff: 'SPIRIT', model: 'NIX', hp: 2520, atk: 242, def: 148, spd: 104, cr: 28, cd: 68, acc: 48, res: 22, pen: 8, pois: 15, boss: 15, ctrl: 12, a1: ['Бросок колбы', '1 цель • Яд', 2.0], a2: ['Кислотный Дождь', 'AOE и Яд всем', 'AOE • Яд', 1.85, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 78, isDebuff: true }], a3: ['Токсичный Выброс', 'Сильный яд в цель', '1 цель • Яд', 3.0, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 85, isDebuff: true }] },
  { id: 'e_chanter', name: 'Певец Бури Эл', role: 'Заливщик', pName: 'Ритм', pHint: '+6 SPD', rarity: 'EPIC', aff: 'MAGIC', model: 'VALKYR', hp: 2780, atk: 192, def: 168, spd: 109, cr: 25, cd: 62, acc: 35, res: 30, pen: 6, pois: 0, boss: 12, ctrl: 10, a1: ['Выпад клинка', '1 цель', 1.95], a2: ['Попутный Ветер', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Гимн Битвы', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'e_sentinel', name: 'Страж Тени Век', role: 'Контроллер', pName: 'Оковы', pHint: '+15 меткости контроля', rarity: 'EPIC', aff: 'VOID', model: 'MORT', hp: 2680, atk: 232, def: 168, spd: 102, cr: 28, cd: 68, acc: 46, res: 25, pen: 10, pois: 0, boss: 12, ctrl: 18, a1: ['Взмах косы', '1 цель', 2.0], a2: ['Ослабление', 'AOE и -DEF', 'AOE • -DEF', 2.0, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 78, isDebuff: true }], a3: ['Паралич', 'AOE с шансом стана', 'AOE • Стан', 2.1, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 70, isDebuff: true }] },
  { id: 'e_duelist', name: 'Клинок Зари Кай', role: 'ДД', pName: 'Прорыв', pHint: '+14% пробой', rarity: 'EPIC', aff: 'SPIRIT', model: 'KELVIN', hp: 2480, atk: 260, def: 146, spd: 104, cr: 34, cd: 74, acc: 25, res: 20, pen: 14, pois: 0, boss: 15, ctrl: 5, a1: ['Быстрый разрез', '1 цель', 2.2], a2: ['Смертельный Выпад', 'Сильный удар', '1 цель • Урон', 3.3, 'SINGLE_ENEMY', undefined], a3: ['Буря Клинков', 'AOE урон', 'AOE • Урон', 2.15, 'ALL_ENEMIES', undefined] },
  { id: 'e_priestess', name: 'Жрица Луны Луна', role: 'Лекарь', pName: 'Лунный свет', pHint: '+14% хил', rarity: 'EPIC', aff: 'MAGIC', model: 'SERAPH', hp: 3000, atk: 182, def: 174, spd: 105, cr: 22, cd: 60, acc: 30, res: 36, pen: 5, pois: 0, boss: 12, ctrl: 10, a1: ['Светлый удар', '1 цель', 1.9], a2: ['Лунная Волна', 'Хил 20% + ATK', 'Всем • Хил+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Прилив', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }] },
  { id: 'e_goliath', name: 'Голиаф Брут', role: 'Щитовик', pName: 'Камень', pHint: '+12% по боссам', rarity: 'EPIC', aff: 'FORCE', model: 'BASTION', hp: 3200, atk: 184, def: 208, spd: 96, cr: 20, cd: 58, acc: 30, res: 35, pen: 10, pois: 0, boss: 15, ctrl: 10, a1: ['Удар щитом', '1 цель', 1.95], a2: ['Броня Голиафа', 'Щит 24% HP всем', 'Всем • Щит 24%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 }], a3: ['Несломимость', 'Щит 20% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }] },
  { id: 'e_stalker', name: 'Охотник Тьмы Фен', role: 'Контроллер', pName: 'Засада', pHint: '+14 меткости контроля', rarity: 'EPIC', aff: 'VOID', model: 'VEX', hp: 2620, atk: 238, def: 162, spd: 105, cr: 30, cd: 70, acc: 45, res: 22, pen: 12, pois: 0, boss: 13, ctrl: 16, a1: ['Выпад клинком', '1 цель', 2.05], a2: ['Ослабление цели', 'Вешает -DEF', '1 цель • -DEF', 2.75, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true }], a3: ['Оглушающий Бросок', 'Шанс стана', '1 цель • Стан', 3.15, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 75, isDebuff: true }] },
  { id: 'e_berserker', name: 'Берсерк Ульф', role: 'Боец', pName: 'Ярость', pHint: '+14% пробой', rarity: 'EPIC', aff: 'FORCE', model: 'BORG', hp: 2820, atk: 235, def: 172, spd: 103, cr: 34, cd: 72, acc: 32, res: 24, pen: 14, pois: 0, boss: 15, ctrl: 8, a1: ['Яростный удар', '1 цель', 2.15], a2: ['Раскол', 'Вешает -DEF', '1 цель • -DEF', 2.8, 'SINGLE_ENEMY', { type: 'DEF_DOWN', turns: 2, chance: 78, isDebuff: true }], a3: ['Кровавая Буря', 'AOE урон', 'AOE • Урон', 2.1, 'ALL_ENEMIES', undefined] },
  { id: 'e_mycologist', name: 'Миколог Спор', role: 'Ядовик', pName: 'Спороносец', pHint: '+15% урон ядов', rarity: 'EPIC', aff: 'SPIRIT', model: 'NIX', hp: 2540, atk: 246, def: 148, spd: 102, cr: 28, cd: 68, acc: 48, res: 20, pen: 8, pois: 16, boss: 15, ctrl: 12, a1: ['Токсичный укол', '1 цель • Яд', 2.0], a2: ['Облако Яда', 'AOE и Яд всем', 'AOE • Яд', 1.85, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 80, isDebuff: true }], a3: ['Смертельная Доза', 'Сильный яд в цель', '1 цель • Яд', 3.05, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 85, isDebuff: true }] },

  // ================= ЛЕГЕНДАРНЫЕ (16 героев) =================
  { id: 'valkyr', name: 'Валькир', role: 'Заливщик', pName: 'Крыло ветра', pHint: '+10% ход союзнику', rarity: 'LEGENDARY', aff: 'MAGIC', model: 'VALKYR', hp: 3650, atk: 295, def: 235, spd: 115, cr: 35, cd: 80, acc: 45, res: 35, pen: 14, pois: 0, boss: 22, ctrl: 18, a1: ['Выпад копьём и хил', '1 цель • Хил 14%', 2.45], a2: ['Попутный Вихрь', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Горн Штурма', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 14 } },
  { id: 'vex', name: 'Векс', role: 'Ядовик', pName: 'Токсин в крови', pHint: '+25% яды по -DEF', rarity: 'LEGENDARY', aff: 'SPIRIT', model: 'VEX', hp: 3350, atk: 355, def: 205, spd: 108, cr: 38, cd: 85, acc: 65, res: 25, pen: 16, pois: 25, boss: 25, ctrl: 20, a1: ['Порез с Ядом', '1 цель • Яд', 2.4], a2: ['Тёмный Шлейф', 'AOE и Яд всем', 'AOE • Яд', 2.25, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 88, isDebuff: true }], a3: ['Тройной Укол', 'Сильный яд в цель', '1 цель • Яд', 3.85, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 90, isDebuff: true }] },
  { id: 'kelvin', name: 'Кельвин', role: 'Нюкер / ДД', pName: 'Тёмный резонанс', pHint: '+20% по -DEF', rarity: 'LEGENDARY', aff: 'VOID', model: 'KELVIN', hp: 3300, atk: 395, def: 210, spd: 105, cr: 48, cd: 100, acc: 35, res: 25, pen: 22, pois: 0, boss: 28, ctrl: 10, a1: ['Кромсающий удар', '1 цель • ДД', 2.75], a2: ['Казнь Бездны', 'Взрывной удар', '1 цель • Взрыв', 4.25, 'SINGLE_ENEMY', undefined], a3: ['Буря Клинков', 'Масс-урон всем', 'AOE • Масс-урон', 2.55, 'ALL_ENEMIES', undefined] },
  { id: 'mort', name: 'Морт', role: 'Контроллер / ДД', pName: 'Жнец темпа', pHint: '+10% ход при крите', rarity: 'LEGENDARY', aff: 'VOID', model: 'MORT', hp: 3500, atk: 360, def: 225, spd: 109, cr: 40, cd: 90, acc: 60, res: 30, pen: 18, pois: 0, boss: 24, ctrl: 26, a1: ['Взмах косы и срез', '1 цель • -15% ход', 2.5], a2: ['Проклятие Брони', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.35, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 88, isDebuff: true }], a3: ['Волна Ужаса', 'AOE и стан', 'AOE • Стан', 2.6, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 80, isDebuff: true }], ex: { tmChange: -15 } },
  { id: 'l_titan', name: 'Титан Краг', role: 'Разлом брони', pName: 'Сейсмика', pHint: '+15% по -DEF', rarity: 'LEGENDARY', aff: 'FORCE', model: 'BORG', hp: 3900, atk: 335, def: 270, spd: 101, cr: 35, cd: 82, acc: 55, res: 35, pen: 20, pois: 0, boss: 25, ctrl: 22, a1: ['Удар молотом', '1 цель', 2.5], a2: ['Раскол Горы', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.35, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 90, isDebuff: true }], a3: ['Сокрушение Титана', 'Удар и стан', '1 цель • Стан', 4.0, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 85, isDebuff: true }] },
  { id: 'l_archon', name: 'Архонт Люмен', role: 'Лекарь', pName: 'Сияние жизни', pHint: '+20% хил', rarity: 'LEGENDARY', aff: 'MAGIC', model: 'SERAPH', hp: 4100, atk: 275, def: 245, spd: 110, cr: 30, cd: 75, acc: 45, res: 45, pen: 12, pois: 0, boss: 22, ctrl: 16, a1: ['Удар и хил 15%', '1 цель • Хил 15%', 2.3], a2: ['Благодать Света', 'Хил 24% + ATK', 'Всем • Хил+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Аура Потока', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 15 } },
  { id: 'l_basilisk', name: 'Василиск Зорг', role: 'Ядовик', pName: 'Токсин', pHint: '+22% урон ядов', rarity: 'LEGENDARY', aff: 'SPIRIT', model: 'NIX', hp: 3450, atk: 350, def: 215, spd: 106, cr: 35, cd: 82, acc: 65, res: 30, pen: 15, pois: 22, boss: 24, ctrl: 18, a1: ['Удар с Ядом', '1 цель • Яд', 2.4], a2: ['Ядовитая Буря', 'AOE и Яд всем', 'AOE • Яд', 2.25, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 88, isDebuff: true }], a3: ['Парализующий Укус', 'Сильный яд в цель', '1 цель • Яд', 3.7, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 90, isDebuff: true }] },
  { id: 'l_citadel', name: 'Цитадель Брон', role: 'Щитовик', pName: 'Непробиваемый', pHint: 'Щит при ходе', rarity: 'LEGENDARY', aff: 'FORCE', model: 'BASTION', hp: 4300, atk: 270, def: 285, spd: 100, cr: 28, cd: 72, acc: 45, res: 45, pen: 15, pois: 0, boss: 24, ctrl: 16, a1: ['Удар щитом и срез', '1 цель • -15% ход', 2.35], a2: ['Бастион Света', 'Щит 28% HP всем', 'Всем • Щит 28%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 28 }], a3: ['Эгида Войны', 'Щит 24% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 24 }], ex: { tmChange: -15 } },
  { id: 'l_zephyr_lord', name: 'Повелитель Ветра Аэон', role: 'Заливщик', pName: 'Сверхскорость', pHint: '+6 SPD', rarity: 'LEGENDARY', aff: 'MAGIC', model: 'VALKYR', hp: 3550, atk: 310, def: 230, spd: 116, cr: 38, cd: 85, acc: 50, res: 35, pen: 15, pois: 0, boss: 22, ctrl: 18, a1: ['Выпад и хил 12%', '1 цель • Хил 12%', 2.4], a2: ['Попутный Шторм', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Разгон Бури', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 12 } },
  { id: 'l_shadow_king', name: 'Владыка Тьмы Нокс', role: 'Нюкер / ДД', pName: 'Пожиратель', pHint: '+20% по -DEF', rarity: 'LEGENDARY', aff: 'VOID', model: 'KELVIN', hp: 3400, atk: 385, def: 215, spd: 107, cr: 45, cd: 98, acc: 45, res: 30, pen: 21, pois: 0, boss: 27, ctrl: 12, a1: ['Тёмный разрез', '1 цель', 2.7], a2: ['Удар Бездны', 'Мощный удар', '1 цель • Урон', 4.15, 'SINGLE_ENEMY', undefined], a3: ['Затмение', 'Масс-урон всем', 'AOE • Масс-урон', 2.5, 'ALL_ENEMIES', undefined] },
  { id: 'l_ignis', name: 'Пиромант Игнис', role: 'ДД', pName: 'Пламя', pHint: '+22% по боссам', rarity: 'LEGENDARY', aff: 'FORCE', model: 'KELVIN', hp: 3380, atk: 378, def: 212, spd: 106, cr: 44, cd: 96, acc: 40, res: 28, pen: 20, pois: 0, boss: 26, ctrl: 10, a1: ['Огненный выпад', '1 цель', 2.65], a2: ['Вспышка Ярости', 'Сильный удар', '1 цель • Урон', 4.05, 'SINGLE_ENEMY', undefined], a3: ['Метеоритный Шторм', 'Масс-урон всем', 'AOE • Масс-урон', 2.5, 'ALL_ENEMIES', undefined] },
  { id: 'l_sylph', name: 'Сильфа Лиара', role: 'Заливщик', pName: 'Бриз', pHint: '+10% ход союзнику', rarity: 'LEGENDARY', aff: 'MAGIC', model: 'VALKYR', hp: 3600, atk: 292, def: 232, spd: 115, cr: 36, cd: 82, acc: 48, res: 36, pen: 14, pois: 0, boss: 22, ctrl: 18, a1: ['Выпад и хил 12%', '1 цель • Хил 12%', 2.35], a2: ['Попутный Поток', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Шквал Темпа', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 12 } },
  { id: 'l_cobra_king', name: 'Король Змей Висп', role: 'Ядовик', pName: 'Отрава', pHint: '+24% урон ядов', rarity: 'LEGENDARY', aff: 'SPIRIT', model: 'NIX', hp: 3420, atk: 352, def: 210, spd: 107, cr: 36, cd: 84, acc: 65, res: 28, pen: 15, pois: 24, boss: 25, ctrl: 20, a1: ['Укус с Ядом', '1 цель • Яд', 2.4], a2: ['Ядовитый Шлейф', 'AOE и Яд всем', 'AOE • Яд', 2.25, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 88, isDebuff: true }], a3: ['Смертельный Яд', 'Сильный яд в цель', '1 цель • Яд', 3.75, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 90, isDebuff: true }] },
  { id: 'l_dreadnought', name: 'Дредноут Кор', role: 'Разлом брони', pName: 'Таран', pHint: '+20% пробой', rarity: 'LEGENDARY', aff: 'FORCE', model: 'BORG', hp: 3950, atk: 332, def: 272, spd: 100, cr: 35, cd: 80, acc: 55, res: 35, pen: 20, pois: 0, boss: 25, ctrl: 20, a1: ['Удар тараном', '1 цель', 2.45], a2: ['Раскол Брони', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.35, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 88, isDebuff: true }], a3: ['Гром Битвы', 'Удар и стан', '1 цель • Стан', 3.9, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 85, isDebuff: true }] },
  { id: 'l_seraph_dawn', name: 'Вестник Зари Аврора', role: 'Лекарь', pName: 'Рассвет', pHint: '+20% хил', rarity: 'LEGENDARY', aff: 'MAGIC', model: 'SERAPH', hp: 4050, atk: 278, def: 242, spd: 110, cr: 30, cd: 76, acc: 45, res: 45, pen: 12, pois: 0, boss: 22, ctrl: 16, a1: ['Удар и хил 14%', '1 цель • Хил 14%', 2.3], a2: ['Свет Зари', 'Хил 24% + ATK', 'Всем • Хил+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Поток Света', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 14 } },
  { id: 'l_phantom', name: 'Фантом Драк', role: 'Контроллер / ДД', pName: 'Призрак', pHint: '+24 меткости контроля', rarity: 'LEGENDARY', aff: 'VOID', model: 'MORT', hp: 3480, atk: 362, def: 220, spd: 109, cr: 40, cd: 90, acc: 62, res: 30, pen: 18, pois: 0, boss: 24, ctrl: 24, a1: ['Удар и срез хода', '1 цель • -15% ход', 2.5], a2: ['Проклятие Тьмы', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.35, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 88, isDebuff: true }], a3: ['Кошмар', 'AOE и стан', 'AOE • Стан', 2.55, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 80, isDebuff: true }] },

  // ================= МИФИЧЕСКИЕ (10 героев) =================
  { id: 'm_sovereign', name: 'Владыка Бездны Кайрос', role: 'Мифический ДД', pName: 'Абсолютный разлом', pHint: '+30% по -DEF', rarity: 'MYTHIC', aff: 'VOID', model: 'KELVIN', hp: 4800, atk: 520, def: 310, spd: 118, cr: 55, cd: 125, acc: 70, res: 45, pen: 30, pois: 0, boss: 38, ctrl: 25, a1: ['Кара Бездны', '1 цель • Миф-ДД', 3.2], a2: ['Приговор Судьбы', 'Взрывной удар', '1 цель • Взрыв', 5.0, 'SINGLE_ENEMY', undefined], a3: ['Катаклизм Бездны', 'Сокрушительный AOE', 'AOE • Миф-урон', 3.15, 'ALL_ENEMIES', undefined] },
  { id: 'm_seraph_god', name: 'Серафим Восходящий', role: 'Мифический Саппорт', pName: 'Божественный поток', pHint: '+25% хил и щиты', rarity: 'MYTHIC', aff: 'MAGIC', model: 'SERAPH', hp: 5300, atk: 390, def: 330, spd: 122, cr: 40, cd: 95, acc: 65, res: 60, pen: 18, pois: 0, boss: 32, ctrl: 28, a1: ['Светлый удар и хил', '1 цель • Хил 18%', 2.8], a2: ['Небесное Исцеление', 'Хил 28% + ATK', 'Всем • Хил+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Звёздный Разгон', '+22% ход + SPD', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 18 } },
  { id: 'm_colossus', name: 'Колосс Судьбы Магнус', role: 'Мифический Разлом / Танк', pName: 'Несокрушимость', pHint: '+20% дебаффы', rarity: 'MYTHIC', aff: 'FORCE', model: 'BORG', hp: 5400, atk: 460, def: 365, spd: 112, cr: 45, cd: 105, acc: 75, res: 50, pen: 28, pois: 0, boss: 35, ctrl: 32, a1: ['Молот и срез хода', '1 цель • -15% ход', 2.9], a2: ['Крушение Твердынь', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.85, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 95, isDebuff: true }], a3: ['Громовой Приговор', 'Удар и стан', '1 цель • Стан', 4.6, 'SINGLE_ENEMY', { type: 'STUN', turns: 1, chance: 90, isDebuff: true }], ex: { tmChange: -15 } },
  { id: 'm_hydra_venom', name: 'Гидра Токсинов Вайпер', role: 'Мифический Ядовик', pName: 'Вечный яд', pHint: '+30% урон ядов', rarity: 'MYTHIC', aff: 'SPIRIT', model: 'NIX', hp: 4700, atk: 485, def: 295, spd: 116, cr: 45, cd: 110, acc: 80, res: 45, pen: 22, pois: 35, boss: 36, ctrl: 28, a1: ['Смертельный укол', '1 цель • Яд', 2.85], a2: ['Ядовитый Катаклизм', 'AOE и Яд всем', 'AOE • Яд', 2.75, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 95, isDebuff: true }], a3: ['Взрывная Склянка', 'Сильный яд в цель', '1 цель • Яд', 4.3, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 95, isDebuff: true }] },
  { id: 'm_aegis_god', name: 'Страж Вечности Эгида', role: 'Мифический Щитовик', pName: 'Вечный купол', pHint: 'Щит при своём ходе', rarity: 'MYTHIC', aff: 'FORCE', model: 'BASTION', hp: 5600, atk: 385, def: 375, spd: 110, cr: 38, cd: 95, acc: 60, res: 60, pen: 22, pois: 0, boss: 34, ctrl: 25, a1: ['Щит и срез хода', '1 цель • -15% ход', 2.75], a2: ['Купол Бессмертия', 'Щит 32% HP всем', 'Всем • Щит 32%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 32 }], a3: ['Стена Миров', 'Щит 26% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 26 }], ex: { tmChange: -15 } },
  { id: 'm_reaper_lord', name: 'Повелитель Жнецов Танатос', role: 'Мифический Контроллер', pName: 'Пожиратель темпа', pHint: '+12% ход при крите', rarity: 'MYTHIC', aff: 'VOID', model: 'MORT', hp: 4900, atk: 495, def: 315, spd: 119, cr: 50, cd: 118, acc: 75, res: 50, pen: 26, pois: 0, boss: 36, ctrl: 35, a1: ['Взмах косы и срез', '1 цель • -15% ход', 3.0], a2: ['Раскол Душ', 'AOE и -60% DEF', 'AOE • -60% DEF', 2.85, 'ALL_ENEMIES', { type: 'DEF_DOWN', turns: 2, chance: 95, isDebuff: true }], a3: ['Жатва Ужаса', 'AOE и стан', 'AOE • Стан', 3.05, 'ALL_ENEMIES', { type: 'STUN', turns: 1, chance: 88, isDebuff: true }], ex: { tmChange: -15 } },
  { id: 'm_valkyr_empress', name: 'Императрица Бурь Фрея', role: 'Мифический Заливщик', pName: 'Власть ветра', pHint: '+12% ход союзнику', rarity: 'MYTHIC', aff: 'MAGIC', model: 'VALKYR', hp: 4950, atk: 455, def: 320, spd: 124, cr: 46, cd: 108, acc: 70, res: 52, pen: 22, pois: 0, boss: 34, ctrl: 28, a1: ['Копьё бури и хил', '1 цель • Хил 16%', 2.95], a2: ['Штормовой Поток', '+SPD команде', 'Всем • +SPD', 0, 'ALL_ALLIES', { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }], a3: ['Горн Империи', '+22% ход + ATK', 'Всем • +ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }], ex: { healPercent: 16 } },
  { id: 'm_abyss_titan', name: 'Титан Тьмы Моргарот', role: 'Мифический ДД', pName: 'Разрушитель', pHint: '+35% по боссам', rarity: 'MYTHIC', aff: 'VOID', model: 'KELVIN', hp: 4850, atk: 530, def: 305, spd: 117, cr: 54, cd: 126, acc: 68, res: 45, pen: 32, pois: 0, boss: 40, ctrl: 20, a1: ['Удар Бездны', '1 цель • Миф-ДД', 3.25], a2: ['Казнь Титана', 'Взрывной удар', '1 цель • Взрыв', 5.1, 'SINGLE_ENEMY', undefined], a3: ['Раскол Мира', 'Сокрушительный AOE', 'AOE • Миф-урон', 3.2, 'ALL_ENEMIES', undefined] },
  { id: 'm_plague_god', name: 'Бог Чумы Мортис', role: 'Мифический Ядовик', pName: 'Мор', pHint: '+35% урон ядов', rarity: 'MYTHIC', aff: 'SPIRIT', model: 'NIX', hp: 4750, atk: 490, def: 298, spd: 116, cr: 45, cd: 112, acc: 80, res: 45, pen: 22, pois: 36, boss: 36, ctrl: 28, a1: ['Чумной выпад', '1 цель • Яд', 2.85], a2: ['Пандемия', 'AOE и Яд всем', 'AOE • Яд', 2.75, 'ALL_ENEMIES', { type: 'POISON', turns: 2, chance: 95, isDebuff: true }], a3: ['Взрыв Чумы', 'Сильный яд в цель', '1 цель • Яд', 4.35, 'SINGLE_ENEMY', { type: 'POISON', turns: 2, chance: 95, isDebuff: true }] },
  { id: 'm_sun_warden', name: 'Солнечный Страж Гелиос', role: 'Мифический Щитовик', pName: 'Солнечный щит', pHint: 'Щит при своём ходе', rarity: 'MYTHIC', aff: 'FORCE', model: 'BASTION', hp: 5550, atk: 395, def: 370, spd: 112, cr: 40, cd: 98, acc: 62, res: 58, pen: 24, pois: 0, boss: 35, ctrl: 25, a1: ['Удар солнца', '1 цель • -15% ход', 2.8], a2: ['Солнечный Купол', 'Щит 32% HP всем', 'Всем • Щит 32%', 0, 'ALL_ALLIES', { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 32 }], a3: ['Сияние Битвы', 'Щит 26% + ATK', 'Всем • Щит+ATK', 0, 'ALL_ALLIES', { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 26 }], ex: { tmChange: -15 } }
];

export const HERO_CATALOG: HeroTemplate[] = SPECS.map(buildHero);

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
    res: tpl.res + (hero.level - 1) * 2,
    armorPen: tpl.armorPen + (hero.rank - 3) * 2,
    poisonPower: tpl.poisonPower + (hero.level - 1) * 1,
    bossBonus: tpl.bossBonus + (hero.rank - 3) * 3,
    controlAcc: tpl.controlAcc + (hero.level - 1) * 2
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
    armorPen: s.armorPen,
    poisonPower: s.poisonPower,
    bossBonus: s.bossBonus,
    controlAcc: s.controlAcc,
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
      spd: 102 + (floor - 1) * 2,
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

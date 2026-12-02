export type Affinity = 'FORCE' | 'MAGIC' | 'SPIRIT' | 'VOID';
export type WeaponType = 'GREATSWORD' | 'STAFF' | 'DAGGERS' | 'SHIELD_MACE';
export type EffectType = 'DEF_DOWN' | 'ATK_UP' | 'POISON' | 'STUN' | 'SPD_UP';
export type BattleMode = 'CAMPAIGN' | 'CLAN_BOSS';
export type Rarity = 'RARE' | 'EPIC' | 'LEGENDARY';

export interface ActiveEffect {
  type: EffectType;
  turns: number;
  isDebuff: boolean;
}

export interface SkillTemplate {
  id: string;
  name: string;
  effectHint: string; // Короткая подсказка прямо на кнопке в бою
  description: string; // Полное описание механики
  cooldown: number;
  targetType: 'SINGLE_ENEMY' | 'ALL_ENEMIES' | 'ALL_ALLIES';
  multiplier: number;
  hits?: number;
  applyEffect?: {
    type: EffectType;
    turns: number;
    chance: number;
    isDebuff: boolean;
  };
  tmChange?: number;
  healPercent?: number;
}

export interface Skill extends SkillTemplate {
  currentCooldown: number;
}

export interface HeroTemplate {
  baseId: string;
  name: string;
  role: string;
  rarity: Rarity;
  affinity: Affinity;
  weapon: WeaponType;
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

export interface OwnedHero {
  instanceId: string;
  baseId: string;
  level: number;
  rank: number; // Звезды 3..6
}

export interface BattleUnit {
  uid: string;
  heroInstanceId?: string;
  name: string;
  role: string;
  team: 'PLAYER' | 'ENEMY';
  affinity: Affinity;
  weapon: WeaponType;
  color: string;
  maxHp: number;
  currentHp: number;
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

export const HERO_CATALOG: HeroTemplate[] = [
  {
    baseId: 'arbiter',
    name: 'Арбитр',
    role: 'Заливщик',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    weapon: 'STAFF',
    color: '#a855f7',
    baseHp: 22000,
    baseAtk: 1400,
    baseDef: 1200,
    baseSpd: 235,
    critRate: 35,
    critDmg: 80,
    acc: 150,
    res: 120,
    skills: [
      {
        id: 'a1',
        name: 'Луч Света',
        effectHint: '1 цель • Хил 15%',
        description: 'Атакует цель и лечит самого раненого союзника на 15% макс. HP.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.6,
        healPercent: 15
      },
      {
        id: 'a2',
        name: 'Ускорение',
        effectHint: 'Всем • +30% SPD (2х)',
        description: 'Накладывает +30% скорости на всю команду на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
      },
      {
        id: 'a3',
        name: 'Зов Битвы',
        effectHint: 'Всем • +30% ход, +ATK',
        description: 'Заливает +30% шкалы хода и даёт +50% атаки всем союзникам.',
        cooldown: 4,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        tmChange: 30,
        applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
      }
    ]
  },
  {
    baseId: 'tayrel',
    name: 'Тайрел',
    role: 'Разлом брони',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    weapon: 'SHIELD_MACE',
    color: '#3b82f6',
    baseHp: 24000,
    baseAtk: 1650,
    baseDef: 1550,
    baseSpd: 205,
    critRate: 65,
    critDmg: 110,
    acc: 210,
    res: 90,
    skills: [
      {
        id: 'a1',
        name: 'Срез хода',
        effectHint: '1 цель x2 • -15% ход',
        description: '2 удара по врагу и срез 15% шкалы хода цели.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.7,
        hits: 2,
        tmChange: -15
      },
      {
        id: 'a2',
        name: 'Раскол Брони',
        effectHint: 'AOE • -60% DEF (2х)',
        description: 'Атакует всех врагов и вешает Разлом брони (-60% защиты) на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.8,
        applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 100, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Оглушение',
        effectHint: '1 цель • Стан (1х)',
        description: 'Сильный удар по цели с наложением Оглушения на 1 ход.',
        cooldown: 4,
        targetType: 'SINGLE_ENEMY',
        multiplier: 4.8,
        applyEffect: { type: 'STUN', turns: 1, chance: 100, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'gnishak',
    name: 'Гнишак',
    role: 'Ядовик',
    rarity: 'LEGENDARY',
    affinity: 'FORCE',
    weapon: 'DAGGERS',
    color: '#ef4444',
    baseHp: 19500,
    baseAtk: 2300,
    baseDef: 950,
    baseSpd: 198,
    critRate: 70,
    critDmg: 120,
    acc: 230,
    res: 70,
    skills: [
      {
        id: 'a1',
        name: 'Яд. Клинки',
        effectHint: '1 цель x2 • Яд 5% (2х)',
        description: '2 удара и шанс 85% повесить Яд (5% макс. HP в ход) на 2 хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.6,
        hits: 2,
        applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true }
      },
      {
        id: 'a2',
        name: 'Чумной Вихрь',
        effectHint: 'AOE • Яд 5% всем (2х)',
        description: 'Массовая атака с наложением Яда на всех врагов на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.5,
        applyEffect: { type: 'POISON', turns: 2, chance: 100, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Крысиный Пир',
        effectHint: '1 цель x3 • Яд 5% (2х)',
        description: '3 быстрых удара по цели, каждый с шансом 90% повесить Яд.',
        cooldown: 4,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.9,
        hits: 3,
        applyEffect: { type: 'POISON', turns: 2, chance: 90, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'trunda',
    name: 'Трунда',
    role: 'Нюкер / ДД',
    rarity: 'LEGENDARY',
    affinity: 'SPIRIT',
    weapon: 'GREATSWORD',
    color: '#22c55e',
    baseHp: 18500,
    baseAtk: 3100,
    baseDef: 1050,
    baseSpd: 185,
    critRate: 100,
    critDmg: 210,
    acc: 90,
    res: 80,
    skills: [
      {
        id: 'a1',
        name: 'Рассечение',
        effectHint: '1 цель • Сильный урон',
        description: 'Базовый удар двуручным мечом с высоким множителем.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 3.4
      },
      {
        id: 'a2',
        name: 'Молот Гнева',
        effectHint: '1 цель • Взрывной крит',
        description: 'Сокрушительный удар по одной цели для добивания.',
        cooldown: 3,
        targetType: 'SINGLE_ENEMY',
        multiplier: 5.2
      },
      {
        id: 'a3',
        name: 'Кузница Бури',
        effectHint: 'AOE x2 • Масс-урон',
        description: '2 массовых удара по всем врагам под крит-разгоном.',
        cooldown: 4,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.7,
        hits: 2
      }
    ]
  },
  {
    baseId: 'apostol',
    name: 'Апостол',
    role: 'Лекарь / Баффер',
    rarity: 'EPIC',
    affinity: 'MAGIC',
    weapon: 'STAFF',
    color: '#38bdf8',
    baseHp: 25000,
    baseAtk: 1350,
    baseDef: 1350,
    baseSpd: 215,
    critRate: 40,
    critDmg: 90,
    acc: 140,
    res: 150,
    skills: [
      {
        id: 'a1',
        name: 'Исцеление',
        effectHint: '1 цель • Хил 18%',
        description: 'Атакует врага и лечит самого раненого союзника на 18%.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.2,
        healPercent: 18
      },
      {
        id: 'a2',
        name: 'Благословение',
        effectHint: 'Всем • Хил 25%, +ATK',
        description: 'Лечит всю команду на 25% HP и даёт +50% атаки на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        healPercent: 25,
        applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
      },
      {
        id: 'a3',
        name: 'Прилив Сил',
        effectHint: 'Всем • +25% ход, +SPD',
        description: 'Заливает +25% шкалы хода и даёт +30% скорости всем союзникам.',
        cooldown: 4,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        tmChange: 25,
        applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
      }
    ]
  },
  {
    baseId: 'kyle',
    name: 'Кайл',
    role: 'Контроллер / ДД',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    weapon: 'GREATSWORD',
    color: '#f59e0b',
    baseHp: 21000,
    baseAtk: 2650,
    baseDef: 1200,
    baseSpd: 210,
    critRate: 85,
    critDmg: 175,
    acc: 220,
    res: 100,
    skills: [
      {
        id: 'a1',
        name: 'Удар Края',
        effectHint: '1 цель • -15% ход',
        description: 'Атакует цель и срезает 15% её шкалы хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 3.1,
        tmChange: -15
      },
      {
        id: 'a2',
        name: 'Разлом Тьмы',
        effectHint: 'AOE • -60% DEF (2х)',
        description: 'Бьёт всех врагов и накладывает Разлом брони на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.9,
        applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 95, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Шок Волновой',
        effectHint: 'AOE • Стан всем (1х)',
        description: 'Массовый удар с шансом 85% оглушить всех врагов на 1 ход.',
        cooldown: 4,
        targetType: 'ALL_ENEMIES',
        multiplier: 3.2,
        applyEffect: { type: 'STUN', turns: 1, chance: 85, isDebuff: true }
      }
    ]
  }
];

export function getHeroScaledStats(hero: OwnedHero) {
  const tpl = HERO_CATALOG.find((h) => h.baseId === hero.baseId) || HERO_CATALOG[0];
  const lvlMult = 1 + (hero.level - 1) * 0.08 + (hero.rank - 4) * 0.18;
  return {
    tpl,
    maxHp: Math.round(tpl.baseHp * lvlMult),
    atk: Math.round(tpl.baseAtk * lvlMult),
    def: Math.round(tpl.baseDef * lvlMult),
    spd: tpl.baseSpd + (hero.level - 1) * 2,
    critRate: tpl.critRate,
    critDmg: tpl.critDmg,
    acc: tpl.acc + (hero.level - 1) * 5,
    res: tpl.res + (hero.level - 1) * 4
  };
}

export function buildBattleUnitFromOwned(hero: OwnedHero, slotIndex: number): BattleUnit {
  const s = getHeroScaledStats(hero);
  return {
    uid: `p_${hero.instanceId}_${slotIndex}`,
    heroInstanceId: hero.instanceId,
    name: `${s.tpl.name}`,
    role: `${s.tpl.role} • Ур.${hero.level}`,
    team: 'PLAYER',
    affinity: s.tpl.affinity,
    weapon: s.tpl.weapon,
    color: s.tpl.color,
    maxHp: s.maxHp,
    currentHp: s.maxHp,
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

  const mitigation = 1000 / (1000 + effDef * 0.85);
  let dmg = effAtk * mult * mitigation * (0.93 + Math.random() * 0.14);

  let isCrit = false;
  if (isWeak) {
    dmg *= 0.7;
  } else {
    const critChance = Math.min(100, att.critRate + (rel === 1 ? 15 : 0));
    if (Math.random() * 100 < critChance) {
      isCrit = true;
      dmg *= 1 + att.critDmg / 100;
    }
  }

  return { damage: Math.max(1, Math.round(dmg)), isCrit, isWeak };
}

export function checkDebuffLanded(acc: number, res: number, baseChance: number): boolean {
  if (Math.random() * 100 > baseChance) return false;
  const chance = Math.max(3, Math.min(97, 85 + (acc - res) * 0.4));
  return Math.random() * 100 < chance;
}

export const createStarterRoster = (): OwnedHero[] => [
  { instanceId: 'h1', baseId: 'arbiter', level: 1, rank: 4 },
  { instanceId: 'h2', baseId: 'tayrel', level: 1, rank: 4 },
  { instanceId: 'h3', baseId: 'gnishak', level: 1, rank: 4 },
  { instanceId: 'h4', baseId: 'trunda', level: 1, rank: 4 }
];

export const createCampaignEnemies = (stage: number): BattleUnit[] => {
  const hpMult = 1 + (stage - 1) * 0.28;
  const atkMult = 1 + (stage - 1) * 0.14;
  const spdBonus = (stage - 1) * 4;

  return [
    {
      uid: 'e1',
      name: 'Страж',
      role: 'Боец',
      team: 'ENEMY',
      affinity: 'FORCE',
      weapon: 'GREATSWORD',
      color: '#ef4444',
      maxHp: Math.round(32000 * hpMult),
      currentHp: Math.round(32000 * hpMult),
      atk: Math.round(1900 * atkMult),
      def: 1250 + (stage - 1) * 120,
      spd: 192 + spdBonus,
      critRate: 55,
      critDmg: 110,
      acc: 140,
      res: 90 + (stage - 1) * 15,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Выпад', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.5 },
        { id: 'ea2', name: 'Рев Бездны', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.2, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true } }
      ]
    },
    {
      uid: 'e2',
      name: 'Жрец',
      role: 'Лекарь',
      team: 'ENEMY',
      affinity: 'MAGIC',
      weapon: 'STAFF',
      color: '#3b82f6',
      maxHp: Math.round(28000 * hpMult),
      currentHp: Math.round(28000 * hpMult),
      atk: Math.round(1500 * atkMult),
      def: 1150 + (stage - 1) * 100,
      spd: 204 + spdBonus,
      critRate: 30,
      critDmg: 80,
      acc: 150,
      res: 110 + (stage - 1) * 15,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сгусток', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.3 },
        { id: 'ea2', name: 'Ритуал', effectHint: 'Всем • Хил + ATK', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 20, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
      ]
    },
    {
      uid: 'e3',
      name: 'Тень',
      role: 'Ассасин',
      team: 'ENEMY',
      affinity: 'SPIRIT',
      weapon: 'DAGGERS',
      color: '#22c55e',
      maxHp: Math.round(25000 * hpMult),
      currentHp: Math.round(25000 * hpMult),
      atk: Math.round(2150 * atkMult),
      def: 900 + (stage - 1) * 90,
      spd: 212 + spdBonus,
      critRate: 75,
      critDmg: 130,
      acc: 160,
      res: 70 + (stage - 1) * 15,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Укол', effectHint: '1 цель x2 • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.5, hits: 2, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } },
        { id: 'ea2', name: 'Вихрь', effectHint: 'AOE', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.3 }
      ]
    },
    {
      uid: 'e4',
      name: 'Колосс',
      role: 'Танк',
      team: 'ENEMY',
      affinity: 'VOID',
      weapon: 'SHIELD_MACE',
      color: '#a855f7',
      maxHp: Math.round(38000 * hpMult),
      currentHp: Math.round(38000 * hpMult),
      atk: Math.round(1750 * atkMult),
      def: 1600 + (stage - 1) * 140,
      spd: 178 + spdBonus,
      critRate: 45,
      critDmg: 100,
      acc: 140,
      res: 130 + (stage - 1) * 20,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сокрушение', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.6 },
        { id: 'ea2', name: 'Удар Земли', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.4, applyEffect: { type: 'STUN', turns: 1, chance: 60, isDebuff: true } }
      ]
    }
  ];
};

export const createClanBossEnemies = (): BattleUnit[] => [
  {
    uid: 'cb1',
    name: 'Демон КБ',
    role: 'Клановый Босс',
    team: 'ENEMY',
    affinity: 'VOID',
    weapon: 'GREATSWORD',
    color: '#f43f5e',
    maxHp: 5000000,
    currentHp: 5000000,
    atk: 2450,
    def: 1800,
    spd: 200,
    critRate: 60,
    critDmg: 135,
    acc: 180,
    res: 160,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'cba1', name: 'Демон. Удар', effectHint: '1 цель x2', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.8, hits: 2 },
      { id: 'cba2', name: 'Дыхание Тьмы', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.4, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true } },
      { id: 'cba3', name: 'Катаклизм', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 3.1, applyEffect: { type: 'STUN', turns: 1, chance: 65, isDebuff: true } }
    ]
  }
];

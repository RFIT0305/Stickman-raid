export type Affinity = 'FORCE' | 'MAGIC' | 'SPIRIT' | 'VOID';
export type WeaponType = 'GREATSWORD' | 'STAFF' | 'DAGGERS' | 'SHIELD_MACE';
export type EffectType = 'DEF_DOWN' | 'ATK_UP' | 'POISON' | 'STUN' | 'SPD_UP';
export type BattleMode = 'CAMPAIGN' | 'CLAN_BOSS';

export interface ActiveEffect {
  type: EffectType;
  turns: number;
  isDebuff: boolean;
}

export interface Skill {
  id: string;
  name: string;
  cooldown: number;
  currentCooldown: number;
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

export interface BattleUnit {
  uid: string;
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

export const createPlayerTeam = (): BattleUnit[] => [
  {
    uid: 'p1',
    name: 'Арбитр',
    role: 'Заливщик',
    team: 'PLAYER',
    affinity: 'VOID',
    weapon: 'STAFF',
    color: '#a855f7',
    maxHp: 22000,
    currentHp: 22000,
    atk: 1400,
    def: 1200,
    spd: 235,
    critRate: 35,
    critDmg: 80,
    acc: 150,
    res: 120,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'a1', name: 'Луч Света', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.6, healPercent: 15 },
      { id: 'a2', name: 'Ускорение', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false } },
      { id: 'a3', name: 'Зов Битвы', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, tmChange: 30, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
    ]
  },
  {
    uid: 'p2',
    name: 'Тайрел',
    role: 'Разлом брони',
    team: 'PLAYER',
    affinity: 'MAGIC',
    weapon: 'SHIELD_MACE',
    color: '#3b82f6',
    maxHp: 24000,
    currentHp: 24000,
    atk: 1650,
    def: 1550,
    spd: 205,
    critRate: 65,
    critDmg: 110,
    acc: 210,
    res: 90,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'a1', name: 'Срез хода', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.7, hits: 2, tmChange: -15 },
      { id: 'a2', name: 'Раскол Брони', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.8, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 100, isDebuff: true } },
      { id: 'a3', name: 'Оглушение', cooldown: 4, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 4.8, applyEffect: { type: 'STUN', turns: 1, chance: 100, isDebuff: true } }
    ]
  },
  {
    uid: 'p3',
    name: 'Гнишак',
    role: 'Ядовик',
    team: 'PLAYER',
    affinity: 'FORCE',
    weapon: 'DAGGERS',
    color: '#ef4444',
    maxHp: 19500,
    currentHp: 19500,
    atk: 2300,
    def: 950,
    spd: 198,
    critRate: 70,
    critDmg: 120,
    acc: 230,
    res: 70,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'a1', name: 'Яд. Клинки', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.6, hits: 2, applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true } },
      { id: 'a2', name: 'Чумной Вихрь', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.5, applyEffect: { type: 'POISON', turns: 2, chance: 100, isDebuff: true } },
      { id: 'a3', name: 'Крысиный Пир', cooldown: 4, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9, hits: 3, applyEffect: { type: 'POISON', turns: 2, chance: 90, isDebuff: true } }
    ]
  },
  {
    uid: 'p4',
    name: 'Трунда',
    role: 'Нюкер / ДД',
    team: 'PLAYER',
    affinity: 'SPIRIT',
    weapon: 'GREATSWORD',
    color: '#22c55e',
    maxHp: 18500,
    currentHp: 18500,
    atk: 3100,
    def: 1050,
    spd: 185,
    critRate: 100,
    critDmg: 210,
    acc: 90,
    res: 80,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'a1', name: 'Рассечение', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 3.4 },
      { id: 'a2', name: 'Молот Гнева', cooldown: 3, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 5.2 },
      { id: 'a3', name: 'Кузница Бури', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.7, hits: 2 }
    ]
  }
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
        { id: 'ea1', name: 'Выпад', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.5 },
        { id: 'ea2', name: 'Рев Бездны', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.2, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true } }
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
        { id: 'ea1', name: 'Сгусток', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.3 },
        { id: 'ea2', name: 'Ритуал', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 20, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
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
        { id: 'ea1', name: 'Укол', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.5, hits: 2, applyEffect: { type: 'POISON', turns: 2, chance: 75, isDebuff: true } },
        { id: 'ea2', name: 'Вихрь', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.3 }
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
        { id: 'ea1', name: 'Сокрушение', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.6 },
        { id: 'ea2', name: 'Удар Земли', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.4, applyEffect: { type: 'STUN', turns: 1, chance: 60, isDebuff: true } }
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
      { id: 'cba1', name: 'Демон. Удар', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.8, hits: 2 },
      { id: 'cba2', name: 'Дыхание Тьмы', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.4, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true } },
      { id: 'cba3', name: 'Катаклизм', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 3.1, applyEffect: { type: 'STUN', turns: 1, chance: 65, isDebuff: true } }
    ]
  }
];

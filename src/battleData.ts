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
export type Rarity = 'RARE' | 'EPIC' | 'LEGENDARY';
export type GearSlot = 'WEAPON' | 'ARMOR' | 'BOOTS' | 'GLOVES';
export type GearSet = 'SPEED' | 'CRIT_DMG' | 'LIFESTEAL' | 'ACCURACY';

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
}

export interface BattleUnit {
  uid: string;
  heroInstanceId?: string;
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

export const HERO_CATALOG: HeroTemplate[] = [
  {
    baseId: 'valkyr',
    name: 'Валькир',
    role: 'Заливщик',
    passiveName: 'Крыло Ветра',
    passiveHint: 'Атака заливает +10% ход союзнику с наименьшим TM',
    rarity: 'LEGENDARY',
    affinity: 'MAGIC',
    model: 'VALKYR',
    color: '#38bdf8',
    baseHp: 2800,
    baseAtk: 195,
    baseDef: 165,
    baseSpd: 115,
    critRate: 25,
    critDmg: 60,
    acc: 25,
    res: 30,
    skills: [
      {
        id: 'a1',
        name: 'Рунный Выпад',
        effectHint: '1 цель • Хил 12%',
        description: 'Бьёт копьём и лечит самого раненого союзника на 12% макс. HP.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.3,
        healPercent: 12
      },
      {
        id: 'a2',
        name: 'Попутный Вихрь',
        effectHint: 'Всем • +30% SPD (2х)',
        description: 'Даёт всей команде +30% скорости на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
      },
      {
        id: 'a3',
        name: 'Горн Штурма',
        effectHint: 'Всем • +25% ход, +ATK',
        description: 'Заливает +25% шкалы хода и вешает +50% атаки на всю команду.',
        cooldown: 4,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        tmChange: 25,
        applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
      }
    ]
  },
  {
    baseId: 'borg',
    name: 'Борг Железный',
    role: 'Разлом брони',
    passiveName: 'Тяжёлый Шаг',
    passiveHint: '+15% к шансу наложения дебаффов',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BORG',
    color: '#ef4444',
    baseHp: 3100,
    baseAtk: 220,
    baseDef: 215,
    baseSpd: 102,
    critRate: 30,
    critDmg: 65,
    acc: 45,
    res: 25,
    skills: [
      {
        id: 'a1',
        name: 'Удар Обухом',
        effectHint: '1 цель x2 • -15% ход',
        description: '2 удара молотом и срез 15% шкалы хода цели.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.45,
        hits: 2,
        tmChange: -15
      },
      {
        id: 'a2',
        name: 'Раскол Плит',
        effectHint: 'AOE • -60% DEF (2х)',
        description: 'Бьёт всех врагов и накладывает Разлом брони (-60% защиты) на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.2,
        applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 90, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Оглушающий Гром',
        effectHint: '1 цель • Стан (1х)',
        description: 'Мощный удар по цели с шансом оглушить на 1 ход.',
        cooldown: 4,
        targetType: 'SINGLE_ENEMY',
        multiplier: 3.6,
        applyEffect: { type: 'STUN', turns: 1, chance: 85, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'vex',
    name: 'Векс',
    role: 'Ядовик',
    passiveName: 'Токсин в Крови',
    passiveHint: 'Яды бьют на 25% сильнее по цели с -DEF',
    rarity: 'LEGENDARY',
    affinity: 'SPIRIT',
    model: 'VEX',
    color: '#22c55e',
    baseHp: 2550,
    baseAtk: 285,
    baseDef: 145,
    baseSpd: 104,
    critRate: 30,
    critDmg: 70,
    acc: 55,
    res: 15,
    skills: [
      {
        id: 'a1',
        name: 'Двойной Порез',
        effectHint: '1 цель x2 • Яд 5% (2х)',
        description: '2 удара клинками и шанс 80% повесить Яд (5% макс. HP в ход) на 2 хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.35,
        hits: 2,
        applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true }
      },
      {
        id: 'a2',
        name: 'Тёмный Шлейф',
        effectHint: 'AOE • Яд 5% всем (2х)',
        description: 'Массовая атака с шансом 85% повесить Яд на всех врагов на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.0,
        applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Тройной Укол',
        effectHint: '1 цель x3 • Яд 5% (2х)',
        description: '3 быстрых удара по цели, каждый с шансом 85% повесить Яд.',
        cooldown: 4,
        targetType: 'SINGLE_ENEMY',
        multiplier: 1.55,
        hits: 3,
        applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'kelvin',
    name: 'Кельвин',
    role: 'Нюкер / ДД',
    passiveName: 'Тёмный Резонанс',
    passiveHint: '+20% урона по целям с Разломом брони',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'KELVIN',
    color: '#a855f7',
    baseHp: 2450,
    baseAtk: 345,
    baseDef: 150,
    baseSpd: 98,
    critRate: 45,
    critDmg: 95,
    acc: 15,
    res: 20,
    skills: [
      {
        id: 'a1',
        name: 'Кромсающий Удар',
        effectHint: '1 цель • Удар ДД',
        description: 'Базовый сильный удар двуручным клинком.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.7
      },
      {
        id: 'a2',
        name: 'Казнь Бездны',
        effectHint: '1 цель • Взрывной крит',
        description: 'Тяжёлый удар по одной цели для добивания.',
        cooldown: 3,
        targetType: 'SINGLE_ENEMY',
        multiplier: 4.1
      },
      {
        id: 'a3',
        name: 'Буря Клинков',
        effectHint: 'AOE x2 • Масс-урон',
        description: '2 массовых удара по всем врагам.',
        cooldown: 4,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.1,
        hits: 2
      }
    ]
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
    color: '#facc15',
    baseHp: 3250,
    baseAtk: 185,
    baseDef: 185,
    baseSpd: 108,
    critRate: 20,
    critDmg: 55,
    acc: 25,
    res: 35,
    skills: [
      {
        id: 'a1',
        name: 'Импульс Света',
        effectHint: '1 цель • Хил 15%',
        description: 'Атакует цель и лечит самого раненого союзника на 15% HP.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.0,
        healPercent: 15
      },
      {
        id: 'a2',
        name: 'Волна Исцеления',
        effectHint: 'Всем • Хил 22%, +ATK',
        description: 'Лечит всю команду на 22% HP и даёт +50% атаки на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        healPercent: 22,
        applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false }
      },
      {
        id: 'a3',
        name: 'Ритм Потока',
        effectHint: 'Всем • +20% ход, +SPD',
        description: 'Заливает +20% шкалы хода и даёт +30% скорости всем союзникам.',
        cooldown: 4,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        tmChange: 20,
        applyEffect: { type: 'SPD_UP', turns: 2, chance: 100, isDebuff: false }
      }
    ]
  },
  {
    baseId: 'mort',
    name: 'Морт',
    role: 'Контроллер / ДД',
    passiveName: 'Жнец Темпа',
    passiveHint: 'При крите заливает себе +10% шкалы хода',
    rarity: 'LEGENDARY',
    affinity: 'VOID',
    model: 'MORT',
    color: '#c084fc',
    baseHp: 2700,
    baseAtk: 305,
    baseDef: 170,
    baseSpd: 106,
    critRate: 35,
    critDmg: 85,
    acc: 50,
    res: 25,
    skills: [
      {
        id: 'a1',
        name: 'Взмах Косы',
        effectHint: '1 цель • -15% ход',
        description: 'Атакует цель и срезает 15% её шкалы хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.5,
        tmChange: -15
      },
      {
        id: 'a2',
        name: 'Проклятие Брони',
        effectHint: 'AOE • -60% DEF (2х)',
        description: 'Бьёт всех врагов и с шансом 85% вешает Разлом брони на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.3,
        applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 85, isDebuff: true }
      },
      {
        id: 'a3',
        name: 'Волна Ужаса',
        effectHint: 'AOE • Стан всем (1х)',
        description: 'Массовый удар с шансом 75% оглушить всех врагов на 1 ход.',
        cooldown: 4,
        targetType: 'ALL_ENEMIES',
        multiplier: 2.5,
        applyEffect: { type: 'STUN', turns: 1, chance: 75, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'nix',
    name: 'Никс',
    role: 'Подрывник ядов',
    passiveName: 'Детонация Склянок',
    passiveHint: 'Взрывает яды на цели за 4% макс. HP за стак',
    rarity: 'EPIC',
    affinity: 'SPIRIT',
    model: 'NIX',
    color: '#84cc16',
    baseHp: 2600,
    baseAtk: 270,
    baseDef: 155,
    baseSpd: 103,
    critRate: 30,
    critDmg: 70,
    acc: 50,
    res: 20,
    skills: [
      {
        id: 'a1',
        name: 'Отрава в Клинке',
        effectHint: '1 цель • Яд 5% (2х)',
        description: 'Атакует цель и с шансом 85% вешает Яд на 2 хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.1,
        applyEffect: { type: 'POISON', turns: 2, chance: 85, isDebuff: true }
      },
      {
        id: 'a2',
        name: 'Взрыв Реагента',
        effectHint: '1 цель • Взрыв ядов!',
        description: 'Бьёт цель и мгновенно взрывает все висящие на ней яды.',
        cooldown: 3,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.6,
        detonatePoisons: true
      },
      {
        id: 'a3',
        name: 'Туман Алхимии',
        effectHint: 'AOE • Яд 5% всем (2х)',
        description: 'Бьёт всех врагов и вешает Яд с шансом 80% на 2 хода.',
        cooldown: 4,
        targetType: 'ALL_ENEMIES',
        multiplier: 1.9,
        applyEffect: { type: 'POISON', turns: 2, chance: 80, isDebuff: true }
      }
    ]
  },
  {
    baseId: 'bastion',
    name: 'Бастион',
    role: 'Щитовик',
    passiveName: 'Каменный Оплот',
    passiveHint: 'Даёт себе щит при своём ходе',
    rarity: 'EPIC',
    affinity: 'FORCE',
    model: 'BASTION',
    color: '#fb923c',
    baseHp: 3450,
    baseAtk: 190,
    baseDef: 230,
    baseSpd: 96,
    critRate: 20,
    critDmg: 55,
    acc: 30,
    res: 35,
    skills: [
      {
        id: 'a1',
        name: 'Таран Щитом',
        effectHint: '1 цель • -15% ход',
        description: 'Бьёт цель и срезает 15% её шкалы хода.',
        cooldown: 0,
        targetType: 'SINGLE_ENEMY',
        multiplier: 2.2,
        tmChange: -15
      },
      {
        id: 'a2',
        name: 'Купол Крепости',
        effectHint: 'Всем • Щит (25% HP)',
        description: 'Накладывает на всю команду Щит прочностью 25% макс. HP на 2 хода.',
        cooldown: 3,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        applyEffect: { type: 'SHIELD', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 25 }
      },
      {
        id: 'a3',
        name: 'Стена Боя',
        effectHint: 'Всем • +ATK, Щит (20%)',
        description: 'Даёт всей команде +50% атаки и Щит на 20% HP на 2 хода.',
        cooldown: 4,
        targetType: 'ALL_ALLIES',
        multiplier: 0,
        applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false, shieldPercentHp: 20 }
      }
    ]
  }
];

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
  const lvlMult = 1 + (hero.level - 1) * 0.08 + (hero.rank - 4) * 0.16;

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
  { instanceId: 'h_valkyr', baseId: 'valkyr', level: 1, rank: 4 },
  { instanceId: 'h_borg', baseId: 'borg', level: 1, rank: 4 },
  { instanceId: 'h_vex', baseId: 'vex', level: 1, rank: 4 },
  { instanceId: 'h_kelvin', baseId: 'kelvin', level: 1, rank: 4 }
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
  const hpMult = 1 + (stage - 1) * 0.24;
  const atkMult = 1 + (stage - 1) * 0.13;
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
      maxHp: Math.round(2900 * hpMult),
      currentHp: Math.round(2900 * hpMult),
      shieldHp: 0,
      atk: Math.round(215 * atkMult),
      def: 155 + (stage - 1) * 14,
      spd: 96 + spdBonus,
      critRate: 25,
      critDmg: 60,
      acc: 20,
      res: 15 + (stage - 1) * 4,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Выпад', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.1 },
        { id: 'ea2', name: 'Рев Бездны', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.7, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 75, isDebuff: true } }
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
      maxHp: Math.round(2600 * hpMult),
      currentHp: Math.round(2600 * hpMult),
      shieldHp: 0,
      atk: Math.round(175 * atkMult),
      def: 145 + (stage - 1) * 12,
      spd: 101 + spdBonus,
      critRate: 20,
      critDmg: 55,
      acc: 25,
      res: 20 + (stage - 1) * 4,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сгусток', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.9 },
        { id: 'ea2', name: 'Ритуал', effectHint: 'Всем • Хил + ATK', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ALLIES', multiplier: 0, healPercent: 18, applyEffect: { type: 'ATK_UP', turns: 2, chance: 100, isDebuff: false } }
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
      maxHp: Math.round(2300 * hpMult),
      currentHp: Math.round(2300 * hpMult),
      shieldHp: 0,
      atk: Math.round(240 * atkMult),
      def: 125 + (stage - 1) * 10,
      spd: 106 + spdBonus,
      critRate: 35,
      critDmg: 75,
      acc: 30,
      res: 15 + (stage - 1) * 4,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Укол', effectHint: '1 цель x2 • Яд', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.35, hits: 2, applyEffect: { type: 'POISON', turns: 2, chance: 70, isDebuff: true } },
        { id: 'ea2', name: 'Вихрь', effectHint: 'AOE', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.8 }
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
      maxHp: Math.round(3500 * hpMult),
      currentHp: Math.round(3500 * hpMult),
      shieldHp: 0,
      atk: Math.round(195 * atkMult),
      def: 195 + (stage - 1) * 16,
      spd: 92 + spdBonus,
      critRate: 25,
      critDmg: 60,
      acc: 25,
      res: 25 + (stage - 1) * 5,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'ea1', name: 'Сокрушение', effectHint: '1 цель', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 2.1 },
        { id: 'ea2', name: 'Удар Земли', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.85, applyEffect: { type: 'STUN', turns: 1, chance: 55, isDebuff: true } }
      ]
    }
  ];
};

export const createDungeonBoss = (floor: number): BattleUnit[] => {
  const mult = 1 + (floor - 1) * 0.32;
  return [
    {
      uid: 'dg1',
      name: `Страж Данжа ${floor}`,
      role: 'Босс Подземелья',
      team: 'ENEMY',
      affinity: 'MAGIC',
      model: 'BASTION',
      color: '#38bdf8',
      maxHp: Math.round(18000 * mult),
      currentHp: Math.round(18000 * mult),
      shieldHp: 0,
      atk: Math.round(250 * mult),
      def: 210 + (floor - 1) * 25,
      spd: 102 + (floor - 1) * 2,
      critRate: 30,
      critDmg: 75,
      acc: 35,
      res: 25 + (floor - 1) * 8,
      turnMeter: 0,
      effects: [],
      isDead: false,
      skills: [
        { id: 'dga1', name: 'Удар Монумента', effectHint: '1 цель x2', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.55, hits: 2 },
        { id: 'dga2', name: 'Волна Данжа', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.9, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true } }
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
    maxHp: 350000,
    currentHp: 350000,
    shieldHp: 0,
    atk: 265,
    def: 240,
    spd: 104,
    critRate: 30,
    critDmg: 80,
    acc: 40,
    res: 35,
    turnMeter: 0,
    effects: [],
    isDead: false,
    skills: [
      { id: 'cba1', name: 'Удар Бездны', effectHint: '1 цель x2', description: '', cooldown: 0, currentCooldown: 0, targetType: 'SINGLE_ENEMY', multiplier: 1.6, hits: 2 },
      { id: 'cba2', name: 'Дыхание Тьмы', effectHint: 'AOE • -DEF', description: '', cooldown: 3, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 1.85, applyEffect: { type: 'DEF_DOWN', turns: 2, chance: 80, isDebuff: true } },
      { id: 'cba3', name: 'Катаклизм', effectHint: 'AOE • Стан', description: '', cooldown: 4, currentCooldown: 0, targetType: 'ALL_ENEMIES', multiplier: 2.15, applyEffect: { type: 'STUN', turns: 1, chance: 65, isDebuff: true } }
    ]
  }
];

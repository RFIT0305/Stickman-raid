import React, { useEffect, useRef, useState } from 'react';
import {
  ALL_GEAR_SLOTS,
  Artifact,
  AUTO_PRIORITY_LABELS,
  AutoPriority,
  BattleMode,
  BattleUnit,
  buildBattleUnitFromOwned,
  calculateDamage,
  CampaignDifficulty,
  CB_DIFFICULTY_INFO,
  checkDebuffLanded,
  ClanBossDifficulty,
  CombatStatEntry,
  createArenaRivals,
  createCampaignWave,
  createClanBossEnemies,
  createDoomTowerEnemies,
  createDungeonEnemies,
  createEmptyGreatHall,
  createStarterArtifacts,
  createStarterRoster,
  DIFFICULTY_INFO,
  generateArtifact,
  GEAR_SET_MAP,
  GEAR_SETS,
  GEAR_SLOT_LABELS,
  GearSetId,
  GearSlot,
  getArtifactScaledBonus,
  getEffectiveSpeed,
  getHeroFullStats,
  GreatHallState,
  ITEM_RARITY_INFO,
  ItemRarity,
  MAX_CB_KEYS,
  MAX_ENERGY,
  MAX_GEAR_LEVEL,
  MAX_HERO_LEVEL,
  OwnedHero,
  pickAutoSkill,
  RARITY_LABELS,
  Rarity,
  rollRandomSubStats,
  rollSummonByShard,
  SHARD_INFO,
  ShardType,
  Skill,
  SummonLogEntry
} from './battleData';
import { Stickman } from './Stickman';

interface PopText {
  id: string;
  targetUid: string;
  text: string;
  color: string;
}

type DungeonKey = 'DRAGON' | 'FIRE_KNIGHT' | 'GOLEM' | 'SPIDER';

interface AccountSaveData {
  stage: number;
  difficulty: CampaignDifficulty;
  selectedDungeon: DungeonKey;
  dungeonStage: number;
  towerFloor: number;
  cbDifficulty: ClanBossDifficulty;
  arenaRating: number;
  silver: number;
  gems: number;
  energy: number;
  cbKeys: number;
  skillBooksPool: number;
  forgeDust: number;
  ancientShards: number;
  voidShards: number;
  primalShards: number;
  sacredShards: number;
  bestBossDamage: number;
  roster: OwnedHero[];
  teamPresets: [string[], string[], string[]];
  activePresetIdx: 0 | 1 | 2;
  artifacts: Artifact[];
  greatHall: GreatHallState;
  summonHistory: SummonLogEntry[];
  contractsDone: number;
  battlesWonCount: number;
  summonsCount: number;
  claimedMissionIds: string[];
  autoSellRare: boolean;
}

const ACCOUNTS_KEY = 'stickman_raid_accounts_v12';
const ACTIVE_ACC_KEY = 'stickman_raid_active_acc_v12';
const ACCOUNT_NAMES = ['Аккаунт 1', 'Аккаунт 2', 'Аккаунт 3'];

const DUNGEON_META: Record<
  DungeonKey,
  { label: string; short: string; mode: BattleMode; color: string; hint: string }
> = {
  DRAGON: {
    label: 'Логово Дракона',
    short: 'Дракон',
    mode: 'DUNGEON_DRAGON',
    color: '#f97316',
    hint: 'Яды + снятие баффов'
  },
  FIRE_KNIGHT: {
    label: 'Лавовый Рыцарь',
    short: 'Лава',
    mode: 'DUNGEON_KNIGHT',
    color: '#ef4444',
    hint: 'Сбивай щит 10 ударами'
  },
  GOLEM: {
    label: 'Ледяной Голем',
    short: 'Голем',
    mode: 'DUNGEON_GOLEM',
    color: '#38bdf8',
    hint: 'Контра при потере HP'
  },
  SPIDER: {
    label: 'Гнездо Паучихи',
    short: 'Паучиха',
    mode: 'DUNGEON_SPIDER',
    color: '#a855f7',
    hint: 'AOE и Выжигание HP'
  }
};

const createDefaultAccountData = (): AccountSaveData => {
  const starterRoster = createStarterRoster();
  const starterIds = starterRoster.map((h) => h.instanceId);
  return {
    stage: 1,
    difficulty: 'NORMAL',
    selectedDungeon: 'DRAGON',
    dungeonStage: 1,
    towerFloor: 1,
    cbDifficulty: 'NORMAL',
    arenaRating: 1000,
    silver: 6500,
    gems: 300,
    energy: MAX_ENERGY,
    cbKeys: MAX_CB_KEYS,
    skillBooksPool: 6,
    forgeDust: 140,
    ancientShards: 15,
    voidShards: 8,
    primalShards: 4,
    sacredShards: 3,
    bestBossDamage: 0,
    roster: starterRoster,
    teamPresets: [starterIds, starterIds, starterIds],
    activePresetIdx: 0,
    artifacts: createStarterArtifacts(),
    greatHall: createEmptyGreatHall(),
    summonHistory: [],
    contractsDone: 0,
    battlesWonCount: 0,
    summonsCount: 0,
    claimedMissionIds: [],
    autoSellRare: false
  };
};

export default function App() {
  const initialLoad = useRef(() => {
    try {
      const rawMap = localStorage.getItem(ACCOUNTS_KEY);
      const activeId = localStorage.getItem(ACTIVE_ACC_KEY) || 'acc_1';
      const parsedMap: Record<string, AccountSaveData> = rawMap ? JSON.parse(rawMap) : {};
      if (!parsedMap.acc_1) parsedMap.acc_1 = createDefaultAccountData();
      if (!parsedMap.acc_2) parsedMap.acc_2 = createDefaultAccountData();
      if (!parsedMap.acc_3) parsedMap.acc_3 = createDefaultAccountData();
      const cur = parsedMap[activeId] || parsedMap.acc_1;
      const presets: [string[], string[], string[]] =
        Array.isArray(cur.teamPresets) && cur.teamPresets.length === 3
          ? cur.teamPresets
          : [cur.roster.slice(0, 4).map((h) => h.instanceId), [], []];
      return {
        activeId,
        accountsMap: parsedMap,
        cur,
        presets,
        gh: cur.greatHall || createEmptyGreatHall()
      };
    } catch {
      const fallback = createDefaultAccountData();
      return {
        activeId: 'acc_1',
        accountsMap: {
          acc_1: fallback,
          acc_2: createDefaultAccountData(),
          acc_3: createDefaultAccountData()
        },
        cur: fallback,
        presets: fallback.teamPresets,
        gh: fallback.greatHall
      };
    }
  }).current();

  const [activeAccountId, setActiveAccountId] = useState<string>(initialLoad.activeId);
  const [accountsMap, setAccountsMap] = useState<Record<string, AccountSaveData>>(
    initialLoad.accountsMap
  );

  const [screen, setScreen] = useState<
    'MENU' | 'ROSTER' | 'GEAR' | 'SHOP' | 'BACKUP' | 'BATTLE'
  >('MENU');
  const [mode, setMode] = useState<BattleMode>('CAMPAIGN');
  const [stage, setStage] = useState<number>(initialLoad.cur.stage);
  const [difficulty, setDifficulty] = useState<CampaignDifficulty>(
    initialLoad.cur.difficulty || 'NORMAL'
  );
  const [campaignWave, setCampaignWave] = useState<1 | 2 | 3>(1);
  const [selectedDungeon, setSelectedDungeon] = useState<DungeonKey>(
    initialLoad.cur.selectedDungeon || 'DRAGON'
  );
  const [dungeonStage, setDungeonStage] = useState<number>(initialLoad.cur.dungeonStage || 1);
  const [towerFloor, setTowerFloor] = useState<number>(initialLoad.cur.towerFloor || 1);
  const [cbDifficulty, setCbDifficulty] = useState<ClanBossDifficulty>(
    initialLoad.cur.cbDifficulty || 'NORMAL'
  );
  const [arenaRating, setArenaRating] = useState<number>(initialLoad.cur.arenaRating || 1000);

  const [silver, setSilver] = useState<number>(initialLoad.cur.silver);
  const [gems, setGems] = useState<number>(initialLoad.cur.gems ?? 300);
  const [energy, setEnergy] = useState<number>(initialLoad.cur.energy ?? MAX_ENERGY);
  const [cbKeys, setCbKeys] = useState<number>(initialLoad.cur.cbKeys ?? MAX_CB_KEYS);
  const [skillBooksPool, setSkillBooksPool] = useState<number>(
    initialLoad.cur.skillBooksPool ?? 6
  );
  const [forgeDust, setForgeDust] = useState<number>(initialLoad.cur.forgeDust ?? 140);

  const [contractsDone, setContractsDone] = useState<number>(initialLoad.cur.contractsDone || 0);
  const [battlesWonCount, setBattlesWonCount] = useState<number>(
    initialLoad.cur.battlesWonCount || 0
  );
  const [summonsCount, setSummonsCount] = useState<number>(initialLoad.cur.summonsCount || 0);
  const [claimedMissionIds, setClaimedMissionIds] = useState<string[]>(
    initialLoad.cur.claimedMissionIds || []
  );
  const [autoSellRare, setAutoSellRare] = useState<boolean>(Boolean(initialLoad.cur.autoSellRare));

  const [ancientShards, setAncientShards] = useState<number>(initialLoad.cur.ancientShards ?? 15);
  const [voidShards, setVoidShards] = useState<number>(initialLoad.cur.voidShards ?? 8);
  const [primalShards, setPrimalShards] = useState<number>(initialLoad.cur.primalShards ?? 4);
  const [sacredShards, setSacredShards] = useState<number>(initialLoad.cur.sacredShards ?? 3);
  const [selectedShard, setSelectedShard] = useState<ShardType>('ANCIENT');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | Rarity>('ALL');
  const [summonHistory, setSummonHistory] = useState<SummonLogEntry[]>(
    initialLoad.cur.summonHistory || []
  );

  const [bestBossDamage, setBestBossDamage] = useState<number>(initialLoad.cur.bestBossDamage || 0);
  const [totalBossDamage, setTotalBossDamage] = useState<number>(0);
  const [bossTurnsCount, setBossTurnsCount] = useState<number>(0);
  const [combatStats, setCombatStats] = useState<Record<string, CombatStatEntry>>({});

  const [roster, setRoster] = useState<OwnedHero[]>(() => initialLoad.cur.roster);
  const [activePresetIdx, setActivePresetIdx] = useState<0 | 1 | 2>(
    initialLoad.cur.activePresetIdx || 0
  );
  const [teamPresets, setTeamPresets] = useState<[string[], string[], string[]]>(
    initialLoad.presets
  );
  const teamIds = teamPresets[activePresetIdx] || [];
  const [inspectedHeroId, setInspectedHeroId] = useState<string | null>(null);

  const [artifacts, setArtifacts] = useState<Artifact[]>(() => initialLoad.cur.artifacts);
  const [greatHall, setGreatHall] = useState<GreatHallState>(() => initialLoad.gh);
  const [selectedHeroForGear, setSelectedHeroForGear] = useState<string>(
    () => initialLoad.cur.roster[0]?.instanceId ?? ''
  );
  const [gearSlotFilter, setGearSlotFilter] = useState<'ALL' | GearSlot>('ALL');
  const [gearRarityFilter, setGearRarityFilter] = useState<'ALL' | ItemRarity>('ALL');
  const [forgeSetId, setForgeSetId] = useState<GearSetId>('SET_01');
  const [forgeSlot, setForgeSlot] = useState<GearSlot>('WEAPON');
  const [forgeRarity, setForgeRarity] = useState<ItemRarity>('EPIC');

  const [summonBanner, setSummonBanner] = useState<string>('');
  const [inspectedSkillDesc, setInspectedSkillDesc] = useState<string>('');
  const [backupText, setBackupText] = useState<string>('');
  const [backupStatus, setBackupStatus] = useState<string>('');

  const [units, setUnits] = useState<BattleUnit[]>([]);
  const [activeUid, setActiveUid] = useState<string | null>(null);
  const [attackingUid, setAttackingUid] = useState<string | null>(null);
  const [hitUids, setHitUids] = useState<Set<string>>(new Set());
  const [arenaShake, setArenaShake] = useState<boolean>(false);
  const [targetEnemyUid, setTargetEnemyUid] = useState<string>('w1_e1');
  const [isAuto, setIsAuto] = useState<boolean>(false);
  const [speedMult, setSpeedMult] = useState<1 | 2 | 4>(1);
  const [pops, setPops] = useState<PopText[]>([]);
  const [log, setLog] = useState<string>('Бой начался!');
  const [winner, setWinner] = useState<'PLAYER' | 'ENEMY' | null>(null);
  const [rewardText, setRewardText] = useState<string>('');

  const unitsRef = useRef(units);
  unitsRef.current = units;
  const busyRef = useRef(false);
  const totalBossDamageRef = useRef(0);
  totalBossDamageRef.current = totalBossDamage;
  const bossTurnsRef = useRef(0);
  bossTurnsRef.current = bossTurnsCount;
  const combatStatsRef = useRef(combatStats);
  combatStatsRef.current = combatStats;

  const getCurrentSnapshot = (): AccountSaveData => ({
    stage,
    difficulty,
    selectedDungeon,
    dungeonStage,
    towerFloor,
    cbDifficulty,
    arenaRating,
    silver,
    gems,
    energy,
    cbKeys,
    skillBooksPool,
    forgeDust,
    ancientShards,
    voidShards,
    primalShards,
    sacredShards,
    bestBossDamage,
    roster,
    teamPresets,
    activePresetIdx,
    artifacts,
    greatHall,
    summonHistory,
    contractsDone,
    battlesWonCount,
    summonsCount,
    claimedMissionIds,
    autoSellRare
  });

  useEffect(() => {
    try {
      const snap = getCurrentSnapshot();
      const updatedMap = { ...accountsMap, [activeAccountId]: snap };
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updatedMap));
      localStorage.setItem(ACTIVE_ACC_KEY, activeAccountId);
    } catch {
      // Игнорируем ошибку квоты хранилища
    }
  }, [
    activeAccountId,
    stage,
    difficulty,
    selectedDungeon,
    dungeonStage,
    towerFloor,
    cbDifficulty,
    arenaRating,
    silver,
    gems,
    energy,
    cbKeys,
    skillBooksPool,
    forgeDust,
    ancientShards,
    voidShards,
    primalShards,
    sacredShards,
    bestBossDamage,
    roster,
    teamPresets,
    activePresetIdx,
    artifacts,
    greatHall,
    summonHistory,
    contractsDone,
    battlesWonCount,
    summonsCount,
    claimedMissionIds,
    autoSellRare
  ]);

  useEffect(() => {
    const regen = setInterval(() => {
      setEnergy((e) => Math.min(MAX_ENERGY, e + 2));
    }, 12000);
    return () => clearInterval(regen);
  }, []);

  const switchAccount = (targetId: string) => {
    if (targetId === activeAccountId) return;
    const snap = getCurrentSnapshot();
    const nextMap: Record<string, AccountSaveData> = {
      ...accountsMap,
      [activeAccountId]: snap
    };
    const nextData = nextMap[targetId] || createDefaultAccountData();
    nextMap[targetId] = nextData;

    setAccountsMap(nextMap);
    setActiveAccountId(targetId);
    setStage(nextData.stage);
    setDifficulty(nextData.difficulty || 'NORMAL');
    setCampaignWave(1);
    setSelectedDungeon(nextData.selectedDungeon || 'DRAGON');
    setDungeonStage(nextData.dungeonStage || 1);
    setTowerFloor(nextData.towerFloor || 1);
    setCbDifficulty(nextData.cbDifficulty || 'NORMAL');
    setArenaRating(nextData.arenaRating ?? 1000);
    setSilver(nextData.silver);
    setGems(nextData.gems ?? 300);
    setEnergy(nextData.energy ?? MAX_ENERGY);
    setCbKeys(nextData.cbKeys ?? MAX_CB_KEYS);
    setSkillBooksPool(nextData.skillBooksPool ?? 6);
    setForgeDust(nextData.forgeDust ?? 140);
    setContractsDone(nextData.contractsDone || 0);
    setBattlesWonCount(nextData.battlesWonCount || 0);
    setSummonsCount(nextData.summonsCount || 0);
    setClaimedMissionIds(nextData.claimedMissionIds || []);
    setAutoSellRare(Boolean(nextData.autoSellRare));
    setAncientShards(nextData.ancientShards ?? 15);
    setVoidShards(nextData.voidShards ?? 8);
    setPrimalShards(nextData.primalShards ?? 4);
    setSacredShards(nextData.sacredShards ?? 3);
    setBestBossDamage(nextData.bestBossDamage || 0);
    setRoster(nextData.roster);
    setTeamPresets(
      Array.isArray(nextData.teamPresets) && nextData.teamPresets.length === 3
        ? nextData.teamPresets
        : [nextData.roster.slice(0, 4).map((h) => h.instanceId), [], []]
    );
    setActivePresetIdx(nextData.activePresetIdx || 0);
    setArtifacts(nextData.artifacts);
    setGreatHall(nextData.greatHall || createEmptyGreatHall());
    setSummonHistory(nextData.summonHistory || []);
    setSelectedHeroForGear(nextData.roster[0]?.instanceId ?? '');
    setSummonBanner(`Переключено на профиль: ${targetId.replace('acc_', 'Аккаунт ')}`);
  };

  const getShardCount = (type: ShardType) => {
    if (type === 'PRIMAL') return primalShards;
    if (type === 'SACRED') return sacredShards;
    if (type === 'VOID') return voidShards;
    return ancientShards;
  };

  const spendShard = (type: ShardType) => {
    if (type === 'PRIMAL') setPrimalShards((s) => Math.max(0, s - 1));
    else if (type === 'SACRED') setSacredShards((s) => Math.max(0, s - 1));
    else if (type === 'VOID') setVoidShards((s) => Math.max(0, s - 1));
    else setAncientShards((s) => Math.max(0, s - 1));
  };

  const grantShard = (type: ShardType, amt = 1) => {
    if (type === 'PRIMAL') setPrimalShards((s) => s + amt);
    else if (type === 'SACRED') setSacredShards((s) => s + amt);
    else if (type === 'VOID') setVoidShards((s) => s + amt);
    else setAncientShards((s) => s + amt);
  };

  const isDungeonMode = (m: BattleMode): m is 'DUNGEON_DRAGON' | 'DUNGEON_GOLEM' | 'DUNGEON_KNIGHT' | 'DUNGEON_SPIDER' =>
    m === 'DUNGEON_DRAGON' || m === 'DUNGEON_GOLEM' || m === 'DUNGEON_KNIGHT' || m === 'DUNGEON_SPIDER';

  const acceptDroppedArtifact = (art: Artifact) => {
    if (autoSellRare && art.rarity === 'RARE') {
      setSilver((s) => s + 280);
      setForgeDust((d) => d + 15);
      return `Авто-продажа Редкой вещи (+280 серебра, +15 пыли)`;
    }
    setArtifacts((prev) => [...prev, art]);
    return `${art.name} [${ITEM_RARITY_INFO[art.rarity].label}]`;
  };

  const recordStat = (uid: string, name: string, dmgAdd: number, healAdd: number, killAdd = 0) => {
    setCombatStats((prev) => {
      const cur = prev[uid] || { uid, name, damage: 0, healing: 0, kills: 0 };
      return {
        ...prev,
        [uid]: {
          uid,
          name,
          damage: cur.damage + dmgAdd,
          healing: cur.healing + healAdd,
          kills: cur.kills + killAdd
        }
      };
    });
  };

  const addPop = (targetUid: string, text: string, color: string) => {
    const id = Math.random().toString(36).slice(2);
    setPops((prev) => [...prev, { id, targetUid, text, color }]);
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 850);
  };

  const triggerHits = (uids: string[], heavy = false) => {
    setHitUids(new Set(uids));
    if (heavy) {
      setArenaShake(true);
      setTimeout(() => setArenaShake(false), 260);
    }
    setTimeout(() => {
      setHitUids(new Set());
    }, 240);
  };

  const applyDamageWithShield = (unit: BattleUnit, dmg: number) => {
    let remDmg = dmg;
    let newShield = unit.shieldHp;
    if (newShield > 0) {
      if (newShield >= remDmg) {
        newShield -= remDmg;
        remDmg = 0;
      } else {
        remDmg -= newShield;
        newShield = 0;
      }
    }
    const newHp = Math.max(0, unit.currentHp - remDmg);
    const updatedEffects =
      newShield <= 0 ? unit.effects.filter((e) => e.type !== 'SHIELD') : unit.effects;
    return {
      newHp,
      newShield,
      actualHpLoss: unit.currentHp - newHp,
      updatedEffects
    };
  };

  const summonHero = () => {
    if (getShardCount(selectedShard) <= 0) {
      setSummonBanner(
        `Нет осколков «${SHARD_INFO[selectedShard].label}»! Возьми их в Магазине, Заданиях или в боях.`
      );
      return;
    }
    spendShard(selectedShard);
    setSummonsCount((c) => c + 1);
    const { template, wasRareRare } = rollSummonByShard(selectedShard);

    const startRank =
      template.rarity === 'MYTHIC'
        ? 6
        : template.rarity === 'LEGENDARY'
        ? 5
        : template.rarity === 'EPIC'
        ? 4
        : 3;

    const newHero: OwnedHero = {
      instanceId: `hero_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      baseId: template.baseId,
      level: 1,
      rank: startRank,
      ascension: 0,
      skillBooks: 0,
      masteryScrolls: 0,
      capstone: 'NONE',
      autoPriority: 'SMART'
    };
    setRoster((prev) => [...prev, newHero]);
    setSelectedHeroForGear(newHero.instanceId);
    setSummonHistory((prev) => [
      {
        id: `sm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        heroName: template.name,
        rarity: template.rarity,
        shard: selectedShard,
        wasPity: wasRareRare
      },
      ...prev.slice(0, 24)
    ]);
    setSummonBanner(
      `[${RARITY_LABELS[template.rarity].label}]: ${template.name} (${template.role})`
    );
  };

  const upgradeSkillBooks = (instanceId: string) => {
    const hero = roster.find((h) => h.instanceId === instanceId);
    if (!hero || (hero.skillBooks || 0) >= 8 || skillBooksPool <= 0) return;
    setSkillBooksPool((b) => Math.max(0, b - 1));
    setRoster((prev) =>
      prev.map((h) =>
        h.instanceId === instanceId ? { ...h, skillBooks: (h.skillBooks || 0) + 1 } : h
      )
    );
    setSummonBanner(`Навыки героя усилены книгой! Осталось книг: ${skillBooksPool - 1}`);
  };

  const awakenHeroStar = (instanceId: string) => {
    const hero = roster.find((h) => h.instanceId === instanceId);
    if (!hero || hero.rank >= 6) return;
    const starCost = 700 + (hero.rank - 3) * 500;
    if (silver < starCost) return;
    setSilver((s) => s - starCost);
    setRoster((prev) =>
      prev.map((h) => (h.instanceId === instanceId ? { ...h, rank: h.rank + 1 } : h))
    );
    setSummonBanner(`Ранг героя повышен до ${hero.rank + 1}★!`);
  };

  const salvageDuplicateHero = (instanceId: string) => {
    if (roster.length <= 1) return;
    const hero = roster.find((h) => h.instanceId === instanceId);
    if (!hero) return;
    const stats = getHeroFullStats(hero, artifacts, greatHall);
    const silverGain =
      stats.tpl.rarity === 'MYTHIC'
        ? 2500
        : stats.tpl.rarity === 'LEGENDARY'
        ? 1200
        : stats.tpl.rarity === 'EPIC'
        ? 600
        : 300;
    const dustGain =
      stats.tpl.rarity === 'MYTHIC'
        ? 80
        : stats.tpl.rarity === 'LEGENDARY'
        ? 45
        : stats.tpl.rarity === 'EPIC'
        ? 25
        : 12;

    setRoster((prev) => prev.filter((h) => h.instanceId !== instanceId));
    setTeamPresets((prev) =>
      prev.map((arr) => arr.filter((id) => id !== instanceId)) as [string[], string[], string[]]
    );
    setArtifacts((prev) =>
      prev.map((a) => (a.equippedBy === instanceId ? { ...a, equippedBy: undefined } : a))
    );
    setSilver((s) => s + silverGain);
    setForgeDust((d) => d + dustGain);
    if (stats.tpl.rarity === 'MYTHIC') grantShard('PRIMAL', 1);
    else if (stats.tpl.rarity === 'LEGENDARY') grantShard('VOID', 1);
    setSummonBanner(
      `Распылён ${stats.tpl.name}: +${silverGain} серебра, +${dustGain} пыли`
    );
  };

  const cycleAutoPriority = (instanceId: string) => {
    const order: AutoPriority[] = ['SMART', 'DEBUFF_FIRST', 'BUFF_FIRST', 'SAVE_A3'];
    setRoster((prev) =>
      prev.map((h) => {
        if (h.instanceId !== instanceId) return h;
        const curIdx = order.indexOf(h.autoPriority || 'SMART');
        return { ...h, autoPriority: order[(curIdx + 1) % order.length] };
      })
    );
  };

  const upgradeHeroLevel = (instanceId: string, step = 1) => {
    const hero = roster.find((h) => h.instanceId === instanceId);
    if (!hero || hero.level >= MAX_HERO_LEVEL) return;
    let curLvl = hero.level;
    let spent = 0;
    let gained = 0;

    for (let i = 0; i < step && curLvl < MAX_HERO_LEVEL; i++) {
      const cost = 200 + curLvl * 85;
      if (silver - spent < cost) break;
      spent += cost;
      curLvl += 1;
      gained += 1;
    }

    if (gained > 0) {
      setSilver((s) => s - spent);
      setRoster((prev) =>
        prev.map((h) => (h.instanceId === instanceId ? { ...h, level: curLvl } : h))
      );
    }
  };

  const forgeItemInSmithy = () => {
    const cost =
      forgeRarity === 'MYTHIC'
        ? 2000
        : forgeRarity === 'LEGENDARY'
        ? 1250
        : forgeRarity === 'EPIC'
        ? 750
        : 400;
    if (silver < cost) return;
    setSilver((s) => s - cost);
    const created = generateArtifact(Math.max(1, dungeonStage), forgeSetId, forgeSlot, forgeRarity);
    setArtifacts((prev) => [...prev, created]);
    setSummonBanner(`Выковано: ${created.name} [${ITEM_RARITY_INFO[created.rarity].label}]`);
  };

  const rerollSubStat = (artId: string, idx: number) => {
    const dustCost = 25;
    if (forgeDust < dustCost) {
      setSummonBanner(`Нужно ${dustCost} пыли для перековки доп. стата!`);
      return;
    }
    setForgeDust((d) => d - dustCost);
    setArtifacts((prev) =>
      prev.map((a) => {
        if (a.id !== artId) return a;
        const mult = ITEM_RARITY_INFO[a.rarity].statMult;
        const replacement = rollRandomSubStats(1, mult)[0];
        const nextSubs = [...(a.subStats || [])];
        nextSubs[idx] = replacement;
        return { ...a, subStats: nextSubs };
      })
    );
  };

  const autoEquipBestForHero = (heroInstanceId: string) => {
    const hero = roster.find((h) => h.instanceId === heroInstanceId);
    if (!hero) return;
    const scoreArt = (a: Artifact) => {
      const b = getArtifactScaledBonus(a);
      const rBonus = ITEM_RARITY_INFO[a.rarity].statMult * 40;
      return (
        b.atk * 1.4 +
        b.hp * 0.12 +
        b.def * 1.1 +
        b.spd * 12 +
        b.critDmg * 8 +
        b.acc * 5 +
        rBonus
      );
    };

    const pickIds = new Set<string>();
    for (const sl of ALL_GEAR_SLOTS) {
      const candidates = artifacts.filter(
        (a) => a.slot === sl && (!a.equippedBy || a.equippedBy === heroInstanceId)
      );
      if (candidates.length > 0) {
        const best = [...candidates].sort((a, b) => scoreArt(b) - scoreArt(a))[0];
        pickIds.add(best.id);
      }
    }

    setArtifacts((prev) =>
      prev.map((a) => {
        if (pickIds.has(a.id)) return { ...a, equippedBy: heroInstanceId };
        if (a.equippedBy === heroInstanceId) return { ...a, equippedBy: undefined };
        return a;
      })
    );
  };

  const toggleEquipArtifact = (artId: string, heroInstanceId: string) => {
    setArtifacts((prev) =>
      prev.map((a) => {
        if (a.id !== artId) return a;
        if (a.equippedBy === heroInstanceId) {
          return { ...a, equippedBy: undefined };
        }
        return { ...a, equippedBy: heroInstanceId };
      })
    );
  };

  const unequipAllFromHero = (heroInstanceId: string) => {
    setArtifacts((prev) =>
      prev.map((a) => (a.equippedBy === heroInstanceId ? { ...a, equippedBy: undefined } : a))
    );
  };

  const upgradeArtifact = (artId: string) => {
    const art = artifacts.find((a) => a.id === artId);
    if (!art || art.level >= MAX_GEAR_LEVEL) return;
    const cost = 200 + (art.level - 1) * 125;
    if (silver < cost) return;
    setSilver((s) => s - cost);
    setForgeDust((d) => d + 5);
    setArtifacts((prev) =>
      prev.map((a) => (a.id === artId ? { ...a, level: a.level + 1 } : a))
    );
  };

  const toggleHeroInTeam = (instanceId: string) => {
    setTeamPresets((prev) => {
      const curList = prev[activePresetIdx] || [];
      let nextList: string[];
      if (curList.includes(instanceId)) {
        if (curList.length <= 1) return prev;
        nextList = curList.filter((id) => id !== instanceId);
      } else if (curList.length >= 4) {
        nextList = [...curList.slice(1), instanceId];
      } else {
        nextList = [...curList, instanceId];
      }
      const copy: [string[], string[], string[]] = [prev[0], prev[1], prev[2]];
      copy[activePresetIdx] = nextList;
      return copy;
    });
  };

  const buildActivePlayerTeam = (preserveHpFrom?: BattleUnit[]): BattleUnit[] => {
    const chosen = roster.filter((h) => teamIds.includes(h.instanceId)).slice(0, 4);
    const list = chosen.length > 0 ? chosen : roster.slice(0, 4);
    const leaderStats = getHeroFullStats(list[0], artifacts, greatHall);
    const leaderAura = {
      auraType: leaderStats.tpl.auraType,
      auraValue: leaderStats.tpl.auraValue
    };

    return list.map((h, idx) => {
      const built = buildBattleUnitFromOwned(h, artifacts, idx, leaderAura, greatHall);
      const prevUnit = preserveHpFrom?.find(
        (u) => u.team === 'PLAYER' && u.heroInstanceId === h.instanceId && !u.isDead
      );
      if (prevUnit) {
        return {
          ...built,
          currentHp: Math.min(built.maxHp, prevUnit.currentHp),
          shieldHp: prevUnit.shieldHp,
          effects: prevUnit.effects
        };
      }
      return built;
    });
  };

  const startBattle = (
    selectedMode: BattleMode,
    levelNum = 1,
    waveNum: 1 | 2 | 3 = 1,
    carryTeam?: BattleUnit[]
  ) => {
    if (!carryTeam) {
      if (selectedMode === 'CLAN_BOSS') {
        if (cbKeys <= 0) {
          setSummonBanner('Нет ключей Кланового Босса! Пополни их в Магазине.');
          return;
        }
        setCbKeys((k) => Math.max(0, k - 1));
      } else {
        const eCost =
          selectedMode === 'CAMPAIGN'
            ? DIFFICULTY_INFO[difficulty].energyCost
            : selectedMode === 'ARENA'
            ? 10
            : 14;
        if (energy < eCost) {
          setSummonBanner(`Нужно ${eCost} ⚡ энергии! Пополни энергию в Магазине.`);
          return;
        }
        setEnergy((e) => Math.max(0, e - eCost));
      }
    }

    busyRef.current = false;
    setMode(selectedMode);
    if (selectedMode === 'CAMPAIGN') {
      setStage(levelNum);
      setCampaignWave(waveNum);
    }
    if (isDungeonMode(selectedMode)) setDungeonStage(levelNum);
    if (selectedMode === 'DOOM_TOWER') setTowerFloor(levelNum);

    setActiveUid(null);
    setAttackingUid(null);
    setHitUids(new Set());
    setArenaShake(false);
    setWinner(null);
    setRewardText('');
    setInspectedSkillDesc('');
    if (!carryTeam) {
      setTotalBossDamage(0);
      totalBossDamageRef.current = 0;
      setBossTurnsCount(0);
      bossTurnsRef.current = 0;
      setCombatStats({});
    }

    let enemies: BattleUnit[];
    if (selectedMode === 'CLAN_BOSS') {
      enemies = createClanBossEnemies(cbDifficulty);
    } else if (selectedMode === 'ARENA') {
      enemies = createArenaRivals(arenaRating);
    } else if (selectedMode === 'DUNGEON_DRAGON') {
      enemies = createDungeonEnemies('DRAGON', levelNum);
    } else if (selectedMode === 'DUNGEON_GOLEM') {
      enemies = createDungeonEnemies('GOLEM', levelNum);
    } else if (selectedMode === 'DUNGEON_KNIGHT') {
      enemies = createDungeonEnemies('FIRE_KNIGHT', levelNum);
    } else if (selectedMode === 'DUNGEON_SPIDER') {
      enemies = createDungeonEnemies('SPIDER', levelNum);
    } else if (selectedMode === 'DOOM_TOWER') {
      enemies = createDoomTowerEnemies(levelNum);
    } else {
      enemies = createCampaignWave(levelNum, waveNum, difficulty);
    }

    setTargetEnemyUid(enemies[0]?.uid || '');
    setLog(
      selectedMode === 'CLAN_BOSS'
        ? `Клан-Босс (${CB_DIFFICULTY_INFO[cbDifficulty].label}): ярость растёт каждые 3 хода!`
        : selectedMode === 'ARENA'
        ? `Арена (${arenaRating} оч.) — бой против отряда соперника`
        : isDungeonMode(selectedMode)
        ? `${DUNGEON_META[selectedDungeon].label} — Этаж ${levelNum} (${DUNGEON_META[selectedDungeon].hint})`
        : selectedMode === 'DOOM_TOWER'
        ? `Роковая Башня — Этаж ${levelNum}`
        : `Кампания (${DIFFICULTY_INFO[difficulty].label}) — Этап ${levelNum} (Волна ${waveNum}/3)`
    );
    setUnits([...buildActivePlayerTeam(carryTeam), ...enemies]);
    setScreen('BATTLE');
  };

  const runDailyContract = () => {
    setContractsDone((c) => c + 1);
    const silverGain = 700 + contractsDone * 140;
    const gemGain = 25;
    setSilver((s) => s + silverGain);
    setGems((g) => g + gemGain);
    grantShard('ANCIENT', 1);
    setSummonBanner(
      `Контракт выполнен: +${silverGain} серебра, +${gemGain} 💎 и +1 Древний осколок`
    );
  };

  const claimMissionReward = (
    missionId: string,
    curVal: number,
    targetVal: number,
    rewardFn: () => void,
    label: string
  ) => {
    if (claimedMissionIds.includes(missionId) || curVal < targetVal) return;
    setClaimedMissionIds((prev) => [...prev, missionId]);
    rewardFn();
    setSummonBanner(`Награда получена: ${label}`);
  };

  const finishBattleWithResult = (side: 'PLAYER' | 'ENEMY') => {
    if (mode === 'CAMPAIGN' && side === 'PLAYER' && campaignWave < 3) {
      if (busyRef.current) return;
      busyRef.current = true;
      const nextWave = (campaignWave + 1) as 2 | 3;
      setLog(`Волна ${campaignWave}/3 зачищена! Переход на Волну ${nextWave}/3 этапа ${stage}...`);
      setTimeout(() => {
        startBattle('CAMPAIGN', stage, nextWave, unitsRef.current);
      }, 650);
      return;
    }

    setWinner(side);
    if (side === 'PLAYER') {
      setBattlesWonCount((w) => w + 1);
    }

    if (mode === 'ARENA') {
      if (side === 'PLAYER') {
        const nextRating = arenaRating + 28;
        setArenaRating(nextRating);
        setSilver((s) => s + 550);
        setGems((g) => g + 20);
        setForgeDust((d) => d + 20);
        setRewardText(
          `Победа на Арене! Рейтинг ${nextRating} (+28) • +550 серебра • +20 💎 • +20 пыли`
        );
      } else {
        const nextRating = Math.max(800, arenaRating - 12);
        setArenaRating(nextRating);
        setRewardText(`Поражение на Арене (${nextRating} оч.) — проверь скорость и залив пачки`);
      }
      return;
    }

    if (mode === 'CLAN_BOSS') {
      const dmg = totalBossDamageRef.current;
      setBestBossDamage((prev) => Math.max(prev, dmg));
      const cfg = CB_DIFFICULTY_INFO[cbDifficulty];
      const earnedSilver = Math.max(300, Math.round((dmg / 85) * cfg.rewardMult));
      const earnedGems = Math.min(120, Math.round((15 + Math.floor(dmg / 8000)) * cfg.rewardMult));
      setSilver((s) => s + earnedSilver);
      setGems((g) => g + earnedGems);
      setRewardText(
        `${cfg.chestLabel} • Урон: ${dmg.toLocaleString('ru-RU')} | +${earnedSilver} серебра • +${earnedGems} 💎`
      );
      return;
    }

    if (isDungeonMode(mode)) {
      if (side === 'PLAYER') {
        const setPool: GearSetId[] =
          mode === 'DUNGEON_DRAGON'
            ? ['SET_01', 'SET_04', 'SET_20']
            : mode === 'DUNGEON_KNIGHT'
            ? ['SET_08', 'SET_09', 'SET_13']
            : mode === 'DUNGEON_GOLEM'
            ? ['SET_05', 'SET_06', 'SET_10']
            : ['SET_02', 'SET_03', 'SET_11'];
        const pickedSet = setPool[Math.floor(Math.random() * setPool.length)];
        const drop = generateArtifact(dungeonStage, pickedSet);
        const dropLabel = acceptDroppedArtifact(drop);
        const earnedSilver = 450 + dungeonStage * 160;
        const earnedGems = 15 + dungeonStage * 3;
        setSilver((s) => s + earnedSilver);
        setGems((g) => g + earnedGems);
        setDungeonStage((st) => Math.min(25, st + 1));
        setRewardText(
          `Дроп: ${dropLabel} • +${earnedSilver} серебра • +${earnedGems} 💎`
        );
      } else {
        setRewardText('Босс подземелья оказался сильнее — качни уровень, сеты и меткость');
      }
      return;
    }

    if (mode === 'DOOM_TOWER') {
      if (side === 'PLAYER') {
        const earnedSilver = 450 + towerFloor * 160;
        const earnedGems = 20 + towerFloor * 3;
        setSilver((s) => s + earnedSilver);
        setGems((g) => g + earnedGems);
        setTowerFloor((f) => Math.min(50, f + 1));
        setRewardText(`Этаж Башни пройден! +${earnedSilver} серебра • +${earnedGems} 💎`);
      } else {
        setRewardText('На этом этаже Роковой Башни нужен более высокий урон или контроль');
      }
      return;
    }

    if (side === 'PLAYER') {
      const diffMult = DIFFICULTY_INFO[difficulty].rewardMult;
      const earnedSilver = Math.round((550 + stage * 230) * diffMult);
      const earnedGems = Math.round((15 + stage * 3) * diffMult);
      setSilver((s) => s + earnedSilver);
      setGems((g) => g + earnedGems);
      setStage((st) => Math.min(12, st + 1));
      setRewardText(`Этап зачищен! +${earnedSilver} серебра • +${earnedGems} 💎`);
    } else {
      setRewardText('Прокачай героев, надень шмот или смени состав пачки');
    }
  };

  useEffect(() => {
    if (screen !== 'BATTLE' || units.length === 0) return;
    const cur = units.find((u) => u.uid === targetEnemyUid);
    if (!cur || cur.isDead) {
      const next = units.find((u) => u.team === 'ENEMY' && !u.isDead);
      if (next) setTargetEnemyUid(next.uid);
    }
  }, [units, targetEnemyUid, screen]);

  useEffect(() => {
    if (screen !== 'BATTLE' || activeUid || winner || busyRef.current || units.length === 0) return;

    const timer = setInterval(() => {
      if (busyRef.current) return;
      setUnits((prev) => {
        const alive = prev.filter((u) => !u.isDead);
        if (!alive.some((u) => u.team === 'PLAYER')) {
          setTimeout(() => finishBattleWithResult('ENEMY'), 20);
          return prev;
        }
        if (!alive.some((u) => u.team === 'ENEMY')) {
          setTimeout(() => finishBattleWithResult('PLAYER'), 20);
          return prev;
        }

        const ready = alive
          .filter((u) => u.turnMeter >= 100)
          .sort((a, b) => b.turnMeter - a.turnMeter);

        if (ready.length > 0) {
          const next = ready[0];
          setTimeout(() => beginTurn(next.uid), 10);
          return prev;
        }

        return prev.map((u) =>
          u.isDead ? u : { ...u, turnMeter: u.turnMeter + getEffectiveSpeed(u) * 0.06 }
        );
      });
    }, Math.max(16, 42 / speedMult));

    return () => clearInterval(timer);
  }, [screen, activeUid, winner, speedMult, units.length, campaignWave]);

  const beginTurn = (uid: string) => {
    if (busyRef.current) return;
    let stunned = false;
    let diedPoison = false;

    setUnits((prev) =>
      prev.map((u) => {
        if (u.uid !== uid) return u;
        let hp = u.currentHp;
        let shield = u.shieldHp;
        let nextAtk = u.atk;
        const nextVuln = u.vulnerableTurns && u.vulnerableTurns > 0 ? u.vulnerableTurns - 1 : 0;

        if (mode === 'CLAN_BOSS' && u.team === 'ENEMY') {
          const nextCount = bossTurnsRef.current + 1;
          bossTurnsRef.current = nextCount;
          setBossTurnsCount(nextCount);
          if (nextCount % 3 === 0) {
            addPop(u.uid, 'ЯРОСТЬ КБ!', '#f43f5e');
          }
          nextAtk = Math.round(
            CB_DIFFICULTY_INFO[cbDifficulty].atk * (1 + Math.floor(nextCount / 3) * 0.12)
          );
        }

        const poisons = u.effects.filter((e) => e.type === 'POISON').length;
        if (poisons > 0) {
          const hasDefDown = u.effects.some((e) => e.type === 'DEF_DOWN');
          const vexBonus = hasDefDown ? 1.2 : 1;
          const poisBonus = 1 + (u.poisonPower || 0) / 100;
          const dmg = Math.round(u.maxHp * 0.05 * poisons * vexBonus * poisBonus);
          hp = Math.max(0, hp - dmg);
          if (u.team === 'ENEMY') {
            setTotalBossDamage((d) => d + dmg);
          }
          addPop(u.uid, `-${dmg} ЯД`, '#84cc16');
        }

        const burns = u.effects.filter((e) => e.type === 'HP_BURN').length;
        if (burns > 0 && hp > 0) {
          const burnDmg = Math.round(u.maxHp * 0.04 * burns);
          hp = Math.max(0, hp - burnDmg);
          if (u.team === 'ENEMY') {
            setTotalBossDamage((d) => d + burnDmg);
          }
          addPop(u.uid, `-${burnDmg} ОЖОГ`, '#fb923c');
        }

        if (hp <= 0) {
          diedPoison = true;
          return {
            ...u,
            currentHp: 0,
            shieldHp: 0,
            isDead: true,
            turnMeter: 0,
            effects: []
          };
        }

        if (u.heroInstanceId?.includes('bastion') || u.heroInstanceId?.includes('aegis')) {
          const shieldAmt = Math.round(u.maxHp * 0.12);
          shield += shieldAmt;
          addPop(u.uid, `+${shieldAmt} ЩИТ`, '#fb923c');
          recordStat(u.uid, u.name, 0, shieldAmt);
        }

        if (u.effects.some((e) => e.type === 'STUN' || e.type === 'FREEZE')) {
          stunned = true;
          addPop(u.uid, 'КОНТРОЛЬ!', '#f59e0b');
        }

        const updatedEffects = u.effects
          .map((e) => ({ ...e, turns: e.turns - 1 }))
          .filter((e) => e.turns > 0);

        if (!updatedEffects.some((e) => e.type === 'SHIELD')) {
          shield = 0;
        }

        return {
          ...u,
          atk: nextAtk,
          vulnerableTurns: nextVuln,
          currentHp: hp,
          shieldHp: shield,
          effects: updatedEffects,
          skills: u.skills.map((s) => ({
            ...s,
            currentCooldown: Math.max(0, s.currentCooldown - 1)
          }))
        };
      })
    );

    setTimeout(() => {
      if (diedPoison) {
        setLog('Боец погиб от периодического урона!');
        setActiveUid(null);
        return;
      }
      if (stunned) {
        setLog('Пропуск хода (Контроль)');
        finishTurn(uid);
        return;
      }
      setActiveUid(uid);
      setInspectedSkillDesc('');
      const actor = unitsRef.current.find((u) => u.uid === uid);
      if (!actor) return;
      setLog(`Ходит: ${actor.name} (${actor.role})`);

      if (actor.team === 'ENEMY' || isAuto) {
        setTimeout(() => {
          castSkill(actor, pickAutoSkill(actor));
        }, Math.max(160, 420 / speedMult));
      }
    }, Math.max(100, 220 / speedMult));
  };

  const finishTurn = (uid: string) => {
    setUnits((prev) => prev.map((u) => (u.uid === uid ? { ...u, turnMeter: 0 } : u)));
    setActiveUid(null);
    busyRef.current = false;
  };

  const castSkill = (caster: BattleUnit, skill: Skill) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setAttackingUid(caster.uid);
    setLog(`${caster.name}: «${skill.name}»`);

    setTimeout(() => {
      setUnits((prev) => {
        const allies = prev.filter((u) => u.team === caster.team && !u.isDead);
        const enemies = prev.filter((u) => u.team !== caster.team && !u.isDead);

        let targets: BattleUnit[] = [];
        if (skill.targetType === 'ALL_ALLIES') targets = allies;
        else if (skill.targetType === 'ALL_ENEMIES') targets = enemies;
        else {
          if (caster.team === 'PLAYER') {
            const chosen = enemies.find((e) => e.uid === targetEnemyUid) || enemies[0];
            if (chosen) targets = [chosen];
          } else {
            const weakest = [...enemies].sort((a, b) => a.currentHp - b.currentHp)[0];
            if (weakest) targets = [weakest];
          }
        }
        const targetIds = new Set(targets.map((t) => t.uid));

        if (skill.targetType !== 'ALL_ALLIES' && targets.length > 0) {
          triggerHits(
            targets.map((t) => t.uid),
            skill.cooldown >= 3 || skill.targetType === 'ALL_ENEMIES'
          );
        }

        let totalDealtByCaster = 0;
        let anyCritLanded = false;
        const counterQueue: { defender: BattleUnit; attacker: BattleUnit }[] = [];

        const nextUnits = prev.map((u) => {
          let next =
            u.uid === caster.uid
              ? {
                  ...u,
                  skills: u.skills.map((s) =>
                    s.id === skill.id ? { ...s, currentCooldown: skill.cooldown } : s
                  )
                }
              : u;

          if (!targetIds.has(next.uid)) return next;

          if (skill.targetType === 'ALL_ALLIES') {
            if (skill.cleanseDebuffs) {
              next = {
                ...next,
                effects: next.effects.filter((e) => !e.isDebuff)
              };
              addPop(next.uid, 'ОЧИЩЕНО', '#38bdf8');
            }
            if (skill.tmChange) {
              next = { ...next, turnMeter: Math.min(120, next.turnMeter + skill.tmChange) };
              addPop(next.uid, `+${skill.tmChange}% ХОД`, '#38bdf8');
            }
            if (skill.healPercent) {
              const seraphBonus = caster.heroInstanceId?.includes('seraph') ? 1.14 : 1;
              const gearHealBonus = 1 + (caster.healBonus || 0) / 100;
              const heal = Math.round(
                next.maxHp * (skill.healPercent / 100) * seraphBonus * gearHealBonus
              );
              next = { ...next, currentHp: Math.min(next.maxHp, next.currentHp + heal) };
              addPop(next.uid, `+${heal}`, '#4ade80');
              recordStat(caster.uid, caster.name, 0, heal);
            }
            if (skill.applyEffect) {
              const eff = skill.applyEffect;
              const addedShield = eff.shieldPercentHp
                ? Math.round(next.maxHp * (eff.shieldPercentHp / 100))
                : 0;
              if (addedShield > 0) {
                addPop(next.uid, `+${addedShield} ЩИТ`, '#fb923c');
              }
              next = {
                ...next,
                shieldHp: next.shieldHp + addedShield,
                effects: [
                  ...next.effects.filter((e) => e.type !== eff.type),
                  { type: eff.type, turns: eff.turns, isDebuff: false }
                ]
              };
            }
            return next;
          }

          const hits = skill.hits || 1;
          let totalDmg = 0;
          let crit = false;
          let weak = false;
          const bonusDebuffChance = caster.heroInstanceId?.includes('borg') ? 12 : 0;

          for (let i = 0; i < hits; i++) {
            const res = calculateDamage(
              caster,
              next,
              skill.multiplier,
              skill.scaling,
              skill.ignoreDefPct || 0
            );
            totalDmg += res.damage;
            if (res.isCrit) {
              crit = true;
              anyCritLanded = true;
            }
            if (res.isWeak) weak = true;

            if (skill.applyEffect && skill.applyEffect.isDebuff) {
              if (
                checkDebuffLanded(
                  caster.acc,
                  next.res,
                  skill.applyEffect.chance,
                  bonusDebuffChance,
                  caster.controlAcc
                )
              ) {
                const stack = skill.applyEffect.type === 'POISON';
                const baseEff = stack
                  ? next.effects
                  : next.effects.filter((e) => e.type !== skill.applyEffect!.type);
                next = {
                  ...next,
                  effects: [
                    ...baseEff,
                    { type: skill.applyEffect.type, turns: skill.applyEffect.turns, isDebuff: true }
                  ]
                };
              } else {
                addPop(next.uid, 'СОПР.', '#94a3b8');
              }
            }
          }

          if (
            next.bossMechanics === 'FIRE_KNIGHT' &&
            (next.bossShieldHits || 0) > 0 &&
            caster.team === 'PLAYER'
          ) {
            const leftShield = Math.max(0, (next.bossShieldHits || 0) - hits);
            next = { ...next, bossShieldHits: leftShield };
            addPop(next.uid, leftShield === 0 ? 'ЩИТ СБИТ!' : `ЩИТ -${hits}`, '#f97316');
          }

          if (skill.detonatePoisons) {
            const poisonCount = next.effects.filter((e) => e.type === 'POISON').length;
            if (poisonCount > 0) {
              const detDmg = Math.round(next.maxHp * 0.04 * poisonCount);
              totalDmg += detDmg;
              next = {
                ...next,
                effects: next.effects.filter((e) => e.type !== 'POISON')
              };
              addPop(next.uid, `ВЗРЫВ -${detDmg}`, '#a3e635');
            }
          }

          if (skill.tmChange && skill.tmChange < 0) {
            next = { ...next, turnMeter: Math.max(0, next.turnMeter + skill.tmChange) };
          }

          const dmgResult = applyDamageWithShield(next, totalDmg);
          totalDealtByCaster += totalDmg;

          if (caster.team === 'PLAYER' && next.team === 'ENEMY') {
            setTotalBossDamage((d) => d + dmgResult.actualHpLoss);
          }

          addPop(
            next.uid,
            crit ? `КРИТ -${totalDmg}` : weak ? `СЛАБ -${totalDmg}` : `-${totalDmg}`,
            crit ? '#facc15' : weak ? '#94a3b8' : '#f87171'
          );

          const finalHp = dmgResult.newHp;
          if (
            finalHp > 0 &&
            next.team === 'PLAYER' &&
            caster.team === 'ENEMY' &&
            (next.counterChance || 0) > 0 &&
            Math.random() * 100 < (next.counterChance || 0)
          ) {
            counterQueue.push({ defender: next, attacker: caster });
          }

          return {
            ...next,
            currentHp: finalHp,
            shieldHp: dmgResult.newShield,
            isDead: finalHp <= 0,
            effects: finalHp <= 0 ? [] : dmgResult.updatedEffects
          };
        });

        recordStat(caster.uid, caster.name, totalDealtByCaster, 0);

        const withCounters = nextUnits.map((u) => {
          const cItem = counterQueue.find((cq) => cq.attacker.uid === u.uid);
          if (!cItem || u.isDead) return u;
          const cDmg = Math.max(1, Math.round(cItem.defender.atk * 1.1));
          const res = applyDamageWithShield(u, cDmg);
          addPop(cItem.defender.uid, 'КОНТРА!', '#38bdf8');
          addPop(u.uid, `-${cDmg}`, '#fb923c');
          recordStat(cItem.defender.uid, cItem.defender.name, cDmg, 0);
          if (u.team === 'ENEMY') {
            setTotalBossDamage((d) => d + res.actualHpLoss);
          }
          return {
            ...u,
            currentHp: res.newHp,
            shieldHp: res.newShield,
            isDead: res.newHp <= 0
          };
        });

        return withCounters.map((u) => {
          if (u.uid !== caster.uid || u.isDead) return u;
          let updated = { ...u };
          if (updated.lifestealPct && totalDealtByCaster > 0) {
            const vampHeal = Math.max(
              1,
              Math.round(totalDealtByCaster * (updated.lifestealPct / 100))
            );
            updated.currentHp = Math.min(updated.maxHp, updated.currentHp + vampHeal);
            recordStat(u.uid, u.name, 0, vampHeal);
          }
          if (updated.heroInstanceId?.includes('mort') && anyCritLanded) {
            updated.turnMeter = Math.min(120, updated.turnMeter + 10);
          }
          return updated;
        });
      });

      setTimeout(() => {
        setAttackingUid(null);
        finishTurn(caster.uid);
      }, Math.max(200, 420 / speedMult));
    }, Math.max(160, 320 / speedMult));
  };

  const inspectedHeroObj = inspectedHeroId
    ? roster.find((h) => h.instanceId === inspectedHeroId) || null
    : null;
  const inspectedHeroFull = inspectedHeroObj
    ? getHeroFullStats(inspectedHeroObj, artifacts, greatHall)
    : null;

  const renderInspectModal = () => {
    if (!inspectedHeroObj || !inspectedHeroFull) return null;
    const rInfo = RARITY_LABELS[inspectedHeroFull.tpl.rarity];
    return (
      <div
        onClick={() => setInspectedHeroId(null)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(9, 13, 22, 0.88)',
          zIndex: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: 520,
            maxHeight: '88dvh',
            overflowY: 'auto',
            background: '#0f172a',
            border: `1.5px solid ${rInfo.color}`,
            borderRadius: 12,
            padding: 12,
            color: '#f8fafc',
            fontSize: 10
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8
            }}
          >
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Stickman
                miniModel={inspectedHeroFull.tpl.model}
                miniColor={rInfo.color}
                miniRarity={inspectedHeroFull.tpl.rarity}
                miniAffinity={inspectedHeroFull.tpl.affinity}
                visualSeed={inspectedHeroFull.tpl.visualSeed}
              />
              <div>
                <div style={{ fontSize: 13, fontWeight: 900, color: rInfo.color }}>
                  {inspectedHeroFull.tpl.name} {'★'.repeat(inspectedHeroObj.rank)}
                </div>
                <div style={{ color: '#94a3b8' }}>
                  Ур.{inspectedHeroObj.level}/{MAX_HERO_LEVEL} • {inspectedHeroFull.tpl.role} •{' '}
                  {inspectedHeroFull.tpl.auraLabel}
                </div>
              </div>
            </div>
            <button
              onClick={() => setInspectedHeroId(null)}
              style={{
                background: '#1e293b',
                color: '#fbbf24',
                border: '1px solid #334155',
                borderRadius: 6,
                padding: '3px 8px',
                fontWeight: 900
              }}
            >
              ✕
            </button>
          </div>

          <div
            style={{
              background: '#090d16',
              border: '1px solid #1e293b',
              borderRadius: 8,
              padding: 8,
              marginBottom: 8,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 4
            }}
          >
            <div>
              HP: <b>{inspectedHeroFull.maxHp}</b>
            </div>
            <div>
              ATK: <b>{inspectedHeroFull.atk}</b>
            </div>
            <div>
              DEF: <b>{inspectedHeroFull.def}</b>
            </div>
            <div>
              SPD: <b>{inspectedHeroFull.spd}</b>
            </div>
            <div>
              Крит:{' '}
              <b>
                {inspectedHeroFull.critRate}% / {inspectedHeroFull.critDmg}%
              </b>
            </div>
            <div>
              Метк / Сопр:{' '}
              <b>
                {inspectedHeroFull.acc} / {inspectedHeroFull.res}
              </b>
            </div>
            <div>
              Пробой: <b>{inspectedHeroFull.armorPen}%</b>
            </div>
            <div>
              Яды: <b>+{inspectedHeroFull.poisonPower}%</b>
            </div>
            <div>
              Боссы: <b>+{inspectedHeroFull.bossBonus}%</b>
            </div>
          </div>

          <div style={{ fontWeight: 900, color: '#fbbf24', marginBottom: 4 }}>
            Навыки и пассивка
          </div>
          <div style={{ background: '#090d16', borderRadius: 8, padding: 7, marginBottom: 8 }}>
            <div style={{ color: '#fde047', fontWeight: 800 }}>
              Пасс ({inspectedHeroFull.tpl.passiveName}): {inspectedHeroFull.tpl.passiveHint}
            </div>
            {inspectedHeroFull.tpl.skills.map((sItem, i) => (
              <div key={sItem.id} style={{ marginTop: 3, color: '#cbd5e1' }}>
                <b>
                  A{i + 1} «{sItem.name}»
                </b>{' '}
                ({sItem.effectHint}) — {sItem.description}
              </div>
            ))}
          </div>

          <div style={{ fontWeight: 900, color: '#4ade80', marginBottom: 4 }}>
            Надето предметов ({inspectedHeroFull.equipped.length}/9)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {inspectedHeroFull.equipped.length === 0 ? (
              <span style={{ color: '#94a3b8' }}>Слоты пока пусты</span>
            ) : (
              inspectedHeroFull.equipped.map((eq) => (
                <span
                  key={eq.id}
                  style={{
                    background: '#090d16',
                    border: `1px solid ${ITEM_RARITY_INFO[eq.rarity].color}`,
                    borderRadius: 6,
                    padding: '2px 6px',
                    fontSize: 9,
                    color: ITEM_RARITY_INFO[eq.rarity].color
                  }}
                >
                  {eq.name} +{eq.level}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  if (screen === 'SHOP') {
    const missions = [
      {
        id: 'm_wins_3',
        title: 'Победы в боях (3)',
        cur: battlesWonCount,
        target: 3,
        rewardLabel: '+900 серебра, +40 💎',
        apply: () => {
          setSilver((s) => s + 900);
          setGems((g) => g + 40);
        }
      },
      {
        id: 'm_summon_3',
        title: 'Призывы героев (3)',
        cur: summonsCount,
        target: 3,
        rewardLabel: '+2 книги, +45 пыли',
        apply: () => {
          setSkillBooksPool((b) => b + 2);
          setForgeDust((d) => d + 45);
        }
      },
      {
        id: 'm_contracts_2',
        title: 'Выполнено контрактов (2)',
        cur: contractsDone,
        target: 2,
        rewardLabel: '+1 Тёмный осколок, +60 ⚡',
        apply: () => {
          grantShard('VOID', 1);
          setEnergy((e) => Math.min(MAX_ENERGY, e + 60));
        }
      }
    ];

    return (
      <div
        style={{
          width: '100vw',
          height: '100dvh',
          background: 'linear-gradient(180deg, #0f172a 0%, #090d16 100%)',
          color: '#f8fafc',
          padding: '8px 14px',
          boxSizing: 'border-box',
          fontFamily: 'system-ui, sans-serif',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          overflowY: 'auto'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={() => setScreen('MENU')}
            style={{
              background: '#1e293b',
              color: '#fbbf24',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '4px 10px',
              fontWeight: 900,
              fontSize: 11
            }}
          >
            ← Меню
          </button>
          <span style={{ fontWeight: 900, fontSize: 13, color: '#fbbf24' }}>
            МАГАЗИН РЕСУРСОВ И МИССИИ
          </span>
          <div style={{ display: 'flex', gap: 6, fontSize: 10, fontWeight: 800 }}>
            <span>🪙 {silver.toLocaleString('ru-RU')}</span>
            <span style={{ color: '#38bdf8' }}>💎 {gems}</span>
            <span style={{ color: '#4ade80' }}>
              ⚡ {energy}/{MAX_ENERGY}
            </span>
            <span style={{ color: '#c084fc' }}>📘 {skillBooksPool}</span>
            <span style={{ color: '#fde047' }}>✨ {forgeDust}</span>
          </div>
        </div>

        {summonBanner && (
          <div
            style={{
              background: 'rgba(251, 191, 36, 0.14)',
              border: '1px solid #fbbf24',
              borderRadius: 8,
              padding: '5px 10px',
              fontSize: 10,
              color: '#fde047',
              fontWeight: 700
            }}
          >
            {summonBanner}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <div
            style={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: 10,
              padding: 9
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 11, color: '#4ade80' }}>Энергия и ключи</div>
            <div style={{ fontSize: 9, color: '#94a3b8', marginTop: 3 }}>
              Заправка для Кампании, Подземелий, Башни и Кланового Босса.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 }}>
              <button
                disabled={gems < 40 || energy >= MAX_ENERGY}
                onClick={() => {
                  setGems((g) => g - 40);
                  setEnergy((e) => Math.min(MAX_ENERGY, e + 60));
                  setSummonBanner('Заправлено +60 ⚡ энергии!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#4ade80',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 40 || energy >= MAX_ENERGY ? 0.5 : 1
                }}
              >
                +60 ⚡ Энергии (40 💎)
              </button>
              <button
                disabled={gems < 50 || cbKeys >= MAX_CB_KEYS}
                onClick={() => {
                  setGems((g) => g - 50);
                  setCbKeys((k) => Math.min(MAX_CB_KEYS, k + 2));
                  setSummonBanner('Получено +2 ключа Кланового Босса!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#f43f5e',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 50 || cbKeys >= MAX_CB_KEYS ? 0.5 : 1
                }}
              >
                +2 Ключа КБ (50 💎)
              </button>
            </div>
          </div>

          <div
            style={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: 10,
              padding: 9
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 11, color: '#38bdf8' }}>Осколки призыва</div>
            <div style={{ fontSize: 9, color: '#94a3b8', marginTop: 3 }}>
              Пополняй пул осколков под нужную редкость героев.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 }}>
              <button
                disabled={gems < 60}
                onClick={() => {
                  setGems((g) => g - 60);
                  grantShard('ANCIENT', 3);
                  setSummonBanner('Куплено +3 Древних осколка!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#38bdf8',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 60 ? 0.5 : 1
                }}
              >
                +3 Древних осколка (60 💎)
              </button>
              <button
                disabled={gems < 120}
                onClick={() => {
                  setGems((g) => g - 120);
                  grantShard('VOID', 2);
                  setSummonBanner('Куплено +2 Тёмных осколка!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#c084fc',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 120 ? 0.5 : 1
                }}
              >
                +2 Тёмных осколка (120 💎)
              </button>
              <button
                disabled={gems < 220}
                onClick={() => {
                  setGems((g) => g - 220);
                  grantShard('PRIMAL', 1);
                  setSummonBanner('Куплен +1 Первозданный осколок!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#f43f5e',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 220 ? 0.5 : 1
                }}
              >
                +1 Первозданный осколок (220 💎)
              </button>
            </div>
          </div>

          <div
            style={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: 10,
              padding: 9
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 11, color: '#fbbf24' }}>
              Книги, пыль и серебро
            </div>
            <div style={{ fontSize: 9, color: '#94a3b8', marginTop: 3 }}>
              Усиление навыков, перековка статов артефактов и серебро на прокачку.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 }}>
              <button
                disabled={gems < 75}
                onClick={() => {
                  setGems((g) => g - 75);
                  setSkillBooksPool((b) => b + 3);
                  setSummonBanner('Получено +3 книги навыков!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#c084fc',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 75 ? 0.5 : 1
                }}
              >
                +3 Книги навыков (75 💎)
              </button>
              <button
                disabled={gems < 55}
                onClick={() => {
                  setGems((g) => g - 55);
                  setForgeDust((d) => d + 60);
                  setSummonBanner('Получено +60 пыли перековки!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#fde047',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 55 ? 0.5 : 1
                }}
              >
                +60 Пыли кузницы (55 💎)
              </button>
              <button
                disabled={gems < 50}
                onClick={() => {
                  setGems((g) => g - 50);
                  setSilver((s) => s + 2500);
                  setSummonBanner('Получено +2 500 серебра!');
                }}
                style={{
                  background: '#1e293b',
                  color: '#fbbf24',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '5px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  opacity: gems < 50 ? 0.5 : 1
                }}
              >
                +2 500 Серебра (50 💎)
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            background: '#0f172a',
            border: '1px solid #334155',
            borderRadius: 10,
            padding: 9
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 11, color: '#38bdf8', marginBottom: 6 }}>
            Задачи и контракты прогресса
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {missions.map((m) => {
              const claimed = claimedMissionIds.includes(m.id);
              const ready = !claimed && m.cur >= m.target;
              return (
                <div
                  key={m.id}
                  style={{
                    background: '#090d16',
                    border: '1px solid #1e293b',
                    borderRadius: 8,
                    padding: 7,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    fontSize: 9
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 900, color: '#f8fafc' }}>{m.title}</div>
                    <div style={{ color: '#94a3b8', marginTop: 2 }}>
                      Прогресс: {Math.min(m.cur, m.target)}/{m.target} • {m.rewardLabel}
                    </div>
                  </div>
                  <button
                    disabled={!ready}
                    onClick={() =>
                      claimMissionReward(m.id, m.cur, m.target, m.apply, m.rewardLabel)
                    }
                    style={{
                      marginTop: 6,
                      background: claimed ? '#1e293b' : ready ? '#4ade80' : '#1e293b',
                      color: claimed ? '#64748b' : ready ? '#090d16' : '#94a3b8',
                      border: 'none',
                      borderRadius: 6,
                      padding: '4px 6px',
                      fontWeight: 900,
                      fontSize: 9
                    }}
                  >
                    {claimed ? 'Получено ✓' : ready ? 'Забрать награду' : 'В процессе'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'BACKUP') {
    const currentSnapshot = JSON.stringify(getCurrentSnapshot());

    const handleImport = () => {
      try {
        const parsed = JSON.parse(backupText);
        if (typeof parsed.silver === 'number') setSilver(parsed.silver);
        if (typeof parsed.gems === 'number') setGems(parsed.gems);
        if (typeof parsed.energy === 'number') setEnergy(parsed.energy);
        if (typeof parsed.cbKeys === 'number') setCbKeys(parsed.cbKeys);
        if (typeof parsed.skillBooksPool === 'number') setSkillBooksPool(parsed.skillBooksPool);
        if (typeof parsed.forgeDust === 'number') setForgeDust(parsed.forgeDust);
        if (typeof parsed.arenaRating === 'number') setArenaRating(parsed.arenaRating);
        if (typeof parsed.ancientShards === 'number') setAncientShards(parsed.ancientShards);
        if (typeof parsed.voidShards === 'number') setVoidShards(parsed.voidShards);
        if (typeof parsed.primalShards === 'number') setPrimalShards(parsed.primalShards);
        if (typeof parsed.sacredShards === 'number') setSacredShards(parsed.sacredShards);
        if (typeof parsed.stage === 'number') setStage(parsed.stage);
        if (parsed.difficulty) setDifficulty(parsed.difficulty);
        if (parsed.selectedDungeon) setSelectedDungeon(parsed.selectedDungeon);
        if (typeof parsed.dungeonStage === 'number') setDungeonStage(parsed.dungeonStage);
        if (typeof parsed.towerFloor === 'number') setTowerFloor(parsed.towerFloor);
        if (parsed.cbDifficulty) setCbDifficulty(parsed.cbDifficulty);
        if (typeof parsed.bestBossDamage === 'number') setBestBossDamage(parsed.bestBossDamage);
        if (Array.isArray(parsed.roster) && parsed.roster.length > 0) setRoster(parsed.roster);
        if (Array.isArray(parsed.teamPresets) && parsed.teamPresets.length === 3) {
          setTeamPresets(parsed.teamPresets);
        }
        if (Array.isArray(parsed.artifacts)) setArtifacts(parsed.artifacts);
        if (parsed.greatHall) setGreatHall(parsed.greatHall);
        if (Array.isArray(parsed.summonHistory)) setSummonHistory(parsed.summonHistory);
        setBackupStatus('Прогресс успешно загружен в активный аккаунт!');
      } catch {
        setBackupStatus('Ошибка: проверь формат JSON-строки.');
      }
    };

    return (
      <div
        style={{
          width: '100vw',
          height: '100dvh',
          background: '#090d16',
          color: '#f8fafc',
          padding: '8px 14px',
          boxSizing: 'border-box',
          fontFamily: 'system-ui, sans-serif',
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={() => setScreen('MENU')}
            style={{
              background: '#1e293b',
              color: '#fbbf24',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '4px 10px',
              fontWeight: 900,
              fontSize: 11
            }}
          >
            ← Меню
          </button>
          <span style={{ fontWeight: 900, fontSize: 13 }}>
            АККАУНТЫ И БЭКАП ({activeAccountId.replace('acc_', 'Аккаунт ')})
          </span>
          <span style={{ fontSize: 10, color: '#4ade80' }}>Автосохранение активно</span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {(['acc_1', 'acc_2', 'acc_3'] as const).map((accId, idx) => (
            <button
              key={accId}
              onClick={() => switchAccount(accId)}
              style={{
                background: activeAccountId === accId ? '#fbbf24' : '#1e293b',
                color: activeAccountId === accId ? '#090d16' : '#f8fafc',
                border: '1px solid #334155',
                borderRadius: 7,
                padding: '5px 10px',
                fontWeight: 900,
                fontSize: 10
              }}
            >
              {ACCOUNT_NAMES[idx]}
            </button>
          ))}
          <button
            onClick={() => {
              setBackupText(currentSnapshot);
              setBackupStatus('Свежий сейв выведен в поле ниже — скопируй его.');
            }}
            style={{
              background: '#38bdf8',
              color: '#090d16',
              border: 'none',
              borderRadius: 7,
              padding: '5px 10px',
              fontWeight: 900,
              fontSize: 10
            }}
          >
            Сформировать JSON
          </button>
          <button
            onClick={handleImport}
            style={{
              background: '#4ade80',
              color: '#090d16',
              border: 'none',
              borderRadius: 7,
              padding: '5px 10px',
              fontWeight: 900,
              fontSize: 10
            }}
          >
            Восстановить из текста
          </button>
        </div>

        {backupStatus && <div style={{ fontSize: 11, color: '#fbbf24' }}>{backupStatus}</div>}

        <textarea
          value={backupText || currentSnapshot}
          onChange={(e) => setBackupText(e.target.value)}
          style={{
            flex: 1,
            background: '#0f172a',
            color: '#cbd5e1',
            border: '1px solid #334155',
            borderRadius: 8,
            padding: 8,
            fontSize: 10,
            resize: 'none'
          }}
        />
      </div>
    );
  }

  if (screen === 'GEAR') {
    const targetHero = roster.find((h) => h.instanceId === selectedHeroForGear) || roster[0];
    const heroFull = getHeroFullStats(targetHero, artifacts, greatHall);
    const forgeCost =
      forgeRarity === 'MYTHIC'
        ? 2000
        : forgeRarity === 'LEGENDARY'
        ? 1250
        : forgeRarity === 'EPIC'
        ? 750
        : 400;

    const filteredArtifacts = artifacts.filter((a) => {
      if (gearSlotFilter !== 'ALL' && a.slot !== gearSlotFilter) return false;
      if (gearRarityFilter !== 'ALL' && a.rarity !== gearRarityFilter) return false;
      return true;
    });

    return (
      <div
        style={{
          width: '100vw',
          height: '100dvh',
          background: 'linear-gradient(180deg, #0f172a 0%, #090d16 100%)',
          color: '#f8fafc',
          padding: '8px 14px',
          boxSizing: 'border-box',
          fontFamily: 'system-ui, sans-serif',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {renderInspectModal()}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 5
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setScreen('MENU')}
              style={{
                background: '#1e293b',
                color: '#fbbf24',
                border: '1px solid #334155',
                borderRadius: 7,
                padding: '4px 10px',
                fontWeight: 900,
                fontSize: 11
              }}
            >
              ← Меню
            </button>
            <span style={{ fontWeight: 900, fontSize: 12 }}>
              КУЗНИЦА (20 СЕТОВ) • СЛОТЫ И БИЖУТЕРИЯ
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
            <button
              onClick={() => setInspectedHeroId(targetHero.instanceId)}
              style={{
                background: '#1e293b',
                color: '#fde047',
                border: '1px solid #334155',
                borderRadius: 7,
                padding: '3px 7px',
                fontSize: 9,
                fontWeight: 900
              }}
            >
              Осмотр
            </button>
            <button
              onClick={() => setAutoSellRare(!autoSellRare)}
              style={{
                background: autoSellRare ? '#4ade80' : '#1e293b',
                color: autoSellRare ? '#090d16' : '#cbd5e1',
                border: '1px solid #334155',
                borderRadius: 7,
                padding: '3px 7px',
                fontSize: 9,
                fontWeight: 900
              }}
            >
              Авто-продажа Редких: {autoSellRare ? 'ВКЛ' : 'ВЫКЛ'}
            </button>
            <button
              onClick={() => autoEquipBestForHero(targetHero.instanceId)}
              style={{
                background: '#fbbf24',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '3px 8px',
                fontSize: 9,
                fontWeight: 900
              }}
            >
              Авто-подбор
            </button>
            {heroFull.equipped.length > 0 && (
              <button
                onClick={() => unequipAllFromHero(targetHero.instanceId)}
                style={{
                  background: '#1e293b',
                  color: '#f87171',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '3px 8px',
                  fontSize: 9,
                  fontWeight: 800
                }}
              >
                Снять весь шмот
              </button>
            )}
            <div style={{ fontSize: 10, fontWeight: 800, color: '#fde047' }}>✨ {forgeDust}</div>
            <div style={{ fontSize: 11, fontWeight: 800 }}>
              🪙 {silver.toLocaleString('ru-RU')}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 5,
            alignItems: 'center',
            flexWrap: 'wrap',
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1px solid #334155',
            borderRadius: 8,
            padding: '4px 8px',
            marginBottom: 5,
            fontSize: 9
          }}
        >
          <span style={{ color: '#fbbf24', fontWeight: 900 }}>КОВКА:</span>
          <select
            value={forgeSetId}
            onChange={(e) => setForgeSetId(e.target.value as GearSetId)}
            style={{
              background: '#090d16',
              color: '#f8fafc',
              border: '1px solid #334155',
              borderRadius: 5,
              padding: '2px 5px',
              fontSize: 9
            }}
          >
            {GEAR_SETS.map((gs) => (
              <option key={gs.id} value={gs.id}>
                {gs.name} ({gs.piecesNeeded} шт.) — {gs.bonusLabel}
              </option>
            ))}
          </select>
          <select
            value={forgeSlot}
            onChange={(e) => setForgeSlot(e.target.value as GearSlot)}
            style={{
              background: '#090d16',
              color: '#38bdf8',
              border: '1px solid #334155',
              borderRadius: 5,
              padding: '2px 5px',
              fontSize: 9
            }}
          >
            {ALL_GEAR_SLOTS.map((sl) => (
              <option key={sl} value={sl}>
                {GEAR_SLOT_LABELS[sl]}
              </option>
            ))}
          </select>
          <select
            value={forgeRarity}
            onChange={(e) => setForgeRarity(e.target.value as ItemRarity)}
            style={{
              background: '#090d16',
              color: ITEM_RARITY_INFO[forgeRarity].color,
              border: '1px solid #334155',
              borderRadius: 5,
              padding: '2px 5px',
              fontSize: 9
            }}
          >
            {(['RARE', 'EPIC', 'LEGENDARY', 'MYTHIC'] as ItemRarity[]).map((ir) => (
              <option key={ir} value={ir}>
                {ITEM_RARITY_INFO[ir].label}
              </option>
            ))}
          </select>
          <button
            disabled={silver < forgeCost}
            onClick={forgeItemInSmithy}
            style={{
              background: '#4ade80',
              color: '#090d16',
              border: 'none',
              borderRadius: 6,
              padding: '3px 8px',
              fontWeight: 900,
              fontSize: 9,
              opacity: silver < forgeCost ? 0.5 : 1
            }}
          >
            Выковать (🪙 {forgeCost})
          </button>
        </div>

        <div style={{ display: 'flex', gap: 5, marginBottom: 5, overflowX: 'auto' }}>
          {roster.map((h) => {
            const s = getHeroFullStats(h, artifacts, greatHall);
            const active = h.instanceId === targetHero.instanceId;
            return (
              <button
                key={h.instanceId}
                onClick={() => setSelectedHeroForGear(h.instanceId)}
                style={{
                  background: active ? '#fbbf24' : '#1e293b',
                  color: active ? '#090d16' : '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '3px 8px',
                  fontSize: 9,
                  fontWeight: 900,
                  whiteSpace: 'nowrap'
                }}
              >
                {s.tpl.name} (Ур.{h.level} • {s.equipped.length}/9)
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid #334155',
            borderRadius: 8,
            padding: '4px 9px',
            fontSize: 9,
            marginBottom: 5,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 5
          }}
        >
          <span>
            HP: <b>{heroFull.maxHp}</b>
          </span>
          <span>
            ATK: <b>{heroFull.atk}</b>
          </span>
          <span>
            DEF: <b>{heroFull.def}</b>
          </span>
          <span>
            SPD: <b>{heroFull.spd}</b>
          </span>
          <span>
            КРИТ:{' '}
            <b>
              {heroFull.critRate}% / {heroFull.critDmg}%
            </b>
          </span>
          <span>
            МЕТК/СОПР:{' '}
            <b>
              {heroFull.acc} / {heroFull.res}
            </b>
          </span>
          <span style={{ color: '#fbbf24' }}>
            Пробой: <b>{heroFull.armorPen}%</b>
          </span>
          <span style={{ color: '#84cc16' }}>
            Яды: <b>+{heroFull.poisonPower}%</b>
          </span>
          <span style={{ color: '#f43f5e' }}>
            Боссы: <b>+{heroFull.bossBonus}%</b>
          </span>
          <span style={{ color: '#38bdf8' }}>
            Контр: <b>+{heroFull.controlAcc}</b>
          </span>
          <span style={{ color: '#c084fc' }}>
            Урон-: <b>{heroFull.dmgReduction}%</b>
          </span>
          <span style={{ color: '#4ade80' }}>
            Хил+: <b>+{heroFull.healBonus}%</b>
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 4,
            flexWrap: 'wrap',
            marginBottom: 5
          }}
        >
          <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <button
              onClick={() => setGearSlotFilter('ALL')}
              style={{
                background: gearSlotFilter === 'ALL' ? '#334155' : '#0f172a',
                color: '#f8fafc',
                border: '1px solid #334155',
                borderRadius: 5,
                padding: '2px 6px',
                fontSize: 8,
                fontWeight: 800
              }}
            >
              Все слоты
            </button>
            {ALL_GEAR_SLOTS.map((sl) => (
              <button
                key={sl}
                onClick={() => setGearSlotFilter(sl)}
                style={{
                  background: gearSlotFilter === sl ? '#38bdf8' : '#0f172a',
                  color: gearSlotFilter === sl ? '#090d16' : '#cbd5e1',
                  border: '1px solid #334155',
                  borderRadius: 5,
                  padding: '2px 6px',
                  fontSize: 8,
                  fontWeight: 800
                }}
              >
                {GEAR_SLOT_LABELS[sl].split(' ')[0]}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 3 }}>
            {(['ALL', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC'] as const).map((ir) => (
              <button
                key={ir}
                onClick={() => setGearRarityFilter(ir)}
                style={{
                  background: gearRarityFilter === ir ? '#334155' : '#0f172a',
                  color: ir === 'ALL' ? '#f8fafc' : ITEM_RARITY_INFO[ir].color,
                  border: '1px solid #334155',
                  borderRadius: 5,
                  padding: '2px 6px',
                  fontSize: 8,
                  fontWeight: 800
                }}
              >
                {ir === 'ALL' ? 'Все редк.' : ITEM_RARITY_INFO[ir].label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 6
          }}
        >
          {filteredArtifacts.map((art) => {
            const b = getArtifactScaledBonus(art);
            const rInfo = ITEM_RARITY_INFO[art.rarity || 'RARE'];
            const setDef = GEAR_SET_MAP[art.set] || GEAR_SETS[0];
            const equippedHere = art.equippedBy === targetHero.instanceId;
            const equippedElsewhere = art.equippedBy && art.equippedBy !== targetHero.instanceId;
            const upCost = 200 + (art.level - 1) * 125;

            return (
              <div
                key={art.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.92)',
                  border: equippedHere ? `1.5px solid ${rInfo.color}` : `1px solid ${rInfo.color}55`,
                  borderRadius: 9,
                  padding: '6px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10,
                      fontWeight: 900
                    }}
                  >
                    <span style={{ color: rInfo.color }}>
                      {art.name} {'★'.repeat(rInfo.stars)}
                    </span>
                    <span style={{ color: '#fbbf24' }}>
                      +{art.level}/{MAX_GEAR_LEVEL}
                    </span>
                  </div>
                  <div style={{ fontSize: 8, color: '#38bdf8', marginTop: 1 }}>
                    {setDef.bonusLabel} ({setDef.piecesNeeded} шт.) • {GEAR_SLOT_LABELS[art.slot]}
                  </div>
                  <div style={{ fontSize: 8, color: '#cbd5e1', marginTop: 2 }}>
                    HP +{b.hp} • ATK +{b.atk} • DEF +{b.def} • SPD +{b.spd} • CDMG +{b.critDmg}% •
                    ACC +{b.acc}
                  </div>
                  {art.subStats && art.subStats.length > 0 && (
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 3 }}>
                      {art.subStats.map((sub, sIdx) => (
                        <button
                          key={`${sub.key}_${sIdx}`}
                          onClick={() => rerollSubStat(art.id, sIdx)}
                          title="Перероллить доп. стат (25 пыли)"
                          style={{
                            background: '#090d16',
                            color: '#fde047',
                            border: '1px solid #334155',
                            borderRadius: 4,
                            padding: '1px 4px',
                            fontSize: 8,
                            fontWeight: 700
                          }}
                        >
                          {sub.label} +{sub.value} ↻25✨
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 5, marginTop: 5 }}>
                  <button
                    onClick={() => toggleEquipArtifact(art.id, targetHero.instanceId)}
                    style={{
                      flex: 1,
                      background: equippedHere ? '#334155' : rInfo.color,
                      color: equippedHere ? '#f8fafc' : '#090d16',
                      border: 'none',
                      borderRadius: 6,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 900
                    }}
                  >
                    {equippedHere ? 'Снять' : equippedElsewhere ? 'Переодеть' : 'Надеть'}
                  </button>
                  <button
                    disabled={silver < upCost || art.level >= MAX_GEAR_LEVEL}
                    onClick={() => upgradeArtifact(art.id)}
                    style={{
                      background: '#0f172a',
                      color: art.level >= MAX_GEAR_LEVEL ? '#64748b' : '#4ade80',
                      border: '1px solid #334155',
                      borderRadius: 6,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 800,
                      opacity: silver < upCost || art.level >= MAX_GEAR_LEVEL ? 0.5 : 1
                    }}
                  >
                    {art.level >= MAX_GEAR_LEVEL ? 'МАКС' : `+Ур (🪙 ${upCost})`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (screen === 'MENU') {
    const teamHeroes = roster.filter((h) => teamIds.includes(h.instanceId)).slice(0, 4);
    const teamStatsList = teamHeroes.map((h) => getHeroFullStats(h, artifacts, greatHall));
    const leaderFull = teamStatsList[0] || null;
    const activeTeamNames = teamStatsList.map(
      (s, i) => `${s.tpl.name} (${teamHeroes[i].level} ур.)`
    );
    const curDung = DUNGEON_META[selectedDungeon];

    return (
      <div
        style={{
          width: '100vw',
          height: '100dvh',
          minHeight: '100dvh',
          background: 'radial-gradient(circle at top, #1e293b 0%, #090d16 70%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '8px 14px',
          boxSizing: 'border-box',
          fontFamily: 'system-ui, sans-serif',
          color: '#f8fafc',
          overflow: 'hidden'
        }}
      >
        {renderInspectModal()}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 15, fontWeight: 900, color: '#fbbf24', letterSpacing: 1 }}>
                STICKMAN RAID
              </span>
              {(['acc_1', 'acc_2', 'acc_3'] as const).map((accId, idx) => (
                <button
                  key={accId}
                  onClick={() => switchAccount(accId)}
                  style={{
                    background: activeAccountId === accId ? '#fbbf24' : '#0f172a',
                    color: activeAccountId === accId ? '#090d16' : '#94a3b8',
                    border: '1px solid #334155',
                    borderRadius: 5,
                    padding: '1px 5px',
                    fontSize: 8,
                    fontWeight: 900
                  }}
                >
                  A{idx + 1}
                </button>
              ))}
              {([0, 1, 2] as const).map((pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => setActivePresetIdx(pIdx)}
                  style={{
                    background: activePresetIdx === pIdx ? '#38bdf8' : '#0f172a',
                    color: activePresetIdx === pIdx ? '#090d16' : '#94a3b8',
                    border: '1px solid #334155',
                    borderRadius: 5,
                    padding: '1px 5px',
                    fontSize: 8,
                    fontWeight: 900
                  }}
                >
                  Пачка {pIdx + 1}
                </button>
              ))}
              <button
                onClick={runDailyContract}
                style={{
                  background: '#1e293b',
                  color: '#4ade80',
                  border: '1px solid #334155',
                  borderRadius: 5,
                  padding: '1px 6px',
                  fontSize: 8,
                  fontWeight: 900
                }}
              >
                Контракт ({contractsDone})
              </button>
              {leaderFull && (
                <button
                  onClick={() => setInspectedHeroId(teamHeroes[0].instanceId)}
                  style={{
                    background: '#1e293b',
                    color: '#fde047',
                    border: '1px solid #334155',
                    borderRadius: 5,
                    padding: '1px 6px',
                    fontSize: 8,
                    fontWeight: 900
                  }}
                >
                  Осмотр лидера
                </button>
              )}
            </div>
            <div
              style={{
                fontSize: 10,
                color: '#94a3b8',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              {leaderFull ? `${leaderFull.tpl.auraLabel} • ` : ''}
              Пачка {activePresetIdx + 1} ({activeTeamNames.length}/4): {activeTeamNames.join(', ')}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 4,
              flexShrink: 0,
              flexWrap: 'wrap',
              justifyContent: 'flex-end'
            }}
          >
            <button
              onClick={() => setScreen('ROSTER')}
              style={{
                background: '#1e293b',
                color: '#fbbf24',
                border: '1px solid #475569',
                borderRadius: 7,
                padding: '4px 7px',
                fontSize: 10,
                fontWeight: 900
              }}
            >
              Герои
            </button>
            <button
              onClick={() => setScreen('GEAR')}
              style={{
                background: '#1e293b',
                color: '#4ade80',
                border: '1px solid #475569',
                borderRadius: 7,
                padding: '4px 7px',
                fontSize: 10,
                fontWeight: 900
              }}
            >
              Кузница ({artifacts.length})
            </button>
            <button
              onClick={() => setScreen('SHOP')}
              style={{
                background: '#1e293b',
                color: '#38bdf8',
                border: '1px solid #475569',
                borderRadius: 7,
                padding: '4px 7px',
                fontSize: 10,
                fontWeight: 900
              }}
            >
              Магазин/Задачи
            </button>
            <button
              onClick={() => setScreen('BACKUP')}
              style={{
                background: '#1e293b',
                color: '#cbd5e1',
                border: '1px solid #475569',
                borderRadius: 7,
                padding: '4px 7px',
                fontSize: 10,
                fontWeight: 800
              }}
            >
              Сейв
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid #1e293b',
            borderRadius: 8,
            padding: '4px 10px',
            marginTop: 5,
            fontSize: 10,
            fontWeight: 800
          }}
        >
          <span>🪙 {silver.toLocaleString('ru-RU')}</span>
          <span style={{ color: '#38bdf8' }}>💎 {gems}</span>
          <span style={{ color: '#4ade80' }}>
            ⚡ {energy}/{MAX_ENERGY}
          </span>
          <span style={{ color: '#f43f5e' }}>
            🗝 {cbKeys}/{MAX_CB_KEYS}
          </span>
          <span style={{ color: '#c084fc' }}>📘 {skillBooksPool}</span>
          <span style={{ color: '#fde047' }}>✨ {forgeDust}</span>
          <span style={{ color: '#38bdf8' }}>🔹 {ancientShards}</span>
          <span style={{ color: '#c084fc' }}>🟣 {voidShards}</span>
          <span style={{ color: '#f43f5e' }}>🔴 {primalShards}</span>
          <span style={{ color: '#fbbf24' }}>🟡 {sacredShards}</span>
        </div>

        {summonBanner && (
          <div
            style={{
              background: 'rgba(251, 191, 36, 0.12)',
              border: '1px solid rgba(251, 191, 36, 0.5)',
              borderRadius: 7,
              padding: '3px 9px',
              marginTop: 5,
              fontSize: 9,
              color: '#fde047',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {summonBanner}
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 7,
            margin: '6px 0'
          }}
        >
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid #334155',
              borderRadius: 10,
              padding: 7,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#fbbf24' }}>КАМПАНИЯ</div>
              <div style={{ display: 'flex', gap: 2, marginTop: 3, flexWrap: 'wrap' }}>
                {(['NORMAL', 'HARD', 'BRUTAL', 'NIGHTMARE'] as CampaignDifficulty[]).map((df) => (
                  <button
                    key={df}
                    onClick={() => setDifficulty(df)}
                    style={{
                      background: difficulty === df ? '#fbbf24' : '#0f172a',
                      color: difficulty === df ? '#090d16' : '#cbd5e1',
                      border: '1px solid #334155',
                      borderRadius: 5,
                      padding: '1px 4px',
                      fontSize: 8,
                      fontWeight: 900
                    }}
                  >
                    {DIFFICULTY_INFO[df].label}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 9, color: '#cbd5e1', marginTop: 4 }}>
                Этап {stage}/12 • {DIFFICULTY_INFO[difficulty].energyCost} ⚡
              </div>
            </div>
            <button
              onClick={() => startBattle('CAMPAIGN', stage, 1)}
              style={{
                marginTop: 6,
                background: '#fbbf24',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '5px 6px',
                fontWeight: 900,
                fontSize: 9
              }}
            >
              БОЙ (ЭТАП {stage})
            </button>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid #1e3a8a',
              borderRadius: 10,
              padding: 7,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#38bdf8' }}>ПОДЗЕМЕЛЬЯ</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, marginTop: 3 }}>
                {(Object.keys(DUNGEON_META) as DungeonKey[]).map((dk) => (
                  <button
                    key={dk}
                    onClick={() => setSelectedDungeon(dk)}
                    style={{
                      background: selectedDungeon === dk ? DUNGEON_META[dk].color : '#0f172a',
                      color: selectedDungeon === dk ? '#090d16' : '#cbd5e1',
                      border: `1px solid ${DUNGEON_META[dk].color}88`,
                      borderRadius: 5,
                      padding: '1px 4px',
                      fontSize: 8,
                      fontWeight: 900
                    }}
                  >
                    {DUNGEON_META[dk].short}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 8, color: '#fbbf24', marginTop: 3 }}>
                {curDung.label} (Эт.{dungeonStage} • 14 ⚡)
              </div>
            </div>
            <button
              onClick={() => startBattle(curDung.mode, dungeonStage)}
              style={{
                marginTop: 6,
                background: '#38bdf8',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '5px 6px',
                fontWeight: 900,
                fontSize: 9
              }}
            >
              В ПОДЗЕМЕЛЬЕ
            </button>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid #581c87',
              borderRadius: 10,
              padding: 7,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#c084fc' }}>БАШНЯ</div>
              <div style={{ fontSize: 9, color: '#cbd5e1', marginTop: 2 }}>
                Этаж {towerFloor}/50 • 14 ⚡
              </div>
              <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 2 }}>
                {towerFloor % 5 === 0 ? 'Босс Этажа!' : 'Восхождение в Башне'}
              </div>
            </div>
            <button
              onClick={() => startBattle('DOOM_TOWER', towerFloor)}
              style={{
                marginTop: 6,
                background: '#c084fc',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '5px 6px',
                fontWeight: 900,
                fontSize: 9
              }}
            >
              ШТУРМ ({towerFloor} ЭТ.)
            </button>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid #0e7490',
              borderRadius: 10,
              padding: 7,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#22d3ee' }}>АРЕНА</div>
              <div style={{ fontSize: 9, color: '#cbd5e1', marginTop: 2 }}>
                Рейтинг: {arenaRating} • 10 ⚡
              </div>
              <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 2 }}>
                Дуэль 4х4 за очки, пыль и 💎
              </div>
            </div>
            <button
              onClick={() => startBattle('ARENA', 1)}
              style={{
                marginTop: 6,
                background: '#22d3ee',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '5px 6px',
                fontWeight: 900,
                fontSize: 9
              }}
            >
              БОЙ АРЕНЫ
            </button>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid #7f1d1d',
              borderRadius: 10,
              padding: 7,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#f43f5e' }}>КЛАН БОСС</div>
              <div style={{ fontSize: 8, color: '#fbbf24', marginTop: 2 }}>
                {CB_DIFFICULTY_INFO[cbDifficulty].label} • Рекорд: {bestBossDamage.toLocaleString('ru-RU')}
              </div>
              <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 2 }}>
                Ключей: {cbKeys}/{MAX_CB_KEYS} • Ярость /3 ход
              </div>
            </div>
            <button
              onClick={() => startBattle('CLAN_BOSS')}
              style={{
                marginTop: 6,
                background: '#f43f5e',
                color: '#fff',
                border: 'none',
                borderRadius: 7,
                padding: '5px 6px',
                fontWeight: 900,
                fontSize: 9
              }}
            >
              АТАКОВАТЬ КБ
            </button>
          </div>
        </div>

        <div style={{ fontSize: 9, color: '#64748b', textAlign: 'center' }}>
          Синхронизировано с battleData.ts • Кампания • 4 Подземелья • Башня • Арена • Клан-Босс
        </div>
      </div>
    );
  }

  if (screen === 'ROSTER') {
    const visibleRoster =
      rarityFilter === 'ALL'
        ? roster
        : roster.filter((h) => {
            const s = getHeroFullStats(h, artifacts, greatHall);
            return s.tpl.rarity === rarityFilter;
          });

    return (
      <div
        style={{
          width: '100vw',
          height: '100dvh',
          minHeight: '100dvh',
          background: 'linear-gradient(180deg, #0f172a 0%, #090d16 100%)',
          display: 'flex',
          flexDirection: 'column',
          padding: '8px 14px',
          boxSizing: 'border-box',
          fontFamily: 'system-ui, sans-serif',
          color: '#f8fafc',
          overflow: 'hidden'
        }}
      >
        {renderInspectModal()}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
            marginBottom: 5
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setScreen('MENU')}
              style={{
                background: '#1e293b',
                color: '#fbbf24',
                border: '1px solid #334155',
                borderRadius: 7,
                padding: '4px 9px',
                fontWeight: 900,
                fontSize: 11
              }}
            >
              ← Меню
            </button>
            <span style={{ fontWeight: 900, fontSize: 12 }}>
              РОСТЕР ({roster.length} открыто) • Пачка {activePresetIdx + 1}: {teamIds.length}/4 •
              📘 {skillBooksPool}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
            {(['ANCIENT', 'VOID', 'PRIMAL', 'SACRED'] as ShardType[]).map((sh) => {
              const active = selectedShard === sh;
              return (
                <button
                  key={sh}
                  onClick={() => setSelectedShard(sh)}
                  style={{
                    background: active ? SHARD_INFO[sh].color : '#0f172a',
                    color: active ? '#090d16' : SHARD_INFO[sh].color,
                    border: `1px solid ${SHARD_INFO[sh].color}`,
                    borderRadius: 6,
                    padding: '3px 7px',
                    fontSize: 9,
                    fontWeight: 900
                  }}
                >
                  {SHARD_INFO[sh].short} ({getShardCount(sh)})
                </button>
              );
            })}
            <button
              onClick={summonHero}
              style={{
                background: '#fbbf24',
                color: '#090d16',
                border: 'none',
                borderRadius: 7,
                padding: '4px 9px',
                fontWeight: 900,
                fontSize: 10
              }}
            >
              Призвать (1)
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
            marginBottom: 5,
            fontSize: 9,
            color: '#94a3b8'
          }}
        >
          <span>{SHARD_INFO[selectedShard].desc}</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {(['ALL', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC'] as const).map((rf) => (
              <button
                key={rf}
                onClick={() => setRarityFilter(rf)}
                style={{
                  background: rarityFilter === rf ? '#334155' : '#0f172a',
                  color: rf === 'ALL' ? '#f8fafc' : RARITY_LABELS[rf].color,
                  border: '1px solid #334155',
                  borderRadius: 5,
                  padding: '2px 6px',
                  fontSize: 9,
                  fontWeight: 800
                }}
              >
                {rf === 'ALL' ? 'Все' : RARITY_LABELS[rf].label}
              </button>
            ))}
          </div>
        </div>

        {summonBanner && (
          <div
            style={{
              background: 'rgba(251, 191, 36, 0.14)',
              border: '1px solid #fbbf24',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 10,
              fontWeight: 700,
              color: '#fde047',
              marginBottom: 5
            }}
          >
            {summonBanner}
          </div>
        )}

        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 7
          }}
        >
          {visibleRoster.map((h) => {
            const stats = getHeroFullStats(h, artifacts, greatHall);
            const rarityInfo = RARITY_LABELS[stats.tpl.rarity];
            const prio: AutoPriority = h.autoPriority || 'SMART';
            const inTeam = teamIds.includes(h.instanceId);
            const upCost = 200 + h.level * 85;
            const starCost = 700 + (h.rank - 3) * 500;

            return (
              <div
                key={h.instanceId}
                style={{
                  background: 'rgba(15, 23, 42, 0.92)',
                  border: inTeam ? `1px solid ${rarityInfo.color}` : '1px solid #1e293b',
                  borderRadius: 10,
                  padding: '7px 9px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Stickman
                    miniModel={stats.tpl.model}
                    miniColor={rarityInfo.color}
                    miniRarity={stats.tpl.rarity}
                    miniAffinity={stats.tpl.affinity}
                    visualSeed={stats.tpl.visualSeed}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      <span style={{ fontWeight: 900, fontSize: 12, color: rarityInfo.color }}>
                        {stats.tpl.name}{' '}
                        <span style={{ color: '#e2e8f0', fontSize: 10 }}>
                          Ур.{h.level}/{MAX_HERO_LEVEL}
                        </span>
                      </span>
                      <span
                        style={{
                          fontSize: 8,
                          fontWeight: 900,
                          color: rarityInfo.color,
                          border: `1px solid ${rarityInfo.color}66`,
                          borderRadius: 4,
                          padding: '0 4px'
                        }}
                      >
                        {rarityInfo.label} {'★'.repeat(h.rank)}
                      </span>
                    </div>
                    <div style={{ fontSize: 9, color: '#94a3b8' }}>
                      {stats.tpl.role} • Слот {stats.equipped.length}/9 • Книги +{h.skillBooks || 0}/8
                    </div>
                    <div style={{ fontSize: 9, color: '#cbd5e1', marginTop: 1 }}>
                      HP {stats.maxHp} • ATK {stats.atk} • DEF {stats.def} • SPD {stats.spd} •
                      Пробой {stats.armorPen}%
                    </div>
                    <div style={{ fontSize: 8, color: '#fbbf24', marginTop: 1 }}>
                      Пасс ({stats.tpl.passiveName}): {stats.tpl.passiveHint} • Контра{' '}
                      {stats.tpl.counterChance}%
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 4, marginTop: 6, flexWrap: 'wrap' }}>
                  <button
                    onClick={() => toggleHeroInTeam(h.instanceId)}
                    style={{
                      background: inTeam ? '#fbbf24' : '#1e293b',
                      color: inTeam ? '#090d16' : '#f8fafc',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 900
                    }}
                  >
                    {inTeam ? 'В пачке ✓' : 'В пачку'}
                  </button>
                  <button
                    onClick={() => setInspectedHeroId(h.instanceId)}
                    style={{
                      background: '#0f172a',
                      color: '#fde047',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 800
                    }}
                  >
                    Осмотр
                  </button>
                  <button
                    onClick={() => cycleAutoPriority(h.instanceId)}
                    style={{
                      background: '#0f172a',
                      color: '#38bdf8',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 800
                    }}
                  >
                    АВТО: {AUTO_PRIORITY_LABELS[prio]}
                  </button>
                  <button
                    disabled={silver < upCost || h.level >= MAX_HERO_LEVEL}
                    onClick={() => upgradeHeroLevel(h.instanceId, 1)}
                    style={{
                      background: '#0f172a',
                      color: h.level >= MAX_HERO_LEVEL ? '#64748b' : '#4ade80',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 800,
                      opacity: silver < upCost || h.level >= MAX_HERO_LEVEL ? 0.5 : 1
                    }}
                  >
                    {h.level >= MAX_HERO_LEVEL ? 'МАКС' : `+Ур (${upCost})`}
                  </button>
                  <button
                    disabled={silver < upCost || h.level >= MAX_HERO_LEVEL}
                    onClick={() => upgradeHeroLevel(h.instanceId, 5)}
                    style={{
                      background: '#0f172a',
                      color: h.level >= MAX_HERO_LEVEL ? '#64748b' : '#fbbf24',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '3px 6px',
                      fontSize: 9,
                      fontWeight: 800,
                      opacity: silver < upCost || h.level >= MAX_HERO_LEVEL ? 0.5 : 1
                    }}
                  >
                    +5
                  </button>
                  {(h.skillBooks || 0) < 8 && (
                    <button
                      disabled={skillBooksPool <= 0}
                      onClick={() => upgradeSkillBooks(h.instanceId)}
                      style={{
                        background: '#0f172a',
                        color: '#c084fc',
                        border: '1px solid #334155',
                        borderRadius: 7,
                        padding: '3px 6px',
                        fontSize: 9,
                        fontWeight: 800,
                        opacity: skillBooksPool <= 0 ? 0.5 : 1
                      }}
                    >
                      Книга (1📘)
                    </button>
                  )}
                  {h.rank < 6 && (
                    <button
                      disabled={silver < starCost}
                      onClick={() => awakenHeroStar(h.instanceId)}
                      style={{
                        background: '#0f172a',
                        color: '#facc15',
                        border: '1px solid #334155',
                        borderRadius: 7,
                        padding: '3px 6px',
                        fontSize: 9,
                        fontWeight: 800,
                        opacity: silver < starCost ? 0.5 : 1
                      }}
                    >
                      +★ ({starCost})
                    </button>
                  )}
                  {roster.length > 1 && (
                    <button
                      onClick={() => salvageDuplicateHero(h.instanceId)}
                      style={{
                        background: '#0f172a',
                        color: '#f87171',
                        border: '1px solid #334155',
                        borderRadius: 7,
                        padding: '3px 6px',
                        fontSize: 9,
                        fontWeight: 800
                      }}
                    >
                      Распыл
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const activeUnit = units.find((u) => u.uid === activeUid);
  const manualTurn = activeUnit && activeUnit.team === 'PLAYER' && !isAuto;
  const players = units.filter((u) => u.team === 'PLAYER');
  const enemies = units.filter((u) => u.team === 'ENEMY');
  const turnQueue = [...units.filter((u) => !u.isDead)]
    .sort((a, b) => b.turnMeter - a.turnMeter)
    .slice(0, 6);

  return (
    <div
      style={{
        width: '100vw',
        height: '100dvh',
        minHeight: '100dvh',
        background: 'linear-gradient(180deg, #0f172a 0%, #090d16 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '6px 12px',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, sans-serif',
        userSelect: 'none',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.88)',
          border: '1px solid #1e293b',
          borderRadius: 9,
          padding: '4px 10px',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden' }}>
          <button
            onClick={() => {
              busyRef.current = false;
              setActiveUid(null);
              setScreen('MENU');
            }}
            style={{
              background: '#1e293b',
              color: '#fbbf24',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '3px 8px',
              fontWeight: 900,
              fontSize: 11
            }}
          >
            Меню
          </button>
          <span style={{ color: '#38bdf8', fontWeight: 900, fontSize: 11, whiteSpace: 'nowrap' }}>
            {mode === 'CLAN_BOSS'
              ? `УРОН: ${totalBossDamage.toLocaleString('ru-RU')} (Яр.${Math.floor(
                  bossTurnsCount / 3
                )})`
              : mode === 'ARENA'
              ? `АРЕНА (${arenaRating})`
              : isDungeonMode(mode)
              ? `${DUNGEON_META[selectedDungeon].short} ЭТ.${dungeonStage}`
              : mode === 'DOOM_TOWER'
              ? `БАШНЯ ${towerFloor}`
              : `ЭТАП ${stage} (${campaignWave}/3)`}
          </span>
          <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            {turnQueue.map((tu) => (
              <span
                key={tu.uid}
                style={{
                  fontSize: 8,
                  fontWeight: 800,
                  color: tu.team === 'PLAYER' ? '#4ade80' : '#fb7185',
                  background: '#0f172a',
                  border: `1px solid ${tu.color}66`,
                  borderRadius: 4,
                  padding: '1px 4px',
                  whiteSpace: 'nowrap'
                }}
              >
                {tu.name.split(' ')[0]}
              </span>
            ))}
          </div>
          <span
            style={{
              color: '#94a3b8',
              fontSize: 10,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {inspectedSkillDesc || log}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            onClick={() => setIsAuto(!isAuto)}
            style={{
              background: isAuto ? '#fbbf24' : '#1e293b',
              color: isAuto ? '#090d16' : '#e2e8f0',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '4px 10px',
              fontWeight: 900,
              fontSize: 11
            }}
          >
            АВТО
          </button>
          <button
            onClick={() => setSpeedMult((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
            style={{
              background: '#1e293b',
              color: '#38bdf8',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '4px 10px',
              fontWeight: 900,
              fontSize: 11
            }}
          >
            x{speedMult}
          </button>
          <button
            onClick={() =>
              startBattle(
                mode,
                mode === 'CAMPAIGN' && winner === 'PLAYER'
                  ? Math.max(1, stage - 1)
                  : mode === 'DOOM_TOWER' && winner === 'PLAYER'
                  ? Math.max(1, towerFloor - 1)
                  : isDungeonMode(mode) && winner === 'PLAYER'
                  ? Math.max(1, dungeonStage - 1)
                  : isDungeonMode(mode)
                  ? dungeonStage
                  : mode === 'DOOM_TOWER'
                  ? towerFloor
                  : stage,
                1
              )
            }
            style={{
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid #334155',
              borderRadius: 7,
              padding: '4px 9px',
              fontWeight: 800,
              fontSize: 11
            }}
          >
            ↻
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '2px 24px',
          margin: '4px 0',
          borderRadius: 12,
          border: '1px solid #1e293b',
          background:
            'radial-gradient(circle at 50% 45%, rgba(30,41,59,0.62) 0%, rgba(9,13,22,1) 75%)',
          overflow: 'hidden',
          transform: arenaShake ? 'translateX(-4px)' : 'translateX(0)',
          transition: 'transform 0.08s ease'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px 14px' }}>
          {players.map((p, idx) => (
            <div key={p.uid} style={{ position: 'relative' }}>
              <Stickman
                unit={p}
                isLeader={idx === 0}
                isActive={activeUid === p.uid}
                isTargeted={false}
                isAttacking={attackingUid === p.uid}
                isHit={hitUids.has(p.uid)}
                slashActive={attackingUid === p.uid}
                onSelect={() => {}}
              />
              {p.shieldHp > 0 && !p.isDead && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    right: 2,
                    background: 'rgba(251, 146, 60, 0.92)',
                    color: '#090d16',
                    fontSize: 8,
                    fontWeight: 900,
                    padding: '0 4px',
                    borderRadius: 4
                  }}
                >
                  🛡{p.shieldHp}
                </div>
              )}
              {pops
                .filter((x) => x.targetUid === p.uid)
                .map((x) => (
                  <div
                    key={x.id}
                    style={{
                      position: 'absolute',
                      top: 4,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      color: x.color,
                      fontWeight: 900,
                      fontSize: 11,
                      whiteSpace: 'nowrap',
                      textShadow: '0 2px 4px #000',
                      pointerEvents: 'none'
                    }}
                  >
                    {x.text}
                  </div>
                ))}
            </div>
          ))}
        </div>

        <div style={{ color: '#334155', fontWeight: 900, fontSize: 16 }}>VS</div>

        <div
          style={{
            display: enemies.length === 1 ? 'flex' : 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2px 14px',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          {enemies.map((e) => (
            <div key={e.uid} style={{ position: 'relative' }}>
              <Stickman
                unit={e}
                isActive={activeUid === e.uid}
                isTargeted={targetEnemyUid === e.uid}
                isAttacking={attackingUid === e.uid}
                isHit={hitUids.has(e.uid)}
                slashActive={attackingUid === e.uid}
                onSelect={(uid) => setTargetEnemyUid(uid)}
              />
              {pops
                .filter((x) => x.targetUid === e.uid)
                .map((x) => (
                  <div
                    key={x.id}
                    style={{
                      position: 'absolute',
                      top: 4,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      color: x.color,
                      fontWeight: 900,
                      fontSize: 11,
                      whiteSpace: 'nowrap',
                      textShadow: '0 2px 4px #000',
                      pointerEvents: 'none'
                    }}
                  >
                    {x.text}
                  </div>
                ))}
            </div>
          ))}
        </div>

        {winner && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(9, 13, 22, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 12,
              zIndex: 30,
              padding: 12,
              textAlign: 'center'
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                color: mode === 'CLAN_BOSS' || winner === 'PLAYER' ? '#fbbf24' : '#f43f5e'
              }}
            >
              {mode === 'CLAN_BOSS'
                ? 'ЗАБЕГ ЗАВЕРШЁН'
                : winner === 'PLAYER'
                ? 'ПОБЕДА!'
                : 'ПОРАЖЕНИЕ'}
            </div>
            {rewardText && (
              <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 4 }}>{rewardText}</div>
            )}
            <div
              style={{
                display: 'flex',
                gap: 6,
                flexWrap: 'wrap',
                justifyContent: 'center',
                marginTop: 6
              }}
            >
              {Object.values(combatStatsRef.current)
                .filter((cs) => cs.damage > 0 || cs.healing > 0)
                .map((cs) => (
                  <span
                    key={cs.uid}
                    style={{
                      background: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: 6,
                      padding: '2px 7px',
                      fontSize: 9,
                      color: '#e2e8f0'
                    }}
                  >
                    {cs.name.split(' ')[0]}: ⚔ {cs.damage.toLocaleString('ru-RU')} • 💚{' '}
                    {cs.healing.toLocaleString('ru-RU')}
                  </span>
                ))}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginTop: 12,
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}
            >
              <button
                onClick={() =>
                  startBattle(
                    mode,
                    isDungeonMode(mode)
                      ? dungeonStage
                      : mode === 'DOOM_TOWER'
                      ? towerFloor
                      : stage,
                    1
                  )
                }
                style={{
                  background: '#fbbf24',
                  color: '#090d16',
                  border: 'none',
                  borderRadius: 9,
                  padding: '8px 16px',
                  fontWeight: 900,
                  fontSize: 12
                }}
              >
                {mode === 'CAMPAIGN' && winner === 'PLAYER'
                  ? `Этап ${stage}`
                  : mode === 'DOOM_TOWER' && winner === 'PLAYER'
                  ? `Этаж ${towerFloor}`
                  : isDungeonMode(mode) && winner === 'PLAYER'
                  ? `Этаж ${dungeonStage}`
                  : 'Ещё раз'}
              </button>
              <button
                onClick={() => {
                  setIsAuto(true);
                  startBattle(
                    mode,
                    mode === 'CAMPAIGN' && winner === 'PLAYER'
                      ? Math.max(1, stage - 1)
                      : mode === 'DOOM_TOWER' && winner === 'PLAYER'
                      ? Math.max(1, towerFloor - 1)
                      : isDungeonMode(mode) && winner === 'PLAYER'
                      ? Math.max(1, dungeonStage - 1)
                      : isDungeonMode(mode)
                      ? dungeonStage
                      : mode === 'DOOM_TOWER'
                      ? towerFloor
                      : stage,
                    1
                  );
                }}
                style={{
                  background: '#38bdf8',
                  color: '#090d16',
                  border: 'none',
                  borderRadius: 9,
                  padding: '8px 14px',
                  fontWeight: 900,
                  fontSize: 12
                }}
              >
                Авто-повтор
              </button>
              <button
                onClick={() => {
                  busyRef.current = false;
                  setActiveUid(null);
                  setScreen('MENU');
                }}
                style={{
                  background: '#1e293b',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: 9,
                  padding: '8px 18px',
                  fontWeight: 800,
                  fontSize: 12
                }}
              >
                В меню
              </button>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          minHeight: 54,
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid #1e293b',
          borderRadius: 9,
          padding: '4px 10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        {activeUnit && activeUnit.team === 'PLAYER' ? (
          <>
            <div style={{ minWidth: 0, marginRight: 8, maxWidth: 165 }}>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 12,
                  color: activeUnit.color,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {activeUnit.name}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: '#94a3b8',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {activeUnit.role}
              </div>
              {activeUnit.passiveHint && (
                <div
                  style={{
                    fontSize: 8,
                    color: '#fbbf24',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  Пасс: {activeUnit.passiveHint}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              {activeUnit.skills.map((sk, idx) => {
                const cd = sk.currentCooldown > 0;
                const isReadyUlt = idx === 2 && !cd;
                return (
                  <button
                    key={sk.id}
                    disabled={!manualTurn || cd}
                    onClick={() => {
                      setInspectedSkillDesc(`${sk.name}: ${sk.description}`);
                      castSkill(activeUnit, sk);
                    }}
                    style={{
                      position: 'relative',
                      width: 138,
                      height: 44,
                      borderRadius: 7,
                      border: cd
                        ? '1px solid #1e293b'
                        : isReadyUlt
                        ? '1.5px solid #facc15'
                        : '1px solid rgba(251, 191, 36, 0.55)',
                      background: cd ? '#090d16' : '#1e293b',
                      color: '#fff',
                      opacity: cd ? 0.55 : 1,
                      boxShadow: isReadyUlt ? '0 0 8px rgba(250,204,21,0.45)' : 'none',
                      textAlign: 'left',
                      padding: '3px 7px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <span style={{ fontSize: 9, fontWeight: 900, color: '#fbbf24' }}>
                        A{idx + 1}
                      </span>
                      <span
                        style={{
                          fontSize: 8,
                          fontWeight: 800,
                          color: '#38bdf8',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: 105
                        }}
                      >
                        {sk.effectHint}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        lineHeight: 1.2,
                        marginTop: 1
                      }}
                    >
                      {sk.name}
                    </div>
                    {cd && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(0,0,0,0.78)',
                          borderRadius: 7,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 15,
                          fontWeight: 900,
                          color: '#fbbf24'
                        }}
                      >
                        {sk.currentCooldown}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div
            style={{
              width: '100%',
              textAlign: 'center',
              fontSize: 11,
              color: '#64748b',
              fontWeight: 700
            }}
          >
            {isAuto ? 'Идёт АВТО-БОЙ...' : 'Накопление шкалы хода...'}
          </div>
        )}
      </div>
    </div>
  );
}

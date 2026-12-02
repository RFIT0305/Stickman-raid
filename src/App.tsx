import React, { useEffect, useRef, useState } from 'react';
import {
  BattleMode,
  BattleUnit,
  buildBattleUnitFromOwned,
  calculateDamage,
  checkDebuffLanded,
  createCampaignEnemies,
  createClanBossEnemies,
  createStarterRoster,
  getEffectiveSpeed,
  getHeroScaledStats,
  HERO_CATALOG,
  OwnedHero,
  Skill
} from './battleData';
import { Stickman } from './Stickman';

interface PopText {
  id: string;
  targetUid: string;
  text: string;
  color: string;
}

export default function App() {
  const [screen, setScreen] = useState<'MENU' | 'ROSTER' | 'BATTLE'>('MENU');
  const [mode, setMode] = useState<BattleMode>('CAMPAIGN');
  const [stage, setStage] = useState<number>(1);
  const [silver, setSilver] = useState<number>(1500);
  const [shards, setShards] = useState<number>(2);
  const [bestBossDamage, setBestBossDamage] = useState<number>(0);
  const [totalBossDamage, setTotalBossDamage] = useState<number>(0);

  const [roster, setRoster] = useState<OwnedHero[]>(() => createStarterRoster());
  const [teamIds, setTeamIds] = useState<string[]>(() =>
    createStarterRoster().map((h) => h.instanceId)
  );
  const [summonBanner, setSummonBanner] = useState<string>('');
  const [inspectedSkillDesc, setInspectedSkillDesc] = useState<string>('');

  const [units, setUnits] = useState<BattleUnit[]>([]);
  const [activeUid, setActiveUid] = useState<string | null>(null);
  const [attackingUid, setAttackingUid] = useState<string | null>(null);
  const [targetEnemyUid, setTargetEnemyUid] = useState<string>('e1');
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

  const addPop = (targetUid: string, text: string, color: string) => {
    const id = Math.random().toString(36).slice(2);
    setPops((prev) => [...prev, { id, targetUid, text, color }]);
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 850);
  };

  const summonHero = () => {
    if (shards <= 0) {
      setSummonBanner('Не хватает осколков! Выбивай их в Кампании и на Клановом Боссе.');
      return;
    }
    setShards((s) => s - 1);
    const pickedTpl = HERO_CATALOG[Math.floor(Math.random() * HERO_CATALOG.length)];
    const newHero: OwnedHero = {
      instanceId: `hero_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      baseId: pickedTpl.baseId,
      level: 1,
      rank: 4
    };
    setRoster((prev) => [...prev, newHero]);
    setSummonBanner(`Призван: ${pickedTpl.name} (${pickedTpl.role})!`);
  };

  const upgradeHeroLevel = (instanceId: string) => {
    const hero = roster.find((h) => h.instanceId === instanceId);
    if (!hero) return;
    const cost = 400 + (hero.level - 1) * 250;
    if (silver < cost || hero.level >= 15) return;
    setSilver((s) => s - cost);
    setRoster((prev) =>
      prev.map((h) => (h.instanceId === instanceId ? { ...h, level: h.level + 1 } : h))
    );
  };

  const toggleHeroInTeam = (instanceId: string) => {
    setTeamIds((prev) => {
      if (prev.includes(instanceId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== instanceId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), instanceId];
      }
      return [...prev, instanceId];
    });
  };

  const buildActivePlayerTeam = (): BattleUnit[] => {
    const chosen = roster.filter((h) => teamIds.includes(h.instanceId)).slice(0, 4);
    const list = chosen.length > 0 ? chosen : roster.slice(0, 4);
    return list.map((h, idx) => buildBattleUnitFromOwned(h, idx));
  };

  const startBattle = (selectedMode: BattleMode, selectedStage = stage) => {
    busyRef.current = false;
    setMode(selectedMode);
    setStage(selectedStage);
    setActiveUid(null);
    setAttackingUid(null);
    setWinner(null);
    setRewardText('');
    setInspectedSkillDesc('');
    setTotalBossDamage(0);

    const enemies =
      selectedMode === 'CLAN_BOSS'
        ? createClanBossEnemies()
        : createCampaignEnemies(selectedStage);

    setTargetEnemyUid(enemies[0].uid);
    setLog(
      selectedMode === 'CLAN_BOSS'
        ? 'Атака Кланового Босса! Набей максимум урона!'
        : `Кампания — Этап ${selectedStage}`
    );
    setUnits([...buildActivePlayerTeam(), ...enemies]);
    setScreen('BATTLE');
  };

  const finishBattleWithResult = (side: 'PLAYER' | 'ENEMY') => {
    setWinner(side);
    if (mode === 'CLAN_BOSS') {
      const dmg = totalBossDamageRef.current;
      setBestBossDamage((prev) => Math.max(prev, dmg));
      const earnedSilver = Math.max(300, Math.round(dmg / 250));
      const earnedShards = dmg >= 300000 ? 2 : dmg >= 100000 ? 1 : 0;
      setSilver((s) => s + earnedSilver);
      setShards((sh) => sh + earnedShards);
      setRewardText(
        `Урон: ${dmg.toLocaleString('ru-RU')} | +${earnedSilver} серебра${
          earnedShards ? ` и +${earnedShards} осколок` : ''
        }`
      );
      return;
    }

    if (side === 'PLAYER') {
      const earnedSilver = 500 + stage * 250;
      const earnedShards = stage % 2 === 0 ? 1 : 0;
      setSilver((s) => s + earnedSilver);
      setShards((sh) => sh + earnedShards);
      setStage((st) => Math.min(10, st + 1));
      setRewardText(
        `Награда: +${earnedSilver} серебра${earnedShards ? ` и +${earnedShards} осколок` : ''}`
      );
    } else {
      setRewardText('Прокачай героев в разделе Герои или смени состав пачки');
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
          u.isDead ? u : { ...u, turnMeter: u.turnMeter + getEffectiveSpeed(u) * 0.035 }
        );
      });
    }, Math.max(16, 42 / speedMult));

    return () => clearInterval(timer);
  }, [screen, activeUid, winner, speedMult, units.length]);

  const beginTurn = (uid: string) => {
    if (busyRef.current) return;
    let stunned = false;
    let diedPoison = false;

    setUnits((prev) =>
      prev.map((u) => {
        if (u.uid !== uid) return u;
        let hp = u.currentHp;
        const poisons = u.effects.filter((e) => e.type === 'POISON').length;
        if (poisons > 0) {
          const dmg = Math.round(u.maxHp * 0.05 * poisons);
          hp = Math.max(0, hp - dmg);
          if (u.team === 'ENEMY') {
            setTotalBossDamage((d) => d + dmg);
          }
          addPop(u.uid, `-${dmg} ЯД`, '#84cc16');
        }
        if (hp <= 0) {
          diedPoison = true;
          return { ...u, currentHp: 0, isDead: true, turnMeter: 0, effects: [] };
        }
        if (u.effects.some((e) => e.type === 'STUN')) {
          stunned = true;
          addPop(u.uid, 'СТАН!', '#f59e0b');
        }
        return {
          ...u,
          currentHp: hp,
          effects: u.effects.map((e) => ({ ...e, turns: e.turns - 1 })).filter((e) => e.turns > 0),
          skills: u.skills.map((s) => ({ ...s, currentCooldown: Math.max(0, s.currentCooldown - 1) }))
        };
      })
    );

    setTimeout(() => {
      if (diedPoison) {
        setLog('Боец погиб от яда!');
        setActiveUid(null);
        return;
      }
      if (stunned) {
        setLog('Пропуск хода (Оглушение)');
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
          const avail = [...actor.skills]
            .filter((s) => s.currentCooldown === 0)
            .sort((a, b) => b.cooldown - a.cooldown);
          castSkill(actor, avail[0] || actor.skills[0]);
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

        return prev.map((u) => {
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
            if (skill.tmChange) {
              next = { ...next, turnMeter: Math.min(120, next.turnMeter + skill.tmChange) };
              addPop(next.uid, `+${skill.tmChange}% ХОД`, '#38bdf8');
            }
            if (skill.healPercent) {
              const heal = Math.round(next.maxHp * (skill.healPercent / 100));
              next = { ...next, currentHp: Math.min(next.maxHp, next.currentHp + heal) };
              addPop(next.uid, `+${heal}`, '#4ade80');
            }
            if (skill.applyEffect) {
              next = {
                ...next,
                effects: [
                  ...next.effects.filter((e) => e.type !== skill.applyEffect!.type),
                  { type: skill.applyEffect.type, turns: skill.applyEffect.turns, isDebuff: false }
                ]
              };
            }
            return next;
          }

          const hits = skill.hits || 1;
          let totalDmg = 0;
          let crit = false;
          let weak = false;

          for (let i = 0; i < hits; i++) {
            const res = calculateDamage(caster, next, skill.multiplier);
            totalDmg += res.damage;
            if (res.isCrit) crit = true;
            if (res.isWeak) weak = true;

            if (skill.applyEffect && skill.applyEffect.isDebuff) {
              if (checkDebuffLanded(caster.acc, next.res, skill.applyEffect.chance)) {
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

          if (skill.tmChange && skill.tmChange < 0) {
            next = { ...next, turnMeter: Math.max(0, next.turnMeter + skill.tmChange) };
          }

          const actualDmg = Math.min(next.currentHp, totalDmg);
          if (caster.team === 'PLAYER' && next.team === 'ENEMY') {
            setTotalBossDamage((d) => d + actualDmg);
          }

          const newHp = Math.max(0, next.currentHp - totalDmg);
          addPop(
            next.uid,
            crit ? `КРИТ -${totalDmg}` : weak ? `СЛАБ -${totalDmg}` : `-${totalDmg}`,
            crit ? '#facc15' : weak ? '#94a3b8' : '#f87171'
          );

          return {
            ...next,
            currentHp: newHp,
            isDead: newHp <= 0,
            effects: newHp <= 0 ? [] : next.effects
          };
        });
      });

      setTimeout(() => {
        setAttackingUid(null);
        finishTurn(caster.uid);
      }, Math.max(200, 420 / speedMult));
    }, Math.max(160, 320 / speedMult));
  };

  if (screen === 'MENU') {
    const activeTeamNames = roster
      .filter((h) => teamIds.includes(h.instanceId))
      .map((h) => {
        const s = getHeroScaledStats(h);
        return `${s.tpl.name} (${h.level} ур.)`;
      });

    return (
      <div style={{
        width: '100vw',
        height: '100dvh',
        minHeight: '100dvh',
        background: 'radial-gradient(circle at top, #1e293b 0%, #090d16 70%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '8px 16px',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, sans-serif',
        color: '#f8fafc',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#fbbf24', letterSpacing: 1 }}>
              STICKMAN RAID
            </div>
            <div style={{ fontSize: 10, color: '#94a3b8' }}>
              Рекорд КБ: {bestBossDamage.toLocaleString('ru-RU')} • Пачка ({activeTeamNames.length}/4): {activeTeamNames.join(', ')}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => setScreen('ROSTER')}
              style={{
                background: '#1e293b',
                color: '#fbbf24',
                border: '1px solid #475569',
                borderRadius: 8,
                padding: '5px 10px',
                fontSize: 11,
                fontWeight: 900
              }}
            >
              Герои и Призыв
            </button>
            <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: '5px 9px', fontSize: 11, fontWeight: 800 }}>
              🪙 {silver.toLocaleString('ru-RU')}
            </div>
            <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: '5px 9px', fontSize: 11, fontWeight: 800, color: '#38bdf8' }}>
              💎 {shards}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '6px 0' }}>
          <div style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid #334155',
            borderRadius: 12,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fbbf24' }}>КАМПАНИЯ</div>
              <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 3 }}>
                Этап {stage} из 10 — фарм серебра и осколков
              </div>
              <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 4 }}>
                Чётные этапы дают +1 осколок для призыва новых стикменов
              </div>
            </div>
            <button
              onClick={() => startBattle('CAMPAIGN', stage)}
              style={{
                marginTop: 10,
                background: '#fbbf24',
                color: '#090d16',
                border: 'none',
                borderRadius: 9,
                padding: '8px 12px',
                fontWeight: 900,
                fontSize: 12
              }}
            >
              В БОЙ (ЭТАП {stage})
            </button>
          </div>

          <div style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid #7f1d1d',
            borderRadius: 12,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#f43f5e' }}>КЛАНОВЫЙ БОСС</div>
              <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 3 }}>
                Бой на общий урон — проверь пачку и забери награды
              </div>
              <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 4 }}>
                От 100k урона: +1 осколок • От 300k урона: +2 осколка
              </div>
            </div>
            <button
              onClick={() => startBattle('CLAN_BOSS')}
              style={{
                marginTop: 10,
                background: '#f43f5e',
                color: '#fff',
                border: 'none',
                borderRadius: 9,
                padding: '8px 12px',
                fontWeight: 900,
                fontSize: 12
              }}
            >
              АТАКОВАТЬ БОССА
            </button>
          </div>
        </div>

        <div style={{ fontSize: 10, color: '#64748b', textAlign: 'center' }}>
          Во время боя под каждым навыком написана его суть (AOE, -DEF, Яд, Стан, +ход)
        </div>
      </div>
    );
  }

  if (screen === 'ROSTER') {
    return (
      <div style={{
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
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
              ГЕРОИ И ПРИЗЫВ (В пачке: {teamIds.length}/4)
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 800 }}>🪙 {silver.toLocaleString('ru-RU')}</span>
            <button
              onClick={summonHero}
              style={{
                background: '#38bdf8',
                color: '#090d16',
                border: 'none',
                borderRadius: 8,
                padding: '5px 10px',
                fontWeight: 900,
                fontSize: 11
              }}
            >
              Призвать (💎 1) • Есть: {shards}
            </button>
          </div>
        </div>

        {summonBanner && (
          <div style={{
            background: 'rgba(56, 189, 248, 0.14)',
            border: '1px solid #38bdf8',
            borderRadius: 8,
            padding: '4px 10px',
            fontSize: 11,
            fontWeight: 700,
            color: '#7dd3fc',
            marginBottom: 6
          }}>
            {summonBanner}
          </div>
        )}

        <div style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 8,
          paddingRight: 2
        }}>
          {roster.map((h) => {
            const stats = getHeroScaledStats(h);
            const inTeam = teamIds.includes(h.instanceId);
            const upCost = 400 + (h.level - 1) * 250;
            return (
              <div
                key={h.instanceId}
                style={{
                  background: 'rgba(15, 23, 42, 0.92)',
                  border: inTeam ? '1px solid #fbbf24' : '1px solid #1e293b',
                  borderRadius: 10,
                  padding: '8px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 900, fontSize: 13, color: stats.tpl.color }}>
                      {stats.tpl.name}{' '}
                      <span style={{ color: '#e2e8f0', fontSize: 11 }}>Ур.{h.level}</span>
                    </span>
                    <span style={{ fontSize: 10, color: '#94a3b8' }}>{stats.tpl.role}</span>
                  </div>
                  <div style={{ fontSize: 10, color: '#cbd5e1', marginTop: 2 }}>
                    HP {stats.maxHp} • ATK {stats.atk} • SPD {stats.spd} • Метк {stats.acc}
                  </div>
                  <div style={{ fontSize: 9, color: '#94a3b8', marginTop: 3 }}>
                    {stats.tpl.skills.map((sk) => `${sk.name} (${sk.effectHint})`).join(' | ')}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
                  <button
                    onClick={() => toggleHeroInTeam(h.instanceId)}
                    style={{
                      flex: 1,
                      background: inTeam ? '#fbbf24' : '#1e293b',
                      color: inTeam ? '#090d16' : '#f8fafc',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '4px 8px',
                      fontSize: 10,
                      fontWeight: 900
                    }}
                  >
                    {inTeam ? 'В пачке ✓' : 'Взять в пачку'}
                  </button>
                  <button
                    disabled={silver < upCost || h.level >= 15}
                    onClick={() => upgradeHeroLevel(h.instanceId)}
                    style={{
                      background: '#0f172a',
                      color: h.level >= 15 ? '#64748b' : '#4ade80',
                      border: '1px solid #334155',
                      borderRadius: 7,
                      padding: '4px 8px',
                      fontSize: 10,
                      fontWeight: 800,
                      opacity: silver < upCost || h.level >= 15 ? 0.5 : 1
                    }}
                  >
                    {h.level >= 15 ? 'МАКС' : `+Ур (🪙 ${upCost})`}
                  </button>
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

  return (
    <div style={{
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
    }}>
      {/* Верхняя панель */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(15, 23, 42, 0.88)',
        border: '1px solid #1e293b',
        borderRadius: 9,
        padding: '4px 10px',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}>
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
              ? `УРОН: ${totalBossDamage.toLocaleString('ru-RU')}`
              : `ЭТАП ${stage}`}
          </span>
          <span style={{ color: '#94a3b8', fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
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
            onClick={() => startBattle(mode, mode === 'CAMPAIGN' && winner === 'PLAYER' ? stage - 1 : stage)}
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

      {/* Арена боя */}
      <div style={{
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
        background: 'radial-gradient(circle, rgba(30,41,59,0.5) 0%, rgba(9,13,22,1) 100%)',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px 14px' }}>
          {players.map((p) => (
            <div key={p.uid} style={{ position: 'relative' }}>
              <Stickman
                unit={p}
                isActive={activeUid === p.uid}
                isTargeted={false}
                isAttacking={attackingUid === p.uid}
                onSelect={() => {}}
              />
              {pops.filter((x) => x.targetUid === p.uid).map((x) => (
                <div key={x.id} style={{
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
                }}>
                  {x.text}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ color: '#334155', fontWeight: 900, fontSize: 16 }}>VS</div>

        <div style={{
          display: enemies.length === 1 ? 'flex' : 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2px 14px',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {enemies.map((e) => (
            <div key={e.uid} style={{ position: 'relative' }}>
              <Stickman
                unit={e}
                isActive={activeUid === e.uid}
                isTargeted={targetEnemyUid === e.uid}
                isAttacking={attackingUid === e.uid}
                onSelect={(uid) => setTargetEnemyUid(uid)}
              />
              {pops.filter((x) => x.targetUid === e.uid).map((x) => (
                <div key={x.id} style={{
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
                }}>
                  {x.text}
                </div>
              ))}
            </div>
          ))}
        </div>

        {winner && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(9, 13, 22, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 12,
            zIndex: 30,
            padding: 12,
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: 24,
              fontWeight: 900,
              color: mode === 'CLAN_BOSS' || winner === 'PLAYER' ? '#fbbf24' : '#f43f5e'
            }}>
              {mode === 'CLAN_BOSS'
                ? 'ЗАБЕГ ЗАВЕРШЁН'
                : winner === 'PLAYER'
                ? 'ПОБЕДА!'
                : 'ПОРАЖЕНИЕ'}
            </div>
            {rewardText && (
              <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 6 }}>{rewardText}</div>
            )}
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button
                onClick={() => startBattle(mode, stage)}
                style={{
                  background: '#fbbf24',
                  color: '#090d16',
                  border: 'none',
                  borderRadius: 9,
                  padding: '8px 18px',
                  fontWeight: 900,
                  fontSize: 12
                }}
              >
                {mode === 'CAMPAIGN' && winner === 'PLAYER' ? `Этап ${stage}` : 'Ещё раз'}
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

      {/* Нижняя панель навыков с читаемой сутью каждого скилла */}
      <div style={{
        minHeight: 54,
        background: 'rgba(15, 23, 42, 0.94)',
        border: '1px solid #1e293b',
        borderRadius: 9,
        padding: '4px 10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0
      }}>
        {activeUnit && activeUnit.team === 'PLAYER' ? (
          <>
            <div style={{ minWidth: 0, marginRight: 8, maxWidth: 150 }}>
              <div style={{ fontWeight: 900, fontSize: 12, color: activeUnit.color, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {activeUnit.name}
              </div>
              <div style={{ fontSize: 9, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {activeUnit.role}
              </div>
              <div style={{ fontSize: 8, color: '#64748b' }}>Тап по врагу — цель</div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              {activeUnit.skills.map((sk, idx) => {
                const cd = sk.currentCooldown > 0;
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
                      border: cd ? '1px solid #1e293b' : '1px solid rgba(251, 191, 36, 0.55)',
                      background: cd ? '#090d16' : '#1e293b',
                      color: '#fff',
                      opacity: cd ? 0.55 : 1,
                      textAlign: 'left',
                      padding: '3px 7px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 9, fontWeight: 900, color: '#fbbf24' }}>A{idx + 1}</span>
                      <span style={{ fontSize: 8, fontWeight: 800, color: '#38bdf8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 105 }}>
                        {sk.effectHint}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.2, marginTop: 1 }}>
                      {sk.name}
                    </div>
                    {cd && (
                      <div style={{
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
                      }}>
                        {sk.currentCooldown}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div style={{ width: '100%', textAlign: 'center', fontSize: 11, color: '#64748b', fontWeight: 700 }}>
            {isAuto ? 'Идёт АВТО-БОЙ...' : 'Накопление шкалы хода...'}
          </div>
        )}
      </div>
    </div>
  );
}

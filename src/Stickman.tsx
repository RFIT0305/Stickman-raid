import React from 'react';
import { Affinity, BattleUnit, CharacterModel, EffectType, Rarity } from './battleData';

interface Props {
  unit?: BattleUnit;
  miniModel?: CharacterModel;
  miniColor?: string;
  miniRarity?: Rarity;
  miniAffinity?: Affinity;
  visualSeed?: number;
  isLeader?: boolean;
  isActive?: boolean;
  isTargeted?: boolean;
  isAttacking?: boolean;
  isHit?: boolean;
  slashActive?: boolean;
  onSelect?: (uid: string) => void;
}

const BADGE_INFO: Record<EffectType, { label: string; color: string }> = {
  DEF_DOWN: { label: '-DEF', color: '#dc2626' },
  ATK_DOWN: { label: '-ATK', color: '#b91c1c' },
  SPD_DOWN: { label: '-SPD', color: '#991b1b' },
  WEAKEN: { label: 'СЛАБ', color: '#e11d48' },
  POISON: { label: 'ЯД', color: '#65a30d' },
  HP_BURN: { label: 'ОЖОГ', color: '#ea580c' },
  LEECH: { label: 'ПАРАЗИТ', color: '#be123c' },
  STUN: { label: 'СТАН', color: '#d97706' },
  FREEZE: { label: 'ЛЁД', color: '#0284c7' },
  PROVOKE: { label: 'ПРОВОК', color: '#c2410c' },
  BLOCK_BUFFS: { label: 'БЛ.БАФ', color: '#7f1d1d' },
  HEAL_REDUCTION: { label: '-ХИЛ', color: '#9f1239' },
  ATK_UP: { label: '+ATK', color: '#16a34a' },
  DEF_UP: { label: '+DEF', color: '#15803d' },
  SPD_UP: { label: '+SPD', color: '#0284c7' },
  CRIT_UP: { label: '+КРИТ', color: '#0d9488' },
  SHIELD: { label: 'ЩИТ', color: '#d97706' },
  BLOCK_DAMAGE: { label: 'БЛОК', color: '#2563eb' },
  UNKILLABLE: { label: 'БЕССМ', color: '#7c3aed' },
  COUNTERATTACK: { label: 'КОНТР', color: '#ca8a04' },
  REVIVE_ON_DEATH: { label: 'ВОЗРОЖ', color: '#059669' },
  CONTINUOUS_HEAL: { label: 'РЕГЕН', color: '#10b981' }
};

const AFF_GLYPH: Record<Affinity, { mark: string; col: string }> = {
  FORCE: { mark: '▲', col: '#ef4444' },
  MAGIC: { mark: '◆', col: '#38bdf8' },
  SPIRIT: { mark: '✦', col: '#4ade80' },
  VOID: { mark: '❖', col: '#c084fc' }
};

function getUniquePaletteColor(seed: number, fallback: string, rarity?: Rarity): string {
  if (rarity === 'MYTHIC') {
    const mythicHues = [345, 355, 8, 18, 332, 342, 14, 24];
    const h = mythicHues[Math.abs(seed) % mythicHues.length];
    return `hsl(${h}, 92%, 62%)`;
  }
  const goldenAngle = 137.508;
  const hue = Math.round((Math.abs(seed) * goldenAngle + 25) % 360);
  const sat = 78 + (Math.abs(seed) % 18);
  const light = 54 + (Math.abs(seed * 3) % 14);
  return fallback && seed < 0 ? fallback : `hsl(${hue}, ${sat}%, ${light}%)`;
}

interface UniqueFigureProps {
  seed: number;
  color: string;
  model: CharacterModel;
  width: number;
  height: number;
  flipX?: boolean;
  filter?: string;
  hasShield?: boolean;
  hasDefDown?: boolean;
  hasStun?: boolean;
  slashActive?: boolean;
  isAttacking?: boolean;
  isBoss?: boolean;
}

const UniqueStickFigure: React.FC<UniqueFigureProps> = ({
  seed,
  color,
  model,
  width,
  height,
  flipX = false,
  filter = 'none',
  hasShield = false,
  hasDefDown = false,
  hasStun = false,
  slashActive = false,
  isAttacking = false,
  isBoss = false
}) => {
  const s = Math.abs(seed);
  const headStyle = s % 6;
  const weaponStyle = s % 7;
  const backStyle = s % 5;
  const stanceShift = ((s % 5) - 2) * 2.2;
  const armAngle = ((s % 7) - 3) * 3;
  const accentCol = `hsl(${(s * 53 + 120) % 360}, 90%, 66%)`;

  return (
    <svg
      viewBox="0 0 110 120"
      style={{
        width,
        height,
        overflow: 'visible',
        transform: flipX ? 'scaleX(-1)' : 'none',
        filter
      }}
    >
      <ellipse
        cx="52"
        cy="68"
        rx="33"
        ry="37"
        fill="none"
        stroke={isBoss ? '#fbbf24' : color}
        strokeWidth={isBoss ? '2' : '1.15'}
        strokeDasharray="4 4"
        opacity={isBoss ? '0.65' : '0.3'}
      />

      {backStyle === 1 && <polygon points="48,40 16,54 26,84 50,68" fill={color} opacity="0.28" />}
      {backStyle === 2 && <path d="M46 44 L14 26 L24 48 L12 58 L46 60" fill={accentCol} opacity="0.28" />}
      {backStyle === 3 && (
        <polygon points="52,18 22,52 34,88 70,88 82,52" fill="none" stroke={accentCol} strokeWidth="1.4" opacity="0.45" />
      )}
      {backStyle === 4 && <circle cx="24" cy="42" r="8" fill={accentCol} opacity="0.32" />}

      {hasShield && (
        <ellipse
          cx="52"
          cy="64"
          rx="38"
          ry="45"
          fill="rgba(251, 146, 60, 0.16)"
          stroke="#fb923c"
          strokeWidth="2.3"
        />
      )}

      {hasDefDown && (
        <path
          d="M36 44 L48 54 L40 62 L52 72"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.9"
        />
      )}

      {hasStun && (
        <text x="52" y="9" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">
          ✦✦
        </text>
      )}

      {(slashActive || isAttacking) && (
        <g>
          <path d="M18 20 Q76 38 98 96" fill="none" stroke="#fde047" strokeWidth="5" strokeLinecap="round" opacity="0.95" />
          <circle cx="88" cy="44" r="14" fill="#fef08a" opacity="0.25" />
        </g>
      )}

      <circle cx="52" cy="27" r="10.5" fill="#090d16" stroke={color} strokeWidth="3.5" />

      {headStyle === 1 && (
        <path d="M41 23 L32 10 L46 18 M63 23 L72 10 L58 18" fill="none" stroke={accentCol} strokeWidth="2.8" strokeLinecap="round" />
      )}
      {headStyle === 2 && (
        <path d="M41 20 L46 10 L52 17 L58 10 L63 20" fill="none" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {headStyle === 3 && <path d="M39 29 Q52 9 65 29" fill="none" stroke={color} strokeWidth="3.2" />}
      {headStyle === 4 && <ellipse cx="52" cy="10" rx="11" ry="3" fill="none" stroke="#fde047" strokeWidth="2" />}
      {headStyle === 5 && <path d="M52 15 L52 6 M44 17 L60 17" stroke={accentCol} strokeWidth="2.8" strokeLinecap="round" />}

      <circle cx="56" cy="26" r="2.2" fill="#fff" />

      <line x1="52" y1="37.5" x2="52" y2="74" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <line x1="52" y1="74" x2={37 + stanceShift} y2="108" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <line x1="52" y1="74" x2={66 - stanceShift} y2="108" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <line
        x1="52"
        y1="48"
        x2={isAttacking ? 84 : 74}
        y2={isAttacking ? 34 : 52 + armAngle}
        stroke={color}
        strokeWidth="3.3"
        strokeLinecap="round"
      />

      {weaponStyle === 0 && (
        <g>
          <line x1="68" y1="66" x2="96" y2="16" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="62" y1="54" x2="78" y2="62" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}
      {weaponStyle === 1 && (
        <g>
          <line x1="72" y1="16" x2="70" y2="108" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <path d="M72 16 Q96 14 101 35" fill="none" stroke={accentCol} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {weaponStyle === 2 && (
        <g>
          <line x1="60" y1="74" x2="83" y2="26" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="72" y="14" width="22" height="14" rx="3" transform="rotate(-25 83 21)" fill="#475569" stroke="#f8fafc" strokeWidth="2" />
        </g>
      )}
      {weaponStyle === 3 && (
        <g>
          <line x1="28" y1="92" x2="95" y2="22" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <polygon points="95,22 84,25 92,33" fill={accentCol} />
        </g>
      )}
      {weaponStyle === 4 && (
        <g>
          <line x1="74" y1="15" x2="72" y2="108" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="74" cy="15" r="6.5" fill={accentCol} stroke="#fff" strokeWidth="1.5" />
        </g>
      )}
      {weaponStyle === 5 && (
        <g>
          <line x1="66" y1="76" x2="82" y2="22" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M80 20 Q98 20 94 38 Q84 34 80 28" fill={accentCol} stroke="#f8fafc" strokeWidth="1.5" />
        </g>
      )}
      {weaponStyle === 6 && (
        <g>
          <polygon points="74,46 95,38 80,52" fill={accentCol} />
          <line x1="52" y1="55" x2="34" y2="62" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <polygon points="34,62 15,58 28,68" fill={accentCol} />
        </g>
      )}

      {model === 'BASTION' && s % 2 === 0 && (
        <rect x="65" y="36" width="12" height="32" rx="4" fill="#1e293b" stroke="#fb923c" strokeWidth="2.2" />
      )}
    </svg>
  );
};

export const Stickman: React.FC<Props> = ({
  unit,
  miniModel,
  miniColor,
  miniRarity,
  miniAffinity,
  visualSeed = 0,
  isLeader = false,
  isActive = false,
  isTargeted = false,
  isAttacking = false,
  isHit = false,
  slashActive = false,
  onSelect
}) => {
  if (miniModel) {
    const color = getUniquePaletteColor(visualSeed, miniColor || '#fbbf24', miniRarity);
    const isMythicMini = miniRarity === 'MYTHIC';
    const affInfo = miniAffinity ? AFF_GLYPH[miniAffinity] : null;
    return (
      <div
        style={{
          position: 'relative',
          width: 44,
          height: 44,
          borderRadius: 10,
          background: isMythicMini
            ? 'radial-gradient(circle at 50% 35%, rgba(244,63,94,0.28), #090d16)'
            : 'radial-gradient(circle at 50% 35%, rgba(30,41,59,0.92), #090d16)',
          border: `1.5px solid ${color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: isMythicMini ? '0 0 15px rgba(244,63,94,0.65)' : `0 0 10px ${color}33`
        }}
      >
        {affInfo && (
          <span style={{ position: 'absolute', top: 1, right: 3, fontSize: 8, fontWeight: 900, color: affInfo.col }}>
            {affInfo.mark}
          </span>
        )}
        <UniqueStickFigure seed={visualSeed} color={color} model={miniModel} width={35} height={37} />
      </div>
    );
  }

  if (!unit) return null;

  const isEnemy = unit.team === 'ENEMY';
  const hasDefDown = unit.effects.some((e) => e.type === 'DEF_DOWN');
  const hasStun = unit.effects.some((e) => e.type === 'STUN' || e.type === 'FREEZE');
  const hasShield = unit.shieldHp > 0 || unit.effects.some((e) => e.type === 'SHIELD' || e.type === 'BLOCK_DAMAGE');
  const poisonCount = unit.effects.filter((e) => e.type === 'POISON' || e.type === 'HP_BURN').length;
  const affGlyph = AFF_GLYPH[unit.affinity];
  const resolvedColor =
    unit.team === 'PLAYER'
      ? getUniquePaletteColor(unit.visualSeed ?? 0, unit.color, unit.isMythic ? 'MYTHIC' : undefined)
      : unit.color;

  if (unit.isDead) {
    return (
      <div
        style={{
          width: 96,
          height: 112,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          opacity: 0.25
        }}
      >
        <span style={{ fontSize: 10, fontWeight: 900, color: '#64748b', letterSpacing: 1 }}>ПАЛ</span>
        <div style={{ width: 46, height: 3, background: '#334155', borderRadius: 4, marginTop: 4 }} />
      </div>
    );
  }

  const hpPct = Math.max(0, Math.min(100, (unit.currentHp / unit.maxHp) * 100));
  const shieldPct = Math.max(0, Math.min(100, (unit.shieldHp / unit.maxHp) * 100));
  const tmPct = Math.max(0, Math.min(100, unit.turnMeter));

  return (
    <div
      onClick={() => isEnemy && onSelect && onSelect(unit.uid)}
      style={{
        position: 'relative',
        width: 96,
        height: 114,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        cursor: isEnemy ? 'pointer' : 'default',
        transition: 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)',
        transform: isAttacking
          ? `translateX(${isEnemy ? -54 : 54}px) translateY(-6px) scale(1.16)`
          : isHit
          ? `translateX(${isEnemy ? 12 : -12}px) scale(0.93)`
          : isActive
          ? 'translateY(-3px) scale(1.04)'
          : 'translateX(0) scale(1)',
        zIndex: isAttacking ? 25 : isActive ? 15 : 5
      }}
    >
      {isActive && (
        <div
          style={{
            position: 'absolute',
            top: -8,
            background: 'linear-gradient(90deg, #f59e0b, #fde047)',
            color: '#090d16',
            fontSize: 8,
            fontWeight: 900,
            padding: '1px 6px',
            borderRadius: 99,
            boxShadow: '0 0 10px rgba(251,191,36,0.85)'
          }}
        >
          ХОД
        </div>
      )}
      {isLeader && !isActive && (
        <div
          style={{
            position: 'absolute',
            top: -8,
            background: 'rgba(251, 191, 36, 0.22)',
            border: '1px solid #fbbf24',
            color: '#fde047',
            fontSize: 7,
            fontWeight: 900,
            padding: '0 4px',
            borderRadius: 99
          }}
        >
          ♛ ЛИДЕР
        </div>
      )}
      {isTargeted && !isActive && (
        <div
          style={{
            position: 'absolute',
            top: -6,
            width: 11,
            height: 11,
            border: '2px solid #ef4444',
            boxShadow: '0 0 8px rgba(239,68,68,0.8)',
            transform: 'rotate(45deg)'
          }}
        />
      )}

      {/* Индикаторы боссов Подземелий (Щит Лавы / Дыхание Дракона) */}
      {unit.bossMechanics === 'FIRE_KNIGHT' && (
        <div
          style={{
            background: (unit.bossShieldHits || 0) > 0 ? '#ea580c' : '#16a34a',
            color: '#fff',
            fontSize: 7,
            fontWeight: 900,
            padding: '1px 5px',
            borderRadius: 4,
            marginBottom: 2
          }}
        >
          {(unit.bossShieldHits || 0) > 0
            ? `🛡 ЩИТ: ${unit.bossShieldHits}/${unit.bossMaxShieldHits || 10}`
            : '💥 ЩИТ СБИТ!'}
        </div>
      )}
      {unit.bossMechanics === 'DRAGON' && (
        <div
          style={{
            background: '#9a3412',
            color: '#fed7aa',
            fontSize: 7,
            fontWeight: 900,
            padding: '1px 5px',
            borderRadius: 4,
            marginBottom: 2
          }}
        >
          🔥 ЗАРЯД: {unit.bossBreathCharge || 0}%
        </div>
      )}

      <div
        style={{
          width: 84,
          background: 'rgba(9, 13, 22, 0.94)',
          border: isTargeted
            ? '1.5px solid #ef4444'
            : isActive
            ? '1.5px solid #fbbf24'
            : '1px solid #334155',
          borderRadius: 6,
          padding: '2px 5px',
          marginBottom: 2
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9, fontWeight: 800, marginBottom: 1 }}>
          <span style={{ color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {unit.name}
          </span>
          <span style={{ fontSize: 8, fontWeight: 900, color: affGlyph.col }}>{affGlyph.mark}</span>
        </div>

        {/* HP + Щит */}
        <div style={{ position: 'relative', width: '100%', height: 4.5, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
          <div
            style={{
              width: `${hpPct}%`,
              height: '100%',
              background: isEnemy ? 'linear-gradient(90deg, #e11d48, #fb7185)' : 'linear-gradient(90deg, #059669, #34d399)',
              transition: 'width 0.2s ease'
            }}
          />
          {shieldPct > 0 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${shieldPct}%`,
                height: '100%',
                background: 'rgba(251, 146, 60, 0.85)'
              }}
            />
          )}
        </div>

        {/* Turn Meter */}
        <div style={{ width: '100%', height: 2.5, background: '#1e293b', borderRadius: 2, overflow: 'hidden', marginTop: 1.5 }}>
          <div style={{ width: `${tmPct}%`, height: '100%', background: '#fbbf24' }} />
        </div>
      </div>

      {/* Баффы и Дебаффы */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, minHeight: 11, marginBottom: 1 }}>
        {unit.effects.slice(0, 5).map((eff, i) => (
          <span
            key={i}
            style={{
              background: BADGE_INFO[eff.type]?.color || '#475569',
              color: '#fff',
              fontSize: 6.5,
              fontWeight: 900,
              padding: '0 3px',
              borderRadius: 3
            }}
          >
            {BADGE_INFO[eff.type]?.label || eff.type}·{eff.turns}
          </span>
        ))}
      </div>

      <UniqueStickFigure
        seed={unit.visualSeed ?? 0}
        color={resolvedColor}
        model={unit.model}
        width={unit.isBoss ? 72 : 62}
        height={unit.isBoss ? 72 : 64}
        flipX={isEnemy}
        hasShield={hasShield}
        hasDefDown={hasDefDown}
        hasStun={hasStun}
        slashActive={slashActive}
        isAttacking={isAttacking}
        isBoss={unit.isBoss}
        filter={
          isHit
            ? 'brightness(1.85) saturate(1.3)'
            : isAttacking
            ? `drop-shadow(0 0 9px ${resolvedColor})`
            : hasDefDown
            ? 'drop-shadow(0 0 6px rgba(239,68,68,0.9))'
            : poisonCount > 0
            ? 'drop-shadow(0 0 5px rgba(234,88,12,0.85))'
            : 'none'
        }
      />

      <div
        style={{
          width: 48,
          height: 5,
          borderRadius: '50%',
          background: isActive ? 'rgba(251, 191, 36, 0.8)' : `${resolvedColor}44`,
          border: `1px solid ${resolvedColor}66`,
          boxShadow: isActive ? '0 0 8px #fbbf24' : `0 0 6px ${resolvedColor}55`
        }}
      />
    </div>
  );
};

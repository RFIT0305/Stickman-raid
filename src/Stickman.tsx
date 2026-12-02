import React from 'react';
import { Affinity, BattleUnit, CharacterModel, EffectType, Rarity } from './battleData';

interface Props {
  unit?: BattleUnit;
  miniModel?: CharacterModel;
  miniColor?: string;
  miniRarity?: Rarity;
  miniAffinity?: Affinity;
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
  ATK_UP: { label: '+ATK', color: '#16a34a' },
  POISON: { label: 'ЯД', color: '#65a30d' },
  STUN: { label: 'СТАН', color: '#d97706' },
  SPD_UP: { label: '+SPD', color: '#0284c7' },
  SHIELD: { label: 'ЩИТ', color: '#ea580c' }
};

const AFF_GLYPH: Record<Affinity, { mark: string; col: string }> = {
  FORCE: { mark: '▲', col: '#ef4444' },
  MAGIC: { mark: '◆', col: '#38bdf8' },
  SPIRIT: { mark: '✦', col: '#4ade80' },
  VOID: { mark: '❖', col: '#c084fc' }
};

export const Stickman: React.FC<Props> = ({
  unit,
  miniModel,
  miniColor,
  miniRarity,
  miniAffinity,
  isLeader = false,
  isActive = false,
  isTargeted = false,
  isAttacking = false,
  isHit = false,
  slashActive = false,
  onSelect
}) => {
  if (miniModel) {
    const color = miniColor || '#fbbf24';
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
          boxShadow: isMythicMini
            ? '0 0 15px rgba(244,63,94,0.65)'
            : `0 0 10px ${color}33`
        }}
      >
        {affInfo && (
          <span
            style={{
              position: 'absolute',
              top: 1,
              right: 3,
              fontSize: 8,
              fontWeight: 900,
              color: affInfo.col
            }}
          >
            {affInfo.mark}
          </span>
        )}
        <svg viewBox="0 0 110 120" style={{ width: 35, height: 37, overflow: 'visible' }}>
          {miniModel === 'VALKYR' && (
            <polygon points="48,42 20,54 32,78 50,66" fill={color} opacity="0.28" />
          )}
          {miniModel === 'KELVIN' && (
            <polygon points="48,40 24,52 28,84 50,70" fill={color} opacity="0.24" />
          )}
          <circle cx="52" cy="27" r="10.5" fill="#090d16" stroke={color} strokeWidth="3.5" />
          {miniModel === 'BORG' && (
            <path
              d="M41 23 L33 11 L46 18 M63 23 L71 11 L58 18"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
          {miniModel === 'VALKYR' && (
            <path
              d="M42 20 L52 9 L62 20"
              fill="none"
              stroke="#fde047"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
          {miniModel === 'VEX' && (
            <path d="M40 28 Q52 10 64 28" fill="none" stroke={color} strokeWidth="3" />
          )}
          {miniModel === 'SERAPH' && (
            <ellipse cx="52" cy="11" rx="11" ry="3" fill="none" stroke="#fde047" strokeWidth="2" />
          )}
          {miniModel === 'MORT' && (
            <path d="M41 24 L52 13 L63 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          )}
          <circle cx="56" cy="26" r="2.2" fill="#fff" />
          <line x1="52" y1="37.5" x2="52" y2="74" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="52" y1="74" x2="36" y2="108" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="52" y1="74" x2="66" y2="108" stroke={color} strokeWidth="4" strokeLinecap="round" />

          {miniModel === 'VALKYR' && (
            <g>
              <line x1="52" y1="48" x2="74" y2="54" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="28" y1="92" x2="94" y2="24" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
              <polygon points="94,24 84,26 92,34" fill="#38bdf8" />
            </g>
          )}
          {miniModel === 'BORG' && (
            <g>
              <line x1="52" y1="48" x2="72" y2="54" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
              <line x1="58" y1="74" x2="82" y2="26" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
              <rect
                x="72"
                y="14"
                width="22"
                height="14"
                rx="3"
                transform="rotate(-25 83 21)"
                fill="#94a3b8"
                stroke="#f8fafc"
                strokeWidth="2"
              />
            </g>
          )}
          {miniModel === 'VEX' && (
            <g>
              <line x1="52" y1="48" x2="72" y2="44" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <polygon points="72,44 92,36 78,49" fill="#a3e635" />
              <line x1="52" y1="55" x2="34" y2="62" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <polygon points="34,62 16,58 28,68" fill="#a3e635" />
            </g>
          )}
          {miniModel === 'KELVIN' && (
            <g>
              <line x1="52" y1="48" x2="74" y2="52" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
              <line x1="68" y1="64" x2="96" y2="14" stroke="#f8fafc" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="62" y1="53" x2="78" y2="61" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          )}
          {miniModel === 'SERAPH' && (
            <g>
              <line x1="52" y1="48" x2="72" y2="50" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="74" y1="14" x2="72" y2="108" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
              <circle cx="74" cy="14" r="6.5" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            </g>
          )}
          {miniModel === 'MORT' && (
            <g>
              <line x1="52" y1="48" x2="72" y2="52" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="72" y1="16" x2="70" y2="108" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
              <path d="M72 16 Q95 14 100 34" fill="none" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {miniModel === 'NIX' && (
            <g>
              <line x1="52" y1="48" x2="70" y2="45" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="70" y1="45" x2="86" y2="40" stroke="#84cc16" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="34" cy="56" r="5" fill="#65a30d" stroke="#d9f99d" strokeWidth="1.5" />
            </g>
          )}
          {miniModel === 'BASTION' && (
            <g>
              <rect x="64" y="34" width="14" height="36" rx="4" fill="#1e293b" stroke="#fb923c" strokeWidth="2.5" />
              <line x1="52" y1="50" x2="34" y2="42" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="30" cy="39" r="5.5" fill="#cbd5e1" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (!unit) return null;

  const isEnemy = unit.team === 'ENEMY';
  const hasDefDown = unit.effects.some((e) => e.type === 'DEF_DOWN');
  const hasStun = unit.effects.some((e) => e.type === 'STUN');
  const hasShield = unit.shieldHp > 0 || unit.effects.some((e) => e.type === 'SHIELD');
  const poisonCount = unit.effects.filter((e) => e.type === 'POISON').length;
  const isVulnerable = Boolean(unit.isBoss && unit.vulnerableTurns && unit.vulnerableTurns > 0);
  const affGlyph = AFF_GLYPH[unit.affinity];

  if (unit.isDead) {
    return (
      <div
        style={{
          width: 92,
          height: 106,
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
  const tmPct = Math.max(0, Math.min(100, unit.turnMeter));

  return (
    <div
      onClick={() => isEnemy && onSelect && onSelect(unit.uid)}
      style={{
        position: 'relative',
        width: 92,
        height: 106,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        cursor: isEnemy ? 'pointer' : 'default',
        transition: 'transform 0.16s ease',
        transform: isAttacking
          ? `translateX(${isEnemy ? -38 : 38}px) scale(1.13)`
          : isHit
          ? `translateX(${isEnemy ? 8 : -8}px) scale(0.95)`
          : 'translateX(0) scale(1)',
        zIndex: isAttacking ? 25 : isActive ? 15 : 5
      }}
    >
      {isActive && (
        <div
          style={{
            position: 'absolute',
            top: -7,
            background: 'linear-gradient(90deg, #f59e0b, #fde047)',
            color: '#090d16',
            fontSize: 8,
            fontWeight: 900,
            padding: '1px 6px',
            borderRadius: 99,
            boxShadow: '0 0 10px rgba(251,191,36,0.85)',
            letterSpacing: 0.5
          }}
        >
          ХОД
        </div>
      )}
      {isLeader && !isActive && (
        <div
          style={{
            position: 'absolute',
            top: -7,
            background: 'rgba(251, 191, 36, 0.2)',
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
            top: -5,
            width: 11,
            height: 11,
            border: '2px solid #ef4444',
            boxShadow: '0 0 8px rgba(239,68,68,0.8)',
            transform: 'rotate(45deg)'
          }}
        />
      )}

      <div
        style={{
          width: 78,
          background: 'rgba(9, 13, 22, 0.92)',
          border: isVulnerable
            ? '1.5px solid #facc15'
            : isTargeted
            ? '1px solid #ef4444'
            : isActive
            ? '1px solid #fbbf24'
            : '1px solid #334155',
          borderRadius: 6,
          padding: '2px 5px',
          marginBottom: 2,
          boxShadow: isVulnerable ? '0 0 10px rgba(250,204,21,0.65)' : '0 2px 6px rgba(0,0,0,0.6)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 9,
            fontWeight: 800,
            marginBottom: 1
          }}
        >
          <span
            style={{
              color: '#f8fafc',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {unit.name}
          </span>
          <span
            style={{
              fontSize: 8,
              fontWeight: 900,
              color: affGlyph.col
            }}
          >
            {affGlyph.mark}
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: 4,
            background: '#1e293b',
            borderRadius: 3,
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              width: `${hpPct}%`,
              height: '100%',
              background: isEnemy
                ? 'linear-gradient(90deg, #e11d48, #fb7185)'
                : 'linear-gradient(90deg, #059669, #34d399)',
              transition: 'width 0.2s ease'
            }}
          />
        </div>
        <div
          style={{
            width: '100%',
            height: 2.5,
            background: '#1e293b',
            borderRadius: 2,
            overflow: 'hidden',
            marginTop: 1.5
          }}
        >
          <div
            style={{
              width: `${tmPct}%`,
              height: '100%',
              background: '#fbbf24'
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 2,
          minHeight: 11,
          marginBottom: 1
        }}
      >
        {isVulnerable && (
          <span
            style={{
              background: '#facc15',
              color: '#090d16',
              fontSize: 7,
              fontWeight: 900,
              padding: '0 3px',
              borderRadius: 3
            }}
          >
            УЯЗВ. +35%
          </span>
        )}
        {unit.effects.map((eff, i) => (
          <span
            key={i}
            style={{
              background: BADGE_INFO[eff.type].color,
              color: '#fff',
              fontSize: 7,
              fontWeight: 900,
              padding: '0 3px',
              borderRadius: 3
            }}
          >
            {BADGE_INFO[eff.type].label}·{eff.turns}
          </span>
        ))}
      </div>

      <svg
        viewBox="0 0 110 120"
        style={{
          width: 62,
          height: 64,
          overflow: 'visible',
          transform: isEnemy ? 'scaleX(-1)' : 'none',
          filter: isHit
            ? 'brightness(1.8)'
            : hasDefDown
            ? 'drop-shadow(0 0 6px rgba(239,68,68,0.9))'
            : poisonCount > 0
            ? 'drop-shadow(0 0 5px rgba(132,204,22,0.8))'
            : 'none'
        }}
      >
        <ellipse
          cx="52"
          cy="68"
          rx="32"
          ry="36"
          fill="none"
          stroke={isVulnerable ? '#facc15' : unit.color}
          strokeWidth={isVulnerable ? '2' : '1.2'}
          strokeDasharray="4 4"
          opacity={isVulnerable ? '0.75' : '0.32'}
        />

        {hasShield && (
          <ellipse
            cx="52"
            cy="64"
            rx="37"
            ry="44"
            fill="rgba(251, 146, 60, 0.14)"
            stroke="#fb923c"
            strokeWidth="2"
          />
        )}

        {hasDefDown && (
          <path
            d="M36 44 L48 54 L40 62 L52 72"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        )}

        {hasStun && (
          <text
            x="52"
            y="10"
            textAnchor="middle"
            fill="#facc15"
            fontSize="11"
            fontWeight="900"
          >
            ✦✦
          </text>
        )}

        {slashActive && (
          <path
            d="M22 24 Q74 42 92 94"
            fill="none"
            stroke="#fde047"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.92"
          />
        )}

        {unit.model === 'VALKYR' && (
          <polygon points="48,42 20,54 32,78 50,66" fill={unit.color} opacity="0.28" />
        )}
        {unit.model === 'KELVIN' && (
          <polygon points="48,40 24,52 28,84 50,70" fill={unit.color} opacity="0.24" />
        )}

        <circle
          cx="52"
          cy="27"
          r="10.5"
          fill="#090d16"
          stroke={unit.color}
          strokeWidth="3.5"
        />

        {unit.model === 'BORG' && (
          <path
            d="M41 23 L33 11 L46 18 M63 23 L71 11 L58 18"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        {unit.model === 'VALKYR' && (
          <path
            d="M42 20 L52 9 L62 20"
            fill="none"
            stroke="#fde047"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}
        {unit.model === 'VEX' && (
          <path d="M40 28 Q52 10 64 28" fill="none" stroke={unit.color} strokeWidth="3" />
        )}
        {unit.model === 'SERAPH' && (
          <ellipse cx="52" cy="11" rx="11" ry="3" fill="none" stroke="#fde047" strokeWidth="2" />
        )}
        {unit.model === 'MORT' && (
          <path d="M41 24 L52 13 L63 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
        )}

        <circle cx="56" cy="26" r="2.2" fill="#fff" />

        <line
          x1="52"
          y1="37.5"
          x2="52"
          y2="74"
          stroke={unit.color}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <line
          x1="52"
          y1="74"
          x2={unit.model === 'BORG' || unit.model === 'BASTION' ? 33 : 38}
          y2="108"
          stroke={unit.color}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1="52"
          y1="74"
          x2={unit.model === 'BORG' || unit.model === 'BASTION' ? 68 : 65}
          y2="108"
          stroke={unit.color}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {unit.model === 'VALKYR' && (
          <g>
            <line x1="52" y1="48" x2="74" y2="54" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="28" y1="92" x2="94" y2="24" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <polygon points="94,24 84,26 92,34" fill="#38bdf8" />
          </g>
        )}

        {unit.model === 'BORG' && (
          <g>
            <line x1="52" y1="48" x2="72" y2="54" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="58" y1="74" x2="82" y2="26" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
            <rect
              x="72"
              y="14"
              width="22"
              height="14"
              rx="3"
              transform="rotate(-25 83 21)"
              fill="#94a3b8"
              stroke="#f8fafc"
              strokeWidth="2"
            />
          </g>
        )}

        {unit.model === 'VEX' && (
          <g>
            <line x1="52" y1="48" x2="72" y2="44" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="72,44 92,36 78,49" fill="#a3e635" />
            <line x1="52" y1="55" x2="34" y2="62" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="34,62 16,58 28,68" fill="#a3e635" />
          </g>
        )}

        {unit.model === 'KELVIN' && (
          <g>
            <line x1="52" y1="48" x2="74" y2="52" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="68" y1="64" x2="96" y2="14" stroke="#f8fafc" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="62" y1="53" x2="78" y2="61" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {unit.model === 'SERAPH' && (
          <g>
            <line x1="52" y1="48" x2="72" y2="50" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="74" y1="14" x2="72" y2="108" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <circle cx="74" cy="14" r="6.5" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
          </g>
        )}

        {unit.model === 'MORT' && (
          <g>
            <line x1="52" y1="48" x2="72" y2="52" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="72" y1="16" x2="70" y2="108" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <path d="M72 16 Q95 14 100 34" fill="none" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {unit.model === 'NIX' && (
          <g>
            <line x1="52" y1="48" x2="70" y2="45" stroke={unit.color} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="70" y1="45" x2="86" y2="40" stroke="#84cc16" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="34" cy="56" r="5" fill="#65a30d" stroke="#d9f99d" strokeWidth="1.5" />
          </g>
        )}

        {unit.model === 'BASTION' && (
          <g>
            <rect x="64" y="34" width="14" height="36" rx="4" fill="#1e293b" stroke="#fb923c" strokeWidth="2.5" />
            <line x1="52" y1="50" x2="34" y2="42" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="30" cy="39" r="5.5" fill="#cbd5e1" />
          </g>
        )}
      </svg>

      <div
        style={{
          width: 48,
          height: 5,
          borderRadius: '50%',
          background: isActive ? 'rgba(251, 191, 36, 0.8)' : `${unit.color}44`,
          border: `1px solid ${unit.color}66`,
          boxShadow: isActive ? '0 0 8px #fbbf24' : `0 0 6px ${unit.color}55`
        }}
      />
    </div>
  );
};

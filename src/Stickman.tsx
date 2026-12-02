import React from 'react';
import { BattleUnit, EffectType } from './battleData';

interface Props {
  unit: BattleUnit;
  isActive: boolean;
  isTargeted: boolean;
  isAttacking: boolean;
  onSelect: (uid: string) => void;
}

const BADGE_INFO: Record<EffectType, { label: string; color: string }> = {
  DEF_DOWN: { label: '-DEF', color: '#dc2626' },
  ATK_UP: { label: '+ATK', color: '#16a34a' },
  POISON: { label: 'ЯД', color: '#65a30d' },
  STUN: { label: 'СТАН', color: '#d97706' },
  SPD_UP: { label: '+SPD', color: '#0284c7' }
};

export const Stickman: React.FC<Props> = ({
  unit,
  isActive,
  isTargeted,
  isAttacking,
  onSelect
}) => {
  const isEnemy = unit.team === 'ENEMY';

  if (unit.isDead) {
    return (
      <div style={{ width: 92, height: 126, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', opacity: 0.25 }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: '#64748b' }}>ПАЛ</span>
        <div style={{ width: 44, height: 4, background: '#334155', borderRadius: 4, marginTop: 4 }} />
      </div>
    );
  }

  const hpPct = Math.max(0, Math.min(100, (unit.currentHp / unit.maxHp) * 100));
  const tmPct = Math.max(0, Math.min(100, unit.turnMeter));

  return (
    <div
      onClick={() => isEnemy && onSelect(unit.uid)}
      style={{
        position: 'relative',
        width: 92,
        height: 126,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        cursor: isEnemy ? 'pointer' : 'default',
        transition: 'transform 0.2s ease',
        transform: isAttacking
          ? `translateX(${isEnemy ? -36 : 36}px) scale(1.12)`
          : 'translateX(0) scale(1)',
        zIndex: isAttacking ? 20 : 5
      }}
    >
      {/* Индикатор активного хода или выбранной цели */}
      {isActive && (
        <div style={{
          position: 'absolute',
          top: -8,
          background: '#fbbf24',
          color: '#090d16',
          fontSize: 9,
          fontWeight: 900,
          padding: '1px 6px',
          borderRadius: 99,
          boxShadow: '0 0 10px #fbbf24'
        }}>
          ХОД
        </div>
      )}
      {isTargeted && !isActive && (
        <div style={{
          position: 'absolute',
          top: -6,
          width: 12,
          height: 12,
          border: '2px solid #ef4444',
          transform: 'rotate(45deg)'
        }} />
      )}

      {/* Плашка имени, HP и полоски хода */}
      <div style={{
        width: 78,
        background: 'rgba(15, 23, 42, 0.9)',
        border: isTargeted ? '1px solid #ef4444' : '1px solid #334155',
        borderRadius: 6,
        padding: '3px 5px',
        marginBottom: 2
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9, fontWeight: 800, marginBottom: 2 }}>
          <span style={{ color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {unit.name}
          </span>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: unit.color }} />
        </div>
        {/* Полоска HP */}
        <div style={{ width: '100%', height: 5, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            width: `${hpPct}%`,
            height: '100%',
            background: isEnemy ? '#f43f5e' : '#10b981',
            transition: 'width 0.25s ease'
          }} />
        </div>
        {/* Полоска хода */}
        <div style={{ width: '100%', height: 3, background: '#1e293b', borderRadius: 2, overflow: 'hidden', marginTop: 2 }}>
          <div style={{
            width: `${tmPct}%`,
            height: '100%',
            background: '#fbbf24'
          }} />
        </div>
      </div>

      {/* Баффы и дебаффы */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, minHeight: 13, marginBottom: 1 }}>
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

      {/* Стикмен */}
      <svg
        viewBox="0 0 100 120"
        style={{
          width: 68,
          height: 76,
          overflow: 'visible',
          transform: isEnemy ? 'scaleX(-1)' : 'none'
        }}
      >
        <circle cx="50" cy="65" r="32" fill="none" stroke={unit.color} strokeWidth="1.5" strokeDasharray="5 4" opacity="0.35" />
        <circle cx="50" cy="26" r="11" fill="#090d16" stroke={unit.color} strokeWidth="3.5" />
        <circle cx="54" cy="24" r="2" fill="#fff" />
        <line x1="50" y1="37" x2="50" y2="74" stroke={unit.color} strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="74" x2="36" y2="108" stroke={unit.color} strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="74" x2="65" y2="108" stroke={unit.color} strokeWidth="4" strokeLinecap="round" />

        {unit.weapon === 'GREATSWORD' && (
          <g>
            <line x1="50" y1="48" x2="72" y2="56" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="70" y1="62" x2="88" y2="16" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
            <line x1="65" y1="53" x2="79" y2="58" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {unit.weapon === 'STAFF' && (
          <g>
            <line x1="50" y1="48" x2="70" y2="52" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="72" y1="15" x2="68" y2="108" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            <circle cx="72" cy="14" r="6" fill={unit.color} />
          </g>
        )}
        {unit.weapon === 'DAGGERS' && (
          <g>
            <line x1="50" y1="48" x2="68" y2="44" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="68" y1="44" x2="84" y2="38" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
            <line x1="50" y1="54" x2="34" y2="62" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="34" y1="62" x2="20" y2="68" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {unit.weapon === 'SHIELD_MACE' && (
          <g>
            <line x1="50" y1="48" x2="66" y2="54" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="64" y="42" width="10" height="24" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="50" x2="35" y2="42" stroke={unit.color} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="32" cy="39" r="5" fill="#94a3b8" />
          </g>
        )}
      </svg>

      <div style={{
        width: 50,
        height: 5,
        borderRadius: '50%',
        background: isActive ? 'rgba(251, 191, 36, 0.7)' : 'rgba(0,0,0,0.6)',
        boxShadow: isActive ? '0 0 10px #fbbf24' : 'none'
      }} />
    </div>
  );
};

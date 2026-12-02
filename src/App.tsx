import React from 'react';

export default function App() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle, #1e293b 0%, #090d16 100%)',
        fontFamily: 'system-ui, sans-serif'
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 900, color: '#fbbf24', letterSpacing: 2 }}>
        STICKMAN RAID
      </div>
      <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 8 }}>
        Каркас готов — проверяем сборку APK
      </div>
    </div>
  );
}

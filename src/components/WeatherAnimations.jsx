import React, { useMemo } from 'react';

/* ---- Rain ---- */
export function RainLayer() {
  const drops = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    height: `${Math.random() * 60 + 40}px`,
    delay: `${Math.random() * 2}s`,
    duration: `${Math.random() * 0.6 + 0.6}s`,
    opacity: Math.random() * 0.5 + 0.3,
  })), []);

  return (
    <div className="rain-container">
      {drops.map(d => (
        <div key={d.id} className="raindrop" style={{
          left: d.left, height: d.height,
          animationDelay: d.delay, animationDuration: d.duration, opacity: d.opacity,
        }} />
      ))}
    </div>
  );
}

/* ---- Snow ---- */
export function SnowLayer() {
  const flakes = useMemo(() => {
    const chars = ['❄', '❅', '❆', '✦', '·'];
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      char: chars[Math.floor(Math.random() * chars.length)],
      size: `${Math.random() * 16 + 10}px`,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 5 + 5}s`,
      opacity: Math.random() * 0.6 + 0.3,
    }));
  }, []);

  return (
    <>
      {flakes.map(f => (
        <div key={f.id} className="snowflake" style={{
          left: f.left, fontSize: f.size, color: 'rgba(255,255,255,0.85)',
          animationDelay: f.delay, animationDuration: f.duration, opacity: f.opacity,
        }}>{f.char}</div>
      ))}
    </>
  );
}

/* ---- Clouds ---- */
export function CloudLayer({ color = 'rgba(200,210,220,0.18)' }) {
  const clouds = useMemo(() => Array.from({ length: 6 }, (_, i) => ({
    id: i,
    top: `${5 + i * 13}%`,
    width: `${180 + Math.random() * 220}px`,
    height: `${50 + Math.random() * 60}px`,
    delay: `${i * -8}s`,
    duration: `${30 + Math.random() * 30}s`,
    opacity: Math.random() * 0.35 + 0.15,
  })), []);

  return (
    <div className="cloud-layer">
      {clouds.map(c => (
        <div key={c.id} className="cloud" style={{
          top: c.top, width: c.width, height: c.height,
          background: color, opacity: c.opacity,
          animationDelay: c.delay, animationDuration: c.duration,
        }} />
      ))}
    </div>
  );
}

/* ---- Lightning ---- */
export function LightningLayer() {
  const bolts = useMemo(() => Array.from({ length: 3 }, (_, i) => ({
    id: i,
    left: `${20 + i * 30}%`,
    delay: `${i * 4 + Math.random() * 3}s`,
    duration: `${8 + Math.random() * 6}s`,
  })), []);

  return (
    <>
      <div className="lightning-bolt" />
      {bolts.map(b => (
        <svg key={b.id} className="lightning-svg" style={{
          top: 0, left: b.left, width: '60px', height: '220px',
          animationDelay: b.delay, animationDuration: b.duration,
        }} viewBox="0 0 60 220" fill="none">
          <polyline points="35,0 15,100 30,100 10,220"
            stroke="rgba(220,180,255,0.9)" strokeWidth="2.5" fill="none"
            filter="url(#glow)" />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
        </svg>
      ))}
    </>
  );
}

/* ---- Sun ---- */
export function SunLayer() {
  return (
    <>
      <div className="sun-rays" />
      <div className="sun-glow" />
    </>
  );
}

/* ---- Stars + Moon ---- */
export function NightLayer() {
  const stars = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 75}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2.5 + 1}px`,
    delay: `${Math.random() * 4}s`,
    duration: `${Math.random() * 3 + 2}s`,
  })), []);

  return (
    <>
      <div className="moon-glow" />
      <div className="stars">
        {stars.map(s => (
          <div key={s.id} className="star" style={{
            top: s.top, left: s.left, width: s.size, height: s.size,
            animationDelay: s.delay, animationDuration: s.duration,
          }} />
        ))}
      </div>
    </>
  );
}

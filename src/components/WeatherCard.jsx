import React from 'react';
import { getWeatherEmoji } from '../themes';

function StatPill({ icon, label, value, theme }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
      background: theme.cardBg,
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: '18px', padding: '16px 12px',
      backdropFilter: 'blur(12px)',
      flex: '1 1 0', minWidth: '80px',
      transition: 'all 0.4s ease',
    }}>
      <span style={{ fontSize: '22px' }}>{icon}</span>
      <span style={{
        fontSize: '17px', fontWeight: 700, color: theme.textPrimary,
        fontFamily: 'var(--font-mono)',
      }}>{value}</span>
      <span style={{ fontSize: '11px', color: theme.textSecondary, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
    </div>
  );
}

export default function WeatherCard({ data, theme, isNight }) {
  if (!data) return null;

  const emoji = getWeatherEmoji(data.weather[0].id, isNight);
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const condition = data.weather[0].description;

  return (
    <div className="glass-card fade-in-up delay-2" style={{
      background: theme.cardBg,
      border: `1px solid ${theme.cardBorder}`,
      padding: '36px 32px',
      width: '100%', maxWidth: '520px',
      margin: '0 auto',
      boxShadow: `0 8px 48px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.12)`,
      transition: 'all 0.5s ease',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Shimmer accent */}
      <div style={{
        position: 'absolute', top: '-30px', right: '-30px',
        width: '160px', height: '160px', borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.shimmer} 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Location */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <div style={{ fontSize: '26px', fontWeight: 800, color: theme.textPrimary, lineHeight: 1.1 }}>
            {data.name}
          </div>
          <div style={{ fontSize: '14px', color: theme.textSecondary, fontWeight: 500, marginTop: '4px' }}>
            {data.sys.country}
          </div>
        </div>
        <div style={{
          fontSize: '62px', lineHeight: 1,
          filter: 'drop-shadow(0 2px 12px rgba(0,0,0,0.25))',
          animation: 'fadeInUp 0.6s ease both',
        }}>
          {emoji}
        </div>
      </div>

      {/* Temperature */}
      <div style={{ marginBottom: '8px' }}>
        <span style={{
          fontSize: '88px', fontWeight: 800, lineHeight: 1,
          color: theme.textPrimary,
          letterSpacing: '-4px',
          display: 'block',
        }}>
          {temp}
          <span style={{ fontSize: '40px', fontWeight: 400, letterSpacing: '-1px', opacity: 0.7 }}>°C</span>
        </span>
        <div style={{
          fontSize: '16px', fontWeight: 600, color: theme.accent,
          textTransform: 'capitalize', marginTop: '2px',
          textShadow: `0 0 20px ${theme.accentGlow}88`,
        }}>
          {condition}
        </div>
        <div style={{ fontSize: '13px', color: theme.textSecondary, marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
          Feels like {feelsLike}°C
        </div>
      </div>

      {/* Divider */}
      <div style={{
        height: '1px', background: theme.cardBorder,
        margin: '22px 0',
      }} />

      {/* Stats */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <StatPill icon="💧" label="Humidity" value={`${data.main.humidity}%`} theme={theme} />
        <StatPill icon="🌬️" label="Wind" value={`${Math.round(data.wind.speed)} m/s`} theme={theme} />
        <StatPill icon="🔵" label="Pressure" value={`${data.main.pressure}mb`} theme={theme} />
        <StatPill icon="👁️" label="Visibility" value={`${(data.visibility / 1000).toFixed(1)}km`} theme={theme} />
      </div>

      {/* Sunrise/Sunset */}
      {data.sys && (
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <StatPill icon="🌅" label="Sunrise"
            value={new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            theme={theme}
          />
          <StatPill icon="🌇" label="Sunset"
            value={new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            theme={theme}
          />
        </div>
      )}
    </div>
  );
}

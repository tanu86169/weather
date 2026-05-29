import React from 'react';
import { getWeatherEmoji, getThemeByCondition } from '../themes';

export default function ForecastCard({ forecast, theme }) {
  if (!forecast?.list) return null;

  // Group by day, pick midday entry
  const days = {};
  forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const key = date.toDateString();
    const hour = date.getHours();
    if (!days[key] || Math.abs(hour - 12) < Math.abs(new Date(days[key].dt * 1000).getHours() - 12)) {
      days[key] = item;
    }
  });

  const entries = Object.values(days).slice(1, 6); // Next 5 days

  return (
    <div className="fade-in-up delay-4" style={{ width: '100%', maxWidth: '520px', margin: '0 auto' }}>
      <div style={{
        fontSize: '11px', fontWeight: 700, color: theme.textSecondary,
        textTransform: 'uppercase', letterSpacing: '0.12em',
        marginBottom: '12px', paddingLeft: '4px',
      }}>
        5-Day Forecast
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {entries.map((item, i) => {
          const date = new Date(item.dt * 1000);
          const dayName = date.toLocaleDateString([], { weekday: 'short' });
          const emoji = getWeatherEmoji(item.weather[0].id, false);
          const hi = Math.round(item.main.temp_max);
          const lo = Math.round(item.main.temp_min);

          return (
            <div key={item.dt} className={`glass-card fade-in-up delay-${i + 1}`} style={{
              flex: '1 1 0', minWidth: 0,
              background: theme.cardBg,
              border: `1px solid ${theme.cardBorder}`,
              padding: '14px 8px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
              transition: 'all 0.4s ease',
              boxShadow: `0 4px 20px rgba(0,0,0,0.12)`,
            }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: theme.textSecondary, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{dayName}</span>
              <span style={{ fontSize: '28px' }}>{emoji}</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '15px', fontWeight: 800, color: theme.textPrimary }}>{hi}°</div>
                <div style={{ fontSize: '12px', color: theme.textSecondary, fontFamily: 'var(--font-mono)' }}>{lo}°</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

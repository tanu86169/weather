import React, { useState } from 'react';

export default function SearchBar({ onSearch, theme, loading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = () => {
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div className="fade-in-up" style={{ width: '100%', maxWidth: '520px', margin: '0 auto' }}>
      <div style={{
        display: 'flex', gap: '10px', alignItems: 'center',
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        borderRadius: '100px',
        padding: '8px 8px 8px 24px',
        backdropFilter: 'blur(18px)',
        boxShadow: `0 4px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1)`,
        transition: 'all 0.4s ease',
      }}>
        <span style={{ fontSize: '18px', opacity: 0.7 }}>🔍</span>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Search city..."
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            fontSize: '15px', fontFamily: 'var(--font-display)', fontWeight: 500,
            color: theme.textPrimary,
            letterSpacing: '0.01em',
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            padding: '10px 22px',
            borderRadius: '100px',
            border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentGlow})`,
            color: theme.id === 'sunny' || theme.id === 'snow' ? '#1a1a1a' : '#fff',
            fontFamily: 'var(--font-display)',
            fontWeight: 700, fontSize: '14px', letterSpacing: '0.03em',
            transition: 'all 0.3s ease',
            opacity: loading ? 0.6 : 1,
            whiteSpace: 'nowrap',
            boxShadow: `0 2px 12px ${theme.accent}55`,
          }}
        >
          {loading ? '...' : 'Search'}
        </button>
      </div>
    </div>
  );
}

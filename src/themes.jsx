export const THEMES = {
  sunny: {
    id: 'sunny',
    bg: 'linear-gradient(135deg, #f97316 0%, #fbbf24 40%, #fde68a 100%)',
    cardBg: 'rgba(255, 200, 80, 0.18)',
    cardBorder: 'rgba(255, 220, 100, 0.35)',
    accent: '#f59e0b',
    accentGlow: '#fde047',
    textPrimary: '#1c0a00',
    textSecondary: 'rgba(28, 10, 0, 0.65)',
    iconColor: '#b45309',
    particleColor: '#fde68a',
    shimmer: 'rgba(253,230,138,0.5)',
  },
  rainy: {
    id: 'rainy',
    bg: 'linear-gradient(160deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    cardBg: 'rgba(32, 58, 67, 0.35)',
    cardBorder: 'rgba(100, 200, 255, 0.2)',
    accent: '#38bdf8',
    accentGlow: '#0ea5e9',
    textPrimary: '#e0f2fe',
    textSecondary: 'rgba(224, 242, 254, 0.65)',
    iconColor: '#7dd3fc',
    particleColor: '#93c5fd',
    shimmer: 'rgba(56,189,248,0.15)',
  },
  cloudy: {
    id: 'cloudy',
    bg: 'linear-gradient(160deg, #4b5563 0%, #6b7280 50%, #9ca3af 100%)',
    cardBg: 'rgba(107, 114, 128, 0.25)',
    cardBorder: 'rgba(209, 213, 219, 0.25)',
    accent: '#d1d5db',
    accentGlow: '#9ca3af',
    textPrimary: '#f9fafb',
    textSecondary: 'rgba(249, 250, 251, 0.65)',
    iconColor: '#e5e7eb',
    particleColor: '#e5e7eb',
    shimmer: 'rgba(209,213,219,0.2)',
  },
  night: {
    id: 'night',
    bg: 'linear-gradient(160deg, #0a0015 0%, #1a0533 50%, #2d1b4e 100%)',
    cardBg: 'rgba(45, 27, 78, 0.35)',
    cardBorder: 'rgba(167, 139, 250, 0.2)',
    accent: '#a78bfa',
    accentGlow: '#7c3aed',
    textPrimary: '#ede9fe',
    textSecondary: 'rgba(237, 233, 254, 0.6)',
    iconColor: '#c4b5fd',
    particleColor: '#ddd6fe',
    shimmer: 'rgba(167,139,250,0.15)',
  },
  snow: {
    id: 'snow',
    bg: 'linear-gradient(160deg, #c7d2fe 0%, #e0f2fe 50%, #f0f9ff 100%)',
    cardBg: 'rgba(255, 255, 255, 0.35)',
    cardBorder: 'rgba(186, 230, 253, 0.6)',
    accent: '#60a5fa',
    accentGlow: '#93c5fd',
    textPrimary: '#1e3a5f',
    textSecondary: 'rgba(30, 58, 95, 0.6)',
    iconColor: '#2563eb',
    particleColor: '#ffffff',
    shimmer: 'rgba(255,255,255,0.6)',
  },
  thunderstorm: {
    id: 'thunderstorm',
    bg: 'linear-gradient(160deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
    cardBg: 'rgba(26, 26, 46, 0.4)',
    cardBorder: 'rgba(139, 92, 246, 0.3)',
    accent: '#8b5cf6',
    accentGlow: '#6d28d9',
    textPrimary: '#f5f3ff',
    textSecondary: 'rgba(245, 243, 255, 0.6)',
    iconColor: '#a78bfa',
    particleColor: '#c4b5fd',
    shimmer: 'rgba(139,92,246,0.2)',
  },
};

export const getThemeByCondition = (conditionCode, isNight = false) => {
  if (isNight) return THEMES.night;
  if (conditionCode >= 200 && conditionCode < 300) return THEMES.thunderstorm;
  if (conditionCode >= 300 && conditionCode < 600) return THEMES.rainy;
  if (conditionCode >= 600 && conditionCode < 700) return THEMES.snow;
  if (conditionCode >= 700 && conditionCode < 800) return THEMES.cloudy;
  if (conditionCode === 800) return THEMES.sunny;
  if (conditionCode > 800) return THEMES.cloudy;
  return THEMES.sunny;
};

export const getWeatherEmoji = (conditionCode, isNight = false) => {
  if (isNight && conditionCode === 800) return '🌙';
  if (conditionCode >= 200 && conditionCode < 300) return '⛈️';
  if (conditionCode >= 300 && conditionCode < 400) return '🌦️';
  if (conditionCode >= 400 && conditionCode < 600) return '🌧️';
  if (conditionCode >= 600 && conditionCode < 700) return '❄️';
  if (conditionCode >= 700 && conditionCode < 800) return '🌫️';
  if (conditionCode === 800) return '☀️';
  if (conditionCode === 801 || conditionCode === 802) return '⛅';
  return '☁️';
};

import { useState, useEffect, useCallback } from "react";
import "./animations.css";
import { getThemeByCondition, THEMES } from "./themes";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import { getWeather, getForecast } from "./Services/weatherService";

import {
  RainLayer,
  SnowLayer,
  CloudLayer,
  LightningLayer,
  SunLayer,
  NightLayer,
} from "./components/WeatherAnimations";

// ✅ Date Time Hook
function useDateTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return now;
}

// ✅ Background Theme Switcher
function ThemeBackground({ themeId }) {
  switch (themeId) {
    case "sunny":
      return <SunLayer />;
    case "rainy":
      return <RainLayer />;
    case "cloudy":
      return <CloudLayer color="rgba(160,170,180,0.18)" />;
    case "snow":
      return <SnowLayer />;
    case "thunderstorm":
      return (
        <>
          <CloudLayer color="rgba(60,40,80,0.25)" />
          <LightningLayer />
        </>
      );
    case "night":
      return <NightLayer />;
    default:
      return null;
  }
}

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [theme, setTheme] = useState(THEMES.sunny);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isNight, setIsNight] = useState(false);

  const now = useDateTime();

  // ✅ FIXED: fetchWeather (stable dependency)
  const fetchWeather = useCallback(async (city) => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const [wData, fData] = await Promise.all([
        getWeather(city),
        getForecast(city),
      ]);

      if (!wData || wData.cod !== 200) {
        throw new Error(wData?.message || "City not found");
      }

      setWeather(wData);
      setForecast(fData);

      const localTime =
        Date.now() / 1000 + (wData.timezone || 0);

      const night =
        localTime < wData.sys.sunrise ||
        localTime > wData.sys.sunset;

      setIsNight(night);
      setTheme(getThemeByCondition(wData.weather[0].id, night));
    } catch (e) {
      setError(e.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Fixed useEffect (async initialization)
  useEffect(() => {
    const loadInitialWeather = async () => {
      await fetchWeather("London");
    };

    loadInitialWeather();
  }, [fetchWeather]);

  const fmtDate = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const fmtTime = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div
      className="app-bg"
      style={{
        background: theme.bg,
        minHeight: "100vh",
      }}
    >
      <ThemeBackground themeId={theme.id} />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "28px 16px 48px",
          gap: "20px",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center" }}>
          <h1>Weather App</h1>
          <p>
            {fmtDate} | {fmtTime}
          </p>
        </div>

        {/* Search */}
        <SearchBar onSearch={fetchWeather} theme={theme} />

        {/* Loading */}
        {loading && <p>Loading...</p>}

        {/* Error */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Weather Data */}
        {weather && !loading && (
          <>
            <WeatherCard data={weather} isNight={isNight} theme={theme} />
            <ForecastCard forecast={forecast} theme={theme} />
          </>
        )}
      </div>
    </div>
  );
}
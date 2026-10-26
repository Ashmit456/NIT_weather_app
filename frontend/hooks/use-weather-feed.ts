'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import type { WeatherReading } from '@/lib/weather';

const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://nit-weather-app.onrender.com';
const pollIntervalMs = 15_000;

const defaultReading: WeatherReading = {
  temperature: 0,
  humidity: 0,
  wind_speed: 0,
  aqi: 0,
  timestamp: '',
};

function parseBackendTimestamp(timestamp: string) {
  const normalized = timestamp.includes('Z') || /[+-]\d\d:\d\d$/.test(timestamp) ? timestamp : `${timestamp}Z`;
  return new Date(normalized).getTime();
}

export function useWeatherFeed() {
  const [reading, setReading] = useState<WeatherReading>(defaultReading);
  const [history, setHistory] = useState<WeatherReading[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [now, setNow] = useState(() => Date.now());
  const [liveSignalAt, setLiveSignalAt] = useState(0);
  const latestTimestampRef = useRef('');

  function applyLatestRows(rows: WeatherReading[], signalLive: boolean) {
    if (rows.length === 0) return;

    const latest = rows[rows.length - 1];
    setHistory(rows);
    setReading(latest);
    setUpdatedAt(latest.timestamp);
    latestTimestampRef.current = latest.timestamp;

    if (signalLive) {
      setLiveSignalAt(Date.now());
    }
  }

  async function loadHistory() {
    const response = await fetch(`${backendBaseUrl}/api/weather/history?limit=96`, { cache: 'no-store' });
    if (!response.ok) return;

    const rows = (await response.json()) as WeatherReading[];
    if (rows.length === 0) return;

    const latest = rows[rows.length - 1];
    const hasAdvanced = latest.timestamp !== latestTimestampRef.current;
    applyLatestRows(rows, hasAdvanced);
  }

  useEffect(() => {
    let ignore = false;

    async function initialLoad() {
      try {
        const response = await fetch(`${backendBaseUrl}/api/weather/history?limit=96`, { cache: 'no-store' });
        if (!response.ok || ignore) return;

        const rows = (await response.json()) as WeatherReading[];
        if (!ignore && rows.length > 0) {
          applyLatestRows(rows, false);
        }
      } catch {
        return;
      }
    }

    void initialLoad();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    void loadHistory().catch(() => undefined);

    const interval = window.setInterval(() => {
      void loadHistory().catch(() => undefined);
    }, pollIntervalMs);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const wsFromBase = backendBaseUrl.replace(/^http/i, 'ws');
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL ?? `${wsFromBase}/ws/weather`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => undefined;
    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data) as Partial<WeatherReading> & { type?: string };

        const isSnapshot = payload.type === 'snapshot';

        setReading((previous) => {
          const nextReading: WeatherReading = {
            temperature: Number(payload.temperature ?? previous.temperature),
            humidity: Number(payload.humidity ?? previous.humidity),
            wind_speed: Number(payload.wind_speed ?? previous.wind_speed),
            aqi: Number(payload.aqi ?? previous.aqi),
            timestamp: payload.timestamp ?? new Date().toISOString(),
          };

          setHistory((entries) => [...entries.slice(-95), nextReading]);
          setUpdatedAt(nextReading.timestamp);
          latestTimestampRef.current = nextReading.timestamp;

          if (!isSnapshot) {
            setLiveSignalAt(Date.now());
          }

          return nextReading;
        });
      } catch {
        return;
      }
    };

    socket.onclose = () => undefined;
    socket.onerror = () => undefined;

    return () => socket.close();
  }, []);

  const normalizedHistory = useMemo(() => history, [history]);
  const isLive = useMemo(() => {
    if (!updatedAt || liveSignalAt === 0) return false;

    const timestamp = parseBackendTimestamp(updatedAt);
    if (Number.isNaN(timestamp)) return false;

    return now - liveSignalAt <= pollIntervalMs * 2;
  }, [now, updatedAt, liveSignalAt]);

  return {
    reading,
    history: normalizedHistory,
    isLive,
    updatedAt,
    hasData: normalizedHistory.length > 0,
  };
}

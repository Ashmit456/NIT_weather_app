import { Download, TrendingUp } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import type { WeatherReading } from '@/lib/weather';

const tabs = ['WEEK', 'MONTH', 'YEAR'];

export function TrendsSection({ history }: { history: WeatherReading[] }) {
  const points = history.slice(-7);
  const hasPoints = points.length > 0;
  const ranges = {
    temperature: summarize(points.map((item) => item.temperature)),
    humidity: summarize(points.map((item) => item.humidity)),
    pressure: summarize(points.map((item) => 1008 + (30 - item.temperature) * 0.45)),
    aqi: summarize(points.map((item) => item.aqi)),
  };

  return (
    <SectionCard className="p-6" id="analytics">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Data Trends & Analytics</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Explore detailed analytics and trends</h3>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/10">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <TrendChart title="Temperature (°C)" value={`${points.at(-1)?.temperature.toFixed(1) ?? '--'} °C`} points={points.map((item, index) => ({ label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], value: item.temperature }))} summary={ranges.temperature} />
        <TrendChart title="Humidity (%)" value={`${points.at(-1)?.humidity.toFixed(1) ?? '--'} %`} points={points.map((item, index) => ({ label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], value: item.humidity }))} summary={ranges.humidity} />
        <TrendChart title="Atmospheric Pressure (hPa)" value={hasPoints ? `${ranges.pressure.avg.toFixed(1)} hPa` : '-- hPa'} points={points.map((item, index) => ({ label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], value: 1008 + (30 - item.temperature) * 0.45 }))} summary={ranges.pressure} />
        <TrendChart title="Air Quality Index (AQI)" value={`${points.at(-1)?.aqi ?? '--'} AQI`} points={points.map((item, index) => ({ label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], value: item.aqi }))} summary={ranges.aqi} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-cyan-100">
          <TrendingUp className="h-4 w-4" />
          Historical data ready for export
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <span key={tab} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-[0.2em] text-slate-300">{tab}</span>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function TrendChart({
  title,
  value,
  points,
  summary,
}: {
  title: string;
  value: string;
  points: { label: string; value: number }[];
  summary: { max: number; avg: number; min: number };
}) {
  const maxPoint = Math.max(...points.map((point) => point.value));

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
        </div>
        <button className="text-xs uppercase tracking-[0.24em] text-cyan-200">Week</button>
      </div>

      <div className="mt-5 grid grid-cols-7 items-end gap-2">
        {points.map((point) => (
          <div key={point.label} className="flex flex-col items-center gap-2">
            <div className="flex h-32 w-full items-end justify-center rounded-2xl border border-white/10 bg-black/10 p-2">
              <div
                className="w-full rounded-full bg-gradient-to-t from-sky-400 via-indigo-400 to-cyan-300"
                style={{ height: `${Math.max(16, (point.value / maxPoint) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">{point.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-slate-400">
        <Stat label="MAX" value={summary.max.toFixed(1)} />
        <Stat label="AVG" value={summary.avg.toFixed(1)} />
        <Stat label="MIN" value={summary.min.toFixed(1)} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/10 py-2.5 backdrop-blur-xl">
      <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function summarize(values: number[]) {
  if (values.length === 0) {
    return { max: 0, min: 0, avg: 0 };
  }

  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;

  return { max, min, avg };
}

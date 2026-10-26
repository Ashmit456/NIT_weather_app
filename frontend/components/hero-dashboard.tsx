'use client';

import { motion } from 'framer-motion';
import { Activity, CloudSun, Droplets, Gauge, SignalHigh, SunMedium, Wind } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import { weatherMood, weatherTone, type EnvironmentalSnapshot, type WeatherReading } from '@/lib/weather';

function currentIcon(reading: WeatherReading) {
  if (reading.aqi > 120) {
    return <SignalHigh className="h-20 w-20 text-amber-300 drop-shadow-[0_0_40px_rgba(251,191,36,0.35)]" />;
  }

  if (reading.humidity > 70) {
    return <CloudSun className="h-20 w-20 text-sky-200 drop-shadow-[0_0_40px_rgba(56,189,248,0.28)]" />;
  }

  return <SunMedium className="h-20 w-20 text-amber-200 drop-shadow-[0_0_40px_rgba(251,191,36,0.35)]" />;
}

export function HeroDashboard({
  reading,
  snapshot,
  campusZone,
}: {
  reading: WeatherReading;
  snapshot: EnvironmentalSnapshot;
  campusZone: string;
}) {
  return (
    <SectionCard className="relative overflow-hidden p-6 shadow-glass backdrop-blur-2xl sm:p-8" id="dashboard">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-cyan-400/5" />
      <div className="relative grid gap-8 xl:grid-cols-[1.4fr_0.9fr] xl:items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-100">
              AQI telemetry
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              <Wind className="h-3.5 w-3.5 text-sky-300" />
              {campusZone}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Current Campus Air Quality</p>
            <div className="flex flex-wrap items-end gap-4">
              <h2 className="text-7xl font-semibold tracking-tight text-white sm:text-8xl">
                {reading.aqi}
                <span className="align-top text-3xl text-slate-300"> AQI</span>
              </h2>
              <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Air Quality</p>
                <p className="text-lg font-medium text-white">{weatherMood(reading)}</p>
              </div>
            </div>
          </div>

          <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            {weatherTone(reading)} The dashboard is continuously synced from the campus AQI sensor feed and visualized in real time.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricPill icon={<Activity className="h-4 w-4 text-amber-300" />} label="AQI" value={`${reading.aqi}`} />
            <MetricPill icon={<Gauge className="h-4 w-4 text-indigo-300" />} label="Air Quality" value={snapshot.aqi > 100 ? 'Moderate' : 'Good'} />
            <MetricPill icon={<Droplets className="h-4 w-4 text-cyan-300" />} label="Humidity" value={`${reading.humidity.toFixed(0)}%`} />
            <MetricPill icon={<Wind className="h-4 w-4 text-sky-300" />} label="Wind Speed" value={`${reading.wind_speed.toFixed(1)} m/s`} />
          </div>
        </div>

        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} className="relative flex items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="relative flex h-56 w-56 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_18px_100px_rgba(2,6,23,0.45)] backdrop-blur-xl">
            <div className="absolute inset-4 rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-cyan-400/5" />
            <div className="relative flex flex-col items-center gap-2 text-center">
              {currentIcon(reading)}
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">AQI Focus</p>
                <p className="text-sm font-medium text-white">{weatherMood(reading)}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionCard>
  );
}

function MetricPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between text-slate-300">
        <span className="text-sm font-medium">{label}</span>
        {icon}
      </div>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">Real-time readout</p>
    </div>
  );
}

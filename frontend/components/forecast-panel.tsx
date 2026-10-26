import { CalendarDays, CloudSun, Droplets, MoonStar, SunMedium } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import type { ForecastDay } from '@/lib/weather';

function dayIcon(icon: ForecastDay['icon']) {
  switch (icon) {
    case 'cloud':
      return <CloudSun className="h-5 w-5 text-sky-200" />;
    case 'rain':
      return <Droplets className="h-5 w-5 text-cyan-200" />;
    case 'moon':
      return <MoonStar className="h-5 w-5 text-indigo-200" />;
    default:
      return <SunMedium className="h-5 w-5 text-amber-200" />;
  }
}

export function ForecastPanel({ forecast }: { forecast: ForecastDay[] }) {
  if (forecast.length === 0) {
    return (
      <SectionCard className="p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">7-Day Forecast</p>
            <h3 className="mt-1 text-xl font-semibold text-white">Campus outlook</h3>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
            <CalendarDays className="h-5 w-5" />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300 backdrop-blur-xl">
          Not enough historical records yet. Forecast panel will populate after readings are saved to the backend.
        </div>
      </SectionCard>
    );
  }

  const maxSpan = Math.max(...forecast.map((item) => item.high - item.low));

  return (
    <SectionCard className="p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">7-Day Forecast</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Campus outlook</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
          <CalendarDays className="h-5 w-5" />
        </div>
      </div>

      <div className="space-y-3">
        {forecast.map((day, index) => {
          const span = day.high - day.low;
          const width = Math.max(42, Math.round((span / maxSpan) * 100));

          return (
            <div key={day.day} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-2.5">{dayIcon(day.icon)}</div>
                  <div>
                    <p className="font-medium text-white">{day.day}</p>
                    <p className="text-xs text-slate-400">{day.condition}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-white">
                    {day.high}°
                    <span className="text-slate-400"> / {day.low}°</span>
                  </p>
                  <div className="mt-2 h-2 w-28 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300"
                      style={{ width: `${width}%`, transitionDelay: `${index * 80}ms` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Range</span>
                <span>{span}° spread</span>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}

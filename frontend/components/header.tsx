'use client';

import { useEffect, useState } from 'react';
import { MapPin, Search, Sparkles, Wifi, WifiOff } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

import { formatIST } from '@/lib/weather';

export function DashboardHeader({ isLive }: { isLive: boolean }) {
  const [query, setQuery] = useState('');
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-2xl">
      <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="col-span-12 flex items-center gap-3 md:col-span-4 lg:col-span-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_10px_40px_rgba(8,15,40,0.45)] backdrop-blur-xl">
            <Sparkles className="h-6 w-6 text-cyan-300" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-slate-400">NIT Delhi</p>
            <h1 className="text-lg font-semibold tracking-tight text-white">Weather Window</h1>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 lg:col-span-6">
          <label className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-3 shadow-[0_12px_40px_rgba(8,15,40,0.25)] backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
            <Search className="h-4 w-4 text-slate-300" />
            <input
              aria-label="Search campus zone or weather metric"
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              placeholder="Search campus zone, metric, or forecast"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

          <div className="col-span-12 flex items-center justify-between gap-3 md:col-span-3 lg:col-span-3 lg:justify-end">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 backdrop-blur-xl">
            <span className={`h-2.5 w-2.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-rose-400'} shadow-[0_0_18px_currentColor]`} />
            <span className="text-sm font-medium text-white">{isLive ? 'IoT Live' : 'Offline'}</span>
            {isLive ? <Wifi className="h-4 w-4 text-emerald-300" /> : <WifiOff className="h-4 w-4 text-rose-300" />}
          </div>

          <div className="hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 text-right backdrop-blur-xl xl:block">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">NIT Delhi Time</p>
            <p className="text-sm font-medium text-white">{formatIST(now, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}</p>
            <p className="text-[11px] text-slate-400">{formatIST(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

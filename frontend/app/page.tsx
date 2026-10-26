'use client';

import { motion } from 'framer-motion';

import { CampusMapSection } from '@/components/campus-map-section';
import { DashboardFooter } from '@/components/footer';
import { DashboardHeader } from '@/components/header';
import { EnvironmentCard } from '@/components/environment-card';
import { ForecastPanel } from '@/components/forecast-panel';
import { HeroDashboard } from '@/components/hero-dashboard';
import { SensorNetworkSection } from '@/components/sensor-network-section';
import { SpecificationsSection } from '@/components/specifications-section';
import { TrendsSection } from '@/components/trends-section';
import { SectionCard } from '@/components/ui/section-card';
import { sensorNodes } from '@/lib/site-data';
import { createForecastFromHistory, deriveEnvironmentalSnapshot, getLiveLabelFromTime } from '@/lib/weather';
import { useWeatherFeed } from '@/hooks/use-weather-feed';

const campusZone = 'Main Academic Block';

export default function Page() {
  const { reading, history, isLive, updatedAt, hasData } = useWeatherFeed();
  const snapshot = deriveEnvironmentalSnapshot(reading);
  const forecast = createForecastFromHistory(history);
  const nodes = sensorNodes.map((node) => ({
    ...node,
    status: 'ACTIVE' as const,
    temperature: reading.temperature,
    humidity: reading.humidity,
    aqi: reading.aqi,
  }));
  const activeNodes = nodes.filter((node) => node.status === 'ACTIVE').length;
  const offlineNodes = nodes.length - activeNodes;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div aria-hidden="true" className="animate-drift-slow absolute -left-24 top-20 h-96 w-96 rounded-full bg-blue-500/25 blur-3xl" />
        <motion.div aria-hidden="true" className="animate-drift-slow absolute right-[-5rem] top-10 h-[28rem] w-[28rem] rounded-full bg-indigo-500/25 blur-3xl" style={{ animationDelay: '-7s' }} />
        <motion.div aria-hidden="true" className="animate-glow-pulse absolute bottom-0 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <DashboardHeader isLive={isLive} />

      <section className="relative mx-auto grid max-w-7xl grid-cols-12 gap-6 px-4 pb-10 pt-32 sm:px-6 lg:px-8 lg:pt-36">
        <div className="col-span-12 space-y-6 xl:col-span-8">
          {hasData ? (
            <HeroDashboard reading={reading} snapshot={snapshot} campusZone={campusZone} />
          ) : (
            <SectionCard className="p-6" id="dashboard">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Current Campus Weather</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Waiting for backend data...</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                No records found yet on /api/weather/history. As soon as a reading is ingested, the live dashboard cards will populate automatically.
              </p>
            </SectionCard>
          )}
          {hasData && <EnvironmentCard reading={reading} snapshot={snapshot} />}
          <SensorNetworkSection nodes={nodes} />
          <SpecificationsSection />
        </div>

        <aside className="col-span-12 space-y-6 xl:col-span-4">
          {hasData ? <ForecastPanel forecast={forecast} /> : null}

          <SectionCard className="p-5" id="live-status">
            <div className="text-xs uppercase tracking-[0.28em] text-slate-400">Live Status</div>
            <p className="mt-2 text-2xl font-semibold text-white">{isLive ? 'IoT Live' : 'Offline'}</p>
            <p className="mt-2 text-sm text-slate-300">{hasData && updatedAt ? `Last updated ${getLiveLabelFromTime(updatedAt)}` : 'No reading received yet'}</p>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              The websocket stream keeps this dashboard synchronized with your backend, and all trend panels now use recorded history from the API.
            </p>
          </SectionCard>

          <SectionCard className="p-5" id="network-summary">
            <div className="text-xs uppercase tracking-[0.28em] text-slate-400">Network Summary</div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniStat label="Active" value={`${activeNodes}`} />
              <MiniStat label="Offline" value={`${offlineNodes}`} />
              <MiniStat label="Sensors" value={`${nodes.length}`} />
              <MiniStat label="Uptime" value="99.8%" />
            </div>
          </SectionCard>
        </aside>

        <div className="col-span-12 grid gap-6 xl:grid-cols-2">
          <CampusMapSection nodes={nodes} />
          {hasData ? <TrendsSection history={history} /> : null}
        </div>

        {/* Gallery removed per user request */}

        <div className="col-span-12">
          <DashboardFooter />
        </div>
      </section>
    </main>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
    </div>
  );
}
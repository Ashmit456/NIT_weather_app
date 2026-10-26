import { CircleDot, Radar } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import type { SensorNode } from '@/lib/weather';

export function SensorNetworkSection({ nodes }: { nodes: SensorNode[] }) {
  return (
    <SectionCard className="p-6" id="network">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Campus Sensor Network</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Interactive overview of all sensor nodes</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
          <Radar className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {nodes.map((node) => (
          <div key={node.id} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Node {node.id}</p>
                <h4 className="mt-1 text-lg font-semibold text-white">{node.area}</h4>
              </div>
              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${node.status === 'ACTIVE' ? 'bg-emerald-400/20 text-emerald-200' : 'bg-rose-400/20 text-rose-200'}`}>
                <CircleDot className="h-3.5 w-3.5" />
                {node.status}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-sm text-slate-300">
              <Stat label="Temp" value={Number.isFinite(node.temperature) ? `${node.temperature.toFixed(1)}°C` : '--'} />
              <Stat label="Humidity" value={Number.isFinite(node.humidity) ? `${node.humidity.toFixed(0)}%` : '--'} />
              <Stat label="AQI" value={Number.isFinite(node.aqi) ? `${node.aqi}` : '--'} />
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/10 p-3 text-center backdrop-blur-xl">
      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-1 font-semibold text-white">{value}</p>
    </div>
  );
}

import { Cpu, HardDrive, Satellite, Waves } from 'lucide-react';

import { SectionCard } from './ui/section-card';

export function SpecificationsSection() {
  return (
    <SectionCard className="p-6" id="specifications">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Smart Environmental Monitoring System</p>
          <h3 className="mt-1 text-xl font-semibold text-white">ESP32-based hardware + cloud pipeline</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
          <Satellite className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Spec icon={<Cpu className="h-5 w-5 text-cyan-300" />} title="ESP32 Based Hardware" detail="Wireless microcontroller with built-in WiFi" />
        <Spec icon={<Waves className="h-5 w-5 text-sky-300" />} title="Wireless Connectivity" detail="Remote telemetry from campus nodes" />
        <Spec icon={<HardDrive className="h-5 w-5 text-indigo-300" />} title="Local Storage" detail="On-board data logging and failover" />
        <Spec icon={<Satellite className="h-5 w-5 text-amber-300" />} title="Cloud Integration" detail="Real-time broadcasting to the dashboard" />
      </div>
    </SectionCard>
  );
}

function Spec({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-2 text-white">
        {icon}
        <p className="font-medium">{title}</p>
      </div>
      <p className="text-sm leading-6 text-slate-400">{detail}</p>
    </div>
  );
}

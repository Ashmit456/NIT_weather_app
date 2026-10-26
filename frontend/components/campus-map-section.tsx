import dynamic from 'next/dynamic';
import { MapPinned } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import type { SensorNode } from '@/lib/weather';

const InteractiveMap = dynamic(() => import('./interactive-map'), { ssr: false });

export function CampusMapSection({ nodes }: { nodes: SensorNode[] }) {
  return (
    <SectionCard className="p-6" id="campus-map">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Campus Map</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Interactive site perspective</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
          <MapPinned className="h-5 w-5" />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70">
        <InteractiveMap nodes={nodes} />
      </div>
    </SectionCard>
  );
}

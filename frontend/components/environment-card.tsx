import { Droplets, Gauge, Repeat2, SunMedium, Thermometer, Wind } from 'lucide-react';

import { SectionCard } from './ui/section-card';
import { temperatureLabel, type EnvironmentalSnapshot, type WeatherReading } from '@/lib/weather';

export function EnvironmentCard({ reading, snapshot }: { reading: WeatherReading; snapshot: EnvironmentalSnapshot }) {
  return (
    <SectionCard className="p-6" id="live-data">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Air Quality & Environmental Status</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Real-time environmental monitoring</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-200">
          <Repeat2 className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricBlock title="AQI" value={`${snapshot.aqi}`} detail="Moderate" icon={<Gauge className="h-5 w-5 text-amber-300" />} />
        <MetricBlock title="PM2.5" value={`${snapshot.pm25} μg/m³`} detail="Fine particles" icon={<Wind className="h-5 w-5 text-sky-300" />} />
        <MetricBlock title="PM10" value={`${snapshot.pm10} μg/m³`} detail="Coarse particles" icon={<Wind className="h-5 w-5 text-sky-300" />} />
        <MetricBlock title="Temperature Impact" value={`${reading.temperature.toFixed(2)}°C`} detail={`${temperatureLabel(reading)} conditions - normal operation`} icon={<Thermometer className="h-5 w-5 text-orange-300" />} />
        <MetricBlock title="Humidity" value={`${snapshot.humidity.toFixed(0)}%`} detail="Relative humidity level" icon={<Droplets className="h-5 w-5 text-cyan-300" />} />
        <MetricBlock title="Precipitation" value={snapshot.rainfall} detail="No precipitation detected" icon={<SunMedium className="h-5 w-5 text-amber-300" />} />
        <MetricBlock title="UV Index" value={`${snapshot.uvIndex.toFixed(1)}`} detail="Low UV risk" icon={<SunMedium className="h-5 w-5 text-indigo-300" />} />
        <MetricBlock title="Atmospheric Pressure" value={`${snapshot.pressure.toFixed(1)} hPa`} detail="Stable pressure band" icon={<Gauge className="h-5 w-5 text-indigo-300" />} />
        <MetricBlock title="CO Pollution" value={`${snapshot.coPollution.toFixed(2)} RPI`} detail="Normal air quality" icon={<Wind className="h-5 w-5 text-cyan-300" />} />
      </div>
    </SectionCard>
  );
}

function MetricBlock({ title, value, detail, icon }: { title: string; value: string; detail: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between text-slate-300">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-400">{title}</p>
        {icon}
      </div>
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-400">{detail}</p>
    </div>
  );
}

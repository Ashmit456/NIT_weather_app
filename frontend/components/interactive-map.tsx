"use client";

import { useEffect, useRef } from 'react';
import type { SensorNode } from '@/lib/weather';

type Props = { nodes: SensorNode[] };

export default function InteractiveMap({ nodes }: Props) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    async function setup() {
      if (!mounted || !mapRef.current) return;

      // Inject Leaflet CSS if not present
      if (!document.querySelector('link[data-leaflet]')) {
        const lcss = document.createElement('link');
        lcss.setAttribute('rel', 'stylesheet');
        lcss.setAttribute('href', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
        lcss.setAttribute('data-leaflet', 'true');
        document.head.appendChild(lcss);
      }

      // Load Leaflet script from CDN
      if (!(window as any).L) {
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          s.async = true;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('Failed to load leaflet'));
          document.body.appendChild(s);
        });
      }

      const L = (window as any).L;
      leafletRef.current = L;

      // create map centered on first available node
      const initial = nodes.find((node) => typeof node.lat === 'number' && typeof node.lon === 'number');
      const center: [number, number] = initial ? [initial.lat as number, initial.lon as number] : [28.816236, 77.132861];
      const map = L.map(mapRef.current, { zoomControl: true }).setView(center, 17);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      // Add markers
      nodes.forEach((n) => {
        if (n.lat && n.lon) {
          const m = L.marker([n.lat, n.lon]).addTo(map);
          const aqi = Number.isFinite(n.aqi) ? `${n.aqi}` : 'N/A';
          const temp = Number.isFinite(n.temperature) ? `${n.temperature.toFixed(1)}°C` : 'N/A';
          m.bindPopup(`<strong>${n.name}</strong><br/>${n.area}<br/>AQI: ${aqi}<br/>Temp: ${temp}`);
        }
      });
    }

    setup().catch(() => {});

    return () => {
      mounted = false;
      if ((window as any).L && mapRef.current) {
        try {
          const L = (window as any).L;
          const mapEl = L.DomUtil.get(mapRef.current);
          // remove map instance if present by clearing innerHTML
          if (mapRef.current) mapRef.current.innerHTML = '';
        } catch {}
      }
    };
  }, [nodes]);

  return <div ref={mapRef} className="relative z-0 h-96 w-full rounded-[1.75rem] border border-white/10 bg-white/5" />;
}

export type WeatherReading = {
  temperature: number;
  humidity: number;
  wind_speed: number;
  aqi: number;
  timestamp: string;
};

export type ForecastDay = {
  day: string;
  condition: string;
  low: number;
  high: number;
  icon: 'sun' | 'cloud' | 'rain' | 'moon';
};

export type SensorNode = {
  id: string;
  name: string;
  area: string;
  status: 'ACTIVE' | 'OFFLINE';
  temperature: number;
  humidity: number;
  aqi: number;
  lat?: number;
  lon?: number;
};

export type EnvironmentalSnapshot = {
  aqi: number;
  pm25: number;
  pm10: number;
  temperature: number;
  humidity: number;
  uvIndex: number;
  rainfall: 'Clear' | 'Yes';
  coPollution: number;
  pressure: number;
};

export function formatIST(date: Date | string | null, options?: Intl.DateTimeFormatOptions) {
  if (!date) return '';

  const value = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    ...options,
  }).format(value);
}

export function formatReadingTime(timestamp: string) {
  return formatIST(timestamp, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function deriveEnvironmentalSnapshot(reading: WeatherReading): EnvironmentalSnapshot {
  const temp = reading.temperature;
  const humidity = reading.humidity;
  const wind = reading.wind_speed;
  const aqi = reading.aqi;

  const pm25 = Math.max(7, Math.round(aqi * 0.78 + humidity * 0.12));
  const pm10 = Math.max(16, Math.round(pm25 * 0.34 + 14));
  const uvIndex = Number(Math.max(0, Math.min(11, (temp - 18) * 0.35 + (100 - humidity) * 0.03)).toFixed(1));
  const rainfall = humidity > 74 ? 'Yes' : 'Clear';
  const coPollution = Number((0.55 + aqi / 160 + wind / 20).toFixed(2));
  const pressure = Number((1008 + (30 - temp) * 0.45 - wind * 0.6 + humidity * 0.05).toFixed(1));

  return {
    aqi,
    pm25,
    pm10,
    temperature: temp,
    humidity,
    uvIndex,
    rainfall,
    coPollution,
    pressure,
  };
}

export function weatherMood(reading: WeatherReading) {
  if (reading.aqi > 120) return 'Hazy Air';
  if (reading.humidity > 72) return 'Humid Layer';
  if (reading.wind_speed > 6.5) return 'Windy Breeze';
  if (reading.temperature >= 31) return 'Bright Heat';
  return 'Mostly Sunny';
}

export function weatherTone(reading: WeatherReading) {
  if (reading.aqi > 120) return 'Air quality is drifting into a caution band.';
  if (reading.humidity > 72) return 'Moist air and soft visibility across the campus.';
  if (reading.wind_speed > 6.5) return 'Open courtyards are catching a stronger cross-breeze.';
  return 'Stable conditions over the academic block right now.';
}

export function temperatureLabel(reading: WeatherReading) {
  if (reading.temperature < 24) return 'Cool';
  if (reading.temperature < 31) return 'Warm';
  return 'Hot';
}

export function createMockForecast(reading: WeatherReading): ForecastDay[] {
  const base = Math.round(reading.temperature);

  return [
    { day: 'Today', condition: 'Mostly Sunny', low: base - 4, high: base + 4, icon: 'sun' },
    { day: 'Tue', condition: 'Hazy Warmth', low: base - 3, high: base + 5, icon: 'cloud' },
    { day: 'Wed', condition: 'Passing Clouds', low: base - 4, high: base + 3, icon: 'cloud' },
    { day: 'Thu', condition: 'Light Rain', low: base - 5, high: base + 1, icon: 'rain' },
    { day: 'Fri', condition: 'Clear Evening', low: base - 6, high: base + 2, icon: 'moon' },
    { day: 'Sat', condition: 'Breezy', low: base - 4, high: base + 3, icon: 'sun' },
    { day: 'Sun', condition: 'Bright Skies', low: base - 3, high: base + 5, icon: 'sun' },
  ];
}

function deriveForecastCondition(reading: WeatherReading) {
  if (reading.aqi > 120) return { condition: 'Hazy Air', icon: 'cloud' as const };
  if (reading.humidity > 74) return { condition: 'Chance of Rain', icon: 'rain' as const };
  if (reading.wind_speed > 6.5) return { condition: 'Breezy', icon: 'cloud' as const };
  if (reading.temperature >= 31) return { condition: 'Hot & Clear', icon: 'sun' as const };
  return { condition: 'Mostly Sunny', icon: 'sun' as const };
}

export function createForecastFromHistory(history: WeatherReading[]): ForecastDay[] {
  if (history.length === 0) return [];

  const grouped = new Map<string, WeatherReading[]>();
  for (const reading of history) {
    const dayKey = reading.timestamp.slice(0, 10);
    const bucket = grouped.get(dayKey) ?? [];
    bucket.push(reading);
    grouped.set(dayKey, bucket);
  }

  const days = Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-7)
    .map(([dateKey, points], index, array) => {
      const temps = points.map((entry) => entry.temperature);
      const latest = points[points.length - 1];
      const low = Math.round(Math.min(...temps));
      const high = Math.round(Math.max(...temps));
      const date = new Date(`${dateKey}T00:00:00`);
      const { condition, icon } = deriveForecastCondition(latest);

      return {
        day: index === array.length - 1 ? 'Today' : new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(date),
        condition,
        low,
        high,
        icon,
      };
    });

  return days;
}

export function createTrendSeries(points: WeatherReading[]) {
  return {
    temperature: points.map((entry, index) => ({
      label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index % 7],
      value: Number(entry.temperature.toFixed(1)),
    })),
    humidity: points.map((entry, index) => ({
      label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index % 7],
      value: Number(entry.humidity.toFixed(1)),
    })),
    pressure: points.map((entry, index) => ({
      label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index % 7],
      value: Number(deriveEnvironmentalSnapshot(entry).pressure.toFixed(1)),
    })),
    aqi: points.map((entry, index) => ({
      label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index % 7],
      value: entry.aqi,
    })),
  };
}

export function getLiveLabelFromTime(timestamp: string) {
  return formatReadingTime(timestamp);
}

export type DemographicKey = 'population' | 'senior' | 'pwd' | 'pregnant';

export interface DemographicStat {
  key: DemographicKey;
  label: string;
  value: number;
}

export interface WeatherReading {
  dateLabel: string;
  temperatureC: number;
  temperatureF: number;
  feelsLikeC: number;
  windKph: number;
  humidityPct: number;
  rainChancePct: number;
  uvIndex: number;
}

export interface NewsSlide {
  id: string;
  category: string;
  headline: string;
  url?: string;
  image: string;
}

export type HotlineCategory = 'flood' | 'fire' | 'crime' | 'rescue';

export interface Hotline {
  id: string;
  name: string;
  phone: string;
}

export interface IncidentSummary {
  id: string;
  label: string;
  count: number;
}

export interface EvacuationCenterNearby {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
}

export type MapLayerKey = 'safe' | 'danger' | 'evacuation';

export type LatLng = [number, number];

export interface MapZone {
  id: string;
  name: string;
  polygon: LatLng[];
}

export interface MapMarker {
  id: string;
  name: string;
  position: LatLng;
}

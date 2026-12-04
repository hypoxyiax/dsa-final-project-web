import { useState } from 'react';
import { Link } from 'react-router';
import { MapContainer, TileLayer } from 'react-leaflet';
import externalIcon from '../../../assets/dashboard/external-page.svg';
import { Card } from '../../../components/Card';
import { MAP_CENTER, MAP_ZOOM } from '../../../data/barangayMap';
import { ROUTES } from '../../../routes';
import type { MapLayerKey } from '../../../types/dashboard';
import { DownloadMapButton } from '../map/DownloadMapButton';
import { MAP_ATTRIBUTION, MAP_TILE_URL } from '../map/mapConfig';
import { MapLayersControl } from '../map/MapLayersControl';
import { MapZoomControls } from '../map/MapZoomControls';
import { ZoneLayers } from '../map/ZoneLayers';

interface BarangayMapProps {
  className?: string;
}

/** Barangay map card with layer selector, zoom controls and an expand link. */
export function BarangayMap({ className = '' }: BarangayMapProps) {
  const [layersOpen, setLayersOpen] = useState(false);
  const [visible, setVisible] = useState<Record<MapLayerKey, boolean>>({
    safe: false,
    danger: false,
    evacuation: false,
  });

  const toggleLayer = (key: MapLayerKey) => setVisible((current) => ({ ...current, [key]: !current[key] }));

  return (
    <Card
      title="Barangay map"
      className={className}
      bodyClassName="relative"
      action={
        <Link to={ROUTES.dashboardBarangayMap} aria-label="Open barangay map" className="rounded-control hover:bg-surface">
          <img src={externalIcon} alt="" className="size-5" />
        </Link>
      }
    >
      <MapContainer center={MAP_CENTER} zoom={MAP_ZOOM} zoomControl={false} className="size-full">
        <TileLayer attribution={MAP_ATTRIBUTION} url={MAP_TILE_URL} />
        <ZoneLayers visible={visible} />
        <MapZoomControls />
      </MapContainer>
      <MapLayersControl
        open={layersOpen}
        onToggleOpen={() => setLayersOpen((open) => !open)}
        visible={visible}
        onToggleLayer={toggleLayer}
      />
      <DownloadMapButton />
    </Card>
  );
}

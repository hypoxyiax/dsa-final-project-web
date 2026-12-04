import type { MapSize } from '../../../types/dashboard';

interface MapSizeClasses {
  zoomGroup: string;
  gap: string;
  zoomIn: string;
  zoomOut: string;
  locate: string;
  zoomInIcon: string;
  zoomOutIcon: string;
  locateIcon: string;
  layers: string;
  download: string;
  downloadIcon: string;
}

/** Control sizes and positions for the dashboard card (Figma 413:354) and the expanded map (729:3662). */
export const MAP_SIZES: Record<MapSize, MapSizeClasses> = {
  compact: {
    zoomGroup: 'top-4.5 left-4',
    gap: 'gap-2',
    zoomIn: 'size-map-control',
    zoomOut: 'size-map-control',
    locate: 'size-map-control',
    zoomInIcon: 'size-6.25',
    zoomOutIcon: 'size-5',
    locateIcon: 'size-5.75',
    layers: 'top-4.5 right-4',
    download: 'right-4 bottom-4 h-9 w-38.5 gap-2.5 pl-3.75 text-caption',
    downloadIcon: 'size-4.25',
  },
  expanded: {
    zoomGroup: 'top-17.5 left-8.75',
    gap: 'gap-5',
    zoomIn: 'h-14.5 w-12.25',
    zoomOut: 'h-14 w-12.25',
    locate: 'h-12.5 w-11.25 ml-0.5',
    zoomInIcon: 'size-10.75',
    zoomOutIcon: 'size-8.5',
    locateIcon: 'size-8.75',
    layers: 'top-12.5 right-15',
    download: 'right-4.5 bottom-11 h-11 w-47 gap-3.5 pl-5.5 text-sm',
    downloadIcon: 'size-4.5',
  },
};

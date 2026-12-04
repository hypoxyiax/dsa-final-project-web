import { useMap } from 'react-leaflet';
import zoomInIcon from '../../../assets/dashboard/zoom-in.png';
import zoomOutIcon from '../../../assets/dashboard/zoom-out.png';
import locateIcon from '../../../assets/dashboard/locate.png';
import { MAP_CENTER, MAP_ZOOM } from '../../../data/barangayMap';

const CONTROL =
  'flex size-map-control cursor-pointer items-center justify-center border border-navy/7 bg-white shadow-control hover:bg-surface';

/** Zoom in/out and recenter buttons (Figma: Group 80 and Group 81). */
export function MapZoomControls() {
  const map = useMap();

  return (
    <div className="absolute top-4.5 left-4 z-500 flex flex-col gap-2">
      <div className="flex flex-col">
        <button type="button" aria-label="Zoom in" onClick={() => map.zoomIn()} className={`${CONTROL} rounded-t-control`}>
          <img src={zoomInIcon} alt="" className="size-6.25" />
        </button>
        <span aria-hidden className="h-px bg-black" />
        <button type="button" aria-label="Zoom out" onClick={() => map.zoomOut()} className={`${CONTROL} rounded-b-control`}>
          <img src={zoomOutIcon} alt="" className="size-5" />
        </button>
      </div>
      <button
        type="button"
        aria-label="Recenter map"
        onClick={() => map.flyTo(MAP_CENTER, MAP_ZOOM)}
        className={`${CONTROL} rounded-control`}
      >
        <img src={locateIcon} alt="" className="size-5.75" />
      </button>
    </div>
  );
}

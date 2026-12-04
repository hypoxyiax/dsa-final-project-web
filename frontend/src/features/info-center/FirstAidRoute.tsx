import { Navigate, useParams } from 'react-router';
import { PagePlaceholder } from '../../components/PagePlaceholder';
import { FIRST_AID_PROCEDURES } from '../../data/informationCenter';
import { ROUTES } from '../../routes';

/** First-aid detail pages. Placeholder for now; they become overlays on the dashboard later. */
export function FirstAidRoute() {
  const { aid } = useParams();
  const procedure = FIRST_AID_PROCEDURES.find((item) => item.id === aid);
  if (!procedure) return <Navigate to={ROUTES.infoCenter} replace />;

  return <PagePlaceholder title={procedure.label} figmaFrame={`Information Center - ${procedure.label}`} />;
}

import { Navigate, useParams } from 'react-router';
import { PagePlaceholder } from '../../components/PagePlaceholder';
import { INFO_TABS } from '../../data/informationCenter';
import { ROUTES } from '../../routes';

/** Disaster guide pages (Typhoon ... Fire). Placeholder until their frames are built. */
export function InfoGuideRoute() {
  const { topic } = useParams();
  const tab = INFO_TABS.find((item) => item.key === topic && item.key !== 'home');
  if (!tab) return <Navigate to={ROUTES.infoCenter} replace />;

  return <PagePlaceholder title={`${tab.label} Guide`} figmaFrame={`Information Center - ${tab.label}`} />;
}

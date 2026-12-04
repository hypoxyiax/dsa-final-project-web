import { Card } from '../../../components/Card';
import { HotlineCard } from '../../../components/HotlineCard';
import { BARANGAY_HOTLINES } from '../../../data/dashboard';
import { HotlineTabs } from './HotlineTabs';

export function HotlinesPanel() {
  return (
    <Card title="Emergency Hotlines" className="h-panel" bodyClassName="flex flex-col px-5 pt-4">
      <h3 className="text-sm leading-4.5 font-semibold text-ink">Barangay Hotlines</h3>
      <ul className="mt-1 flex flex-col gap-1.25">
        {BARANGAY_HOTLINES.map((hotline) => (
          <li key={hotline.id}>
            <HotlineCard hotline={hotline} tone="navy" />
          </li>
        ))}
      </ul>
      <h3 className="mt-2.5 text-sm leading-4.5 font-semibold text-ink">Disaster Hotlines</h3>
      <div className="mt-1">
        <HotlineTabs />
      </div>
    </Card>
  );
}

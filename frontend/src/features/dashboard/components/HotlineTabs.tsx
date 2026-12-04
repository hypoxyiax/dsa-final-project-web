import { useState } from 'react';
import { Link } from 'react-router';
import { HotlineCard } from '../../../components/HotlineCard';
import { TAB_LINK_CLASS, Tabs } from '../../../components/Tabs';
import { DISASTER_HOTLINES, HOTLINE_TABS } from '../../../data/dashboard';
import { ROUTES } from '../../../routes';
import type { HotlineCategory } from '../../../types/dashboard';

/** Disaster hotline tabs. Flood/Fire/Crime/Rescue are local state; More opens Hotlines - POLICE. */
export function HotlineTabs() {
  const [category, setCategory] = useState<HotlineCategory>('flood');

  return (
    <div className="flex flex-col gap-1.25">
      <Tabs
        label="Disaster hotlines"
        items={HOTLINE_TABS}
        active={category}
        onChange={setCategory}
        trailing={
          <Link to={ROUTES.hotlines} className={TAB_LINK_CLASS}>
            More
          </Link>
        }
      />
      <HotlineCard hotline={DISASTER_HOTLINES[category]} tone="inset" />
    </div>
  );
}

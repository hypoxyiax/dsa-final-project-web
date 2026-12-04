import { BUNDLES, READY_BUNDLES_TOTAL } from '../../../data/admin/inventory';
import { BundleCard } from './components/BundleCard';
import { ReadyBundlesHero } from './components/ReadyBundlesHero';

/** Inventory - Bundles tab (Figma Desktop - Admin, 895:18429): pre-packed response kits. */
export function InventoryBundlesPage() {
  return (
    <div className="flex flex-col px-19.5 pt-12.5">
      <ReadyBundlesHero total={READY_BUNDLES_TOTAL} />
      <ul className="mt-6 flex flex-col gap-6 px-1">
        {BUNDLES.map((bundle) => (
          <li key={bundle.id}>
            <BundleCard bundle={bundle} />
          </li>
        ))}
      </ul>
    </div>
  );
}

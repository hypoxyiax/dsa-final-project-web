import addIcon from '../../../../assets/admin/inventory/add.svg';
import exportIcon from '../../../../assets/admin/inventory/export.svg';
import filterIcon from '../../../../assets/admin/inventory/filter.svg';
import { SearchInput } from '../../../../components/SearchInput';
import { ToolbarButton } from './ToolbarButton';

/** Search bar plus Filter & Sort, Export CSV and Add. All UI only for now. */
export function ItemsToolbar() {
  const handleFilter = () => {
    // TODO(unconnected): Filter & Sort frame not built yet.
  };
  const handleExport = () => {
    // TODO(unconnected): no export without a backend.
  };
  const handleAdd = () => {
    // TODO(unconnected): Add item frame not built yet.
  };

  return (
    <div className="flex items-center justify-between">
      {/* TODO(unconnected): search is a static box until search is wired. */}
      <SearchInput variant="pill" label="Search items" placeholder="Search items (e.g., Family Food Pack, Trauma Kit, SKU-104)..." />
      <div className="flex items-center gap-1.5">
        <ToolbarButton label="Filter & Sort" icon={filterIcon} iconClass="h-5 w-6.25" onClick={handleFilter} />
        <ToolbarButton label="Export CSV" icon={exportIcon} iconClass="h-6.25 w-7.25" onClick={handleExport} className="pl-3" />
        <ToolbarButton label="Add" icon={addIcon} iconClass="h-5.5 w-4.75" onClick={handleAdd} className="text-lg" />
      </div>
    </div>
  );
}

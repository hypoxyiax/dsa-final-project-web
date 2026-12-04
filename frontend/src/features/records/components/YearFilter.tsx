import arrowDownIcon from '../../../assets/records/arrow-down.svg';

/** "All years" dropdown trigger. */
export function YearFilter() {
  const handleOpen = () => {
    // TODO(unconnected): All years has no prototype action (flow doc, screen 6).
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      aria-haspopup="listbox"
      className="flex h-13 w-records-filter shrink-0 cursor-pointer items-center justify-between rounded-pill border border-outline bg-card pr-2.75 pl-4.75 text-xl font-semibold text-filter-ink shadow-chip hover:bg-white"
    >
      All years
      <img src={arrowDownIcon} alt="" className="size-4.75" />
    </button>
  );
}

import raisedSearchIcon from '../assets/hotlines/search.png';
import insetSearchIcon from '../assets/records/search.svg';

type SearchInputVariant = 'raised' | 'compact' | 'inset' | 'wide';

interface SearchInputProps {
  placeholder: string;
  /** Accessible name for the field. */
  label: string;
  /** Leave out for a static box that only shows the placeholder (not clickable yet). */
  onSearch?: (query: string) => void;
  /** raised: Hotlines search box. compact: Track Status search. inset: Historical Records search well. wide: Queue search. */
  variant?: SearchInputVariant;
}

const VARIANTS: Record<SearchInputVariant, { box: string; icon: string; iconSrc: string; input: string }> = {
  raised: {
    box: 'h-12.5 w-search gap-4 rounded-search bg-card px-4.75 shadow-raised',
    icon: 'size-6.75',
    iconSrc: raisedSearchIcon,
    input: 'text-search placeholder:text-placeholder',
  },
  compact: {
    box: 'h-11.75 w-72 gap-3 rounded-search bg-card px-4.25 shadow-raised',
    icon: 'size-5.25',
    iconSrc: raisedSearchIcon,
    input: 'text-search placeholder:text-placeholder',
  },
  wide: {
    box: 'h-12.5 w-queue-search gap-4.75 rounded-search bg-card px-6.5 shadow-raised',
    icon: 'size-6.75',
    iconSrc: raisedSearchIcon,
    input: 'text-search placeholder:text-placeholder',
  },
  inset: {
    box: 'h-13 w-records-search grow gap-2.75 rounded-pill bg-surface px-4.25 shadow-inset-field',
    icon: 'h-6.25 w-6',
    iconSrc: insetSearchIcon,
    input: 'text-xl placeholder:text-black/45',
  },
};

/** Rounded search field with a magnifier. */
export function SearchInput({ placeholder, label, onSearch, variant = 'raised' }: SearchInputProps) {
  const styles = VARIANTS[variant];

  if (!onSearch) {
    return (
      <div className={`flex shrink-0 items-center ${styles.box}`}>
        <img src={styles.iconSrc} alt="" className={`shrink-0 ${styles.icon}`} />
        <span className={`truncate text-placeholder ${styles.input}`}>{placeholder}</span>
      </div>
    );
  }

  return (
    <label className={`flex shrink-0 items-center ${styles.box}`}>
      <img src={styles.iconSrc} alt="" className={`shrink-0 ${styles.icon}`} />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        onChange={(event) => onSearch(event.target.value)}
        className={`min-w-0 flex-1 bg-transparent text-ink outline-none ${styles.input}`}
      />
    </label>
  );
}

import searchIcon from '../assets/hotlines/search.png';

interface SearchInputProps {
  placeholder: string;
  /** Accessible name for the field. */
  label: string;
  onSearch: (query: string) => void;
}

/** Rounded search field with a magnifier (Figma: Hotlines search box). */
export function SearchInput({ placeholder, label, onSearch }: SearchInputProps) {
  return (
    <label className="flex h-12.5 w-search shrink-0 items-center gap-4 rounded-search bg-card px-4.75 shadow-raised">
      <img src={searchIcon} alt="" className="size-6.75 shrink-0" />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        onChange={(event) => onSearch(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-search text-ink outline-none placeholder:text-placeholder"
      />
    </label>
  );
}

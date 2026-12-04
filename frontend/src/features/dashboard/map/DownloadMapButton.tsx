import downloadIcon from '../../../assets/dashboard/download.png';

export function DownloadMapButton() {
  const handleClick = () => {
    // TODO(unconnected): Download Map has no prototype action yet.
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="absolute right-4 bottom-4 z-500 flex h-9 w-38.5 cursor-pointer items-center gap-2.5 rounded-card bg-primary pl-3.75 text-caption font-extrabold text-white shadow-raised hover:brightness-110"
    >
      <img src={downloadIcon} alt="" className="size-4.25" />
      Download Map
    </button>
  );
}

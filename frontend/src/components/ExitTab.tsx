import closeIcon from '../assets/weather/close.svg';

interface ExitTabProps {
  onExit: () => void;
  className?: string;
}

/** Red "Exit" tab that sticks out of a panel's right edge (Figma: btn/exit-tab). */
export function ExitTab({ onExit, className = '' }: ExitTabProps) {
  return (
    <button
      type="button"
      onClick={onExit}
      className={`flex h-exit-tab-h w-exit-tab cursor-pointer flex-col items-center gap-2 rounded-r-tab bg-exit pt-4 pb-4.5 text-sm font-semibold text-white hover:brightness-110 ${className}`}
    >
      <img src={closeIcon} alt="" className="size-3" />
      <span className="vertical-text">Exit</span>
    </button>
  );
}

import copyOnDark from '../assets/dashboard/copy-light.png';
import copyOnLight from '../assets/dashboard/copy-dark.png';
import solidOnDark from '../assets/incident-report/copy-light.svg';
import solidOnLight from '../assets/incident-report/copy-dark.svg';

interface CopyButtonProps {
  label: string;
  /** "dark" for navy backgrounds (white icon), "light" for light backgrounds (navy icon). */
  tone: 'dark' | 'light';
  /** The filled 21px icon used on the incident report hotline cards. */
  solid?: boolean;
}

export function CopyButton({ label, tone, solid = false }: CopyButtonProps) {
  const handleClick = () => {
    // TODO(unconnected): hotline copy icons have no prototype action yet (should copy the number).
  };

  const icon = solid ? (tone === 'dark' ? solidOnDark : solidOnLight) : tone === 'dark' ? copyOnDark : copyOnLight;
  const size = solid ? 'size-5.25' : 'size-4.75';

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Copy ${label}`}
      className={`flex shrink-0 cursor-pointer items-center justify-center ${size}`}
    >
      <img src={icon} alt="" className={size} />
    </button>
  );
}

import type { QueueEntry } from '../../../data/queue';

interface QueueRowProps {
  entry: QueueEntry;
  /** Every other row is tinted blue, as in Figma. */
  tinted: boolean;
}

/** One reference number and its prioritization pill (static for now). */
export function QueueRow({ entry, tinted }: QueueRowProps) {
  return (
    <li
      className={`flex h-14.5 shrink-0 items-center justify-between rounded-panel pr-3.5 pl-7 shadow-row ${
        tinted ? 'bg-status-dispatched/45' : 'bg-white'
      }`}
    >
      <span className="text-reference text-black">{entry.reference}</span>
      <span className="flex h-10.75 w-39.25 items-center justify-center rounded-search bg-primary text-2xl text-white">
        {entry.prioritization}
      </span>
    </li>
  );
}

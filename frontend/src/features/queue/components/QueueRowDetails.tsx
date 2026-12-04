import scheduleIcon from '../../../assets/queue/schedule.svg';
import siteIcon from '../../../assets/queue/site.svg';
import type { QueueEntry } from '../../../data/queue';

interface QueueRowDetailsProps {
  entry: QueueEntry;
  /** White box on a tinted row, tinted box on a white row (Figma 895:4947). */
  tinted: boolean;
}

/** Schedule, site and queue number shown under an expanded queue row. */
export function QueueRowDetails({ entry, tinted }: QueueRowDetailsProps) {
  return (
    <div
      className={`mx-4.75 flex justify-between rounded-tile py-7 pr-6.5 pl-4.5 text-base text-black ${
        tinted ? 'bg-white' : 'bg-status-dispatched/45'
      }`}
    >
      <dl className="grid grid-cols-[auto_auto_auto_1fr] items-start gap-x-2 gap-y-7">
        <img src={scheduleIcon} alt="" className="mt-0.5 h-3.75 w-5.5" />
        <dt className="font-bold">Schedule</dt>
        <span aria-hidden>:</span>
        <dd>
          {entry.scheduleDate}
          <br />
          {entry.scheduleTime}
        </dd>
        <img src={siteIcon} alt="" className="-mt-1 size-6.25" />
        <dt className="font-bold">Site</dt>
        <span aria-hidden>:</span>
        <dd>{entry.site}</dd>
      </dl>
      <div className="flex flex-col items-center gap-4">
        <span className="text-lg font-bold">Queue No.</span>
        <span className="flex h-9.25 w-39.75 items-center justify-center rounded-field border border-black bg-white">
          {entry.queueNumber}
        </span>
      </div>
    </div>
  );
}

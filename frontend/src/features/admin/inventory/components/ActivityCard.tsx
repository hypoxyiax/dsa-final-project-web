import type { StockActivity } from '../../../../data/admin/dashboard';

const TONE = {
  out: { bg: 'bg-outflow-bg', ink: 'text-outflow-ink' },
  in: { bg: 'bg-inflow-bg', ink: 'text-inflow-ink' },
} as const;

interface ActivityCardProps {
  activity: StockActivity;
}

/** Recent stock movement card on the Inventory overview: time, item, detail and the change pill. */
export function ActivityCard({ activity }: ActivityCardProps) {
  const tone = TONE[activity.direction];
  return (
    <article className="relative flex h-27.75 items-center gap-3 rounded-request border-[0.5px] border-black/22 bg-white pl-7.25 shadow-control">
      <span className={`flex size-14.25 shrink-0 items-center justify-center rounded-control ${tone.bg}`}>
        <img src={activity.icon} alt="" className="h-9 w-10" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-2xs leading-tight font-semibold text-legend-ink/56">{activity.time}</p>
        <p className="text-base leading-tight font-semibold text-legend-ink/86">{activity.item}</p>
        <p className="text-2xs leading-tight font-semibold text-legend-ink/56">{activity.detail}</p>
      </div>
      <span
        className={`absolute top-5.5 right-3.5 flex h-7.75 items-center rounded-aid px-3 text-base font-extrabold ${tone.bg} ${tone.ink}`}
      >
        {activity.change}
      </span>
    </article>
  );
}

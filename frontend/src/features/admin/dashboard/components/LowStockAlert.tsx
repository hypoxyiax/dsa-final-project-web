import alertIcon from '../../../../assets/admin/dashboard/alert.svg';

interface LowStockAlertProps {
  title: string;
  detail: string;
}

/** Amber "items are running low" banner at the top of Live Activity. */
export function LowStockAlert({ title, detail }: LowStockAlertProps) {
  return (
    <div className="flex h-15.75 items-center gap-3.5 rounded-card border-[0.5px] border-black/10 bg-alert-bg px-2.75 shadow-chip-sm">
      <span className="flex size-11.75 shrink-0 items-center justify-center rounded-control bg-alert-icon-bg">
        <img src={alertIcon} alt="" className="h-6.5 w-1.25" />
      </span>
      <div className="flex min-w-0 flex-col">
        <p className="text-xl leading-tight font-semibold text-alert-title">{title}</p>
        <p className="text-base leading-tight font-semibold text-alert-body">{detail}</p>
      </div>
    </div>
  );
}

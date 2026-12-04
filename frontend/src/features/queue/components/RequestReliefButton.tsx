import plusIcon from '../../../assets/queue/plus.svg';

/** Green "+ Request Relief Goods" button under the queue list. */
export function RequestReliefButton() {
  const handleClick = () => {
    // TODO(unconnected): should open the Request popup over this page (flow screen 37), not built yet.
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex h-18.5 w-queue-list cursor-pointer items-center justify-center gap-4 rounded-request bg-success text-request text-white hover:brightness-110"
    >
      <img src={plusIcon} alt="" className="size-9.5" />
      Request Relief Goods
    </button>
  );
}

export type Seat = {
  id: string;
  number: number;
};

type SeatButtonProps = {
  seat: Seat;
  vip?: boolean;
  chosen?: boolean;
  sold?: boolean;
  className?: string;
  checkedIn?: boolean;
  onPick: (seatId: string) => void;
};

export const SeatButton = ({ checkedIn = false, seat, vip = false, chosen = false, sold = false, className = "", onPick }: SeatButtonProps) => {
  const baseClass = " h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

  const stateClass = checkedIn
    ? "cursor-not-allowed border-red-600 bg-red-500 text-white"
    : sold
    ? "cursor-not-allowed border-zinc-500/20 bg-zinc-500/10 text-muted-foreground/60"
    : chosen
    ? "border-primary/70 bg-primary text-primary-foreground shadow-md shadow-primary/20"
    : vip
    ? "border-amber-600/70 bg-amber-500/20 text-amber-950 ring-1 ring-inset ring-amber-600/70 hover:bg-amber-500/35 dark:text-amber-200"
    : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40";

  return (
    <button
      type="button"
      disabled={sold || checkedIn}
      aria-pressed={chosen}
      aria-label={checkedIn ? `Seat ${seat.id} (checked in)` : sold ? `Seat ${seat.id} (taken)` : `Seat ${seat.id}`}
      onClick={() => onPick(seat.id)}
      className={`${baseClass} ${stateClass} ${className}`}
    >
      {checkedIn ? "X" : sold ? "×" : seat.number}
    </button>
  );
};

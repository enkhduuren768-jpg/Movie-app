import { SEAT_PRICE } from "@/constants/halls";

const price = (amount: number) => `₮ ${amount.toLocaleString()}`;

type SeatLegendProps = {
  totalSeats: number;
  maxSeats?: number;
};

export function SeatLegend({ totalSeats, maxSeats = 8 }: SeatLegendProps) {
  return (
    <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border border-zinc-500/40 bg-zinc-500/20" />
          Available
        </li>
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border border-primary/70 bg-primary" />
          Selected
        </li>
        <li className="flex items-center gap-2">
          <span className="grid size-4 place-items-center rounded-sm border border-zinc-500/20 bg-zinc-500/10 text-[9px] text-muted-foreground/60">×</span>
          Taken
        </li>
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border border-amber-600/70 bg-amber-500/20" />
          VIP · {price(SEAT_PRICE.vip)}
        </li>
      </ul>

      <p className="mt-4 text-xs">
        {totalSeats} seats · Standard {price(SEAT_PRICE.regular)} · Select up to {maxSeats} · Use arrow keys to move between seats
      </p>
    </div>
  );
}

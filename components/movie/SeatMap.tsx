import { getHall } from "@/constants/halls";
import { SeatButton } from "./SeatButton";
import { SeatLegend } from "./SeatLegend";

type SeatMapProps = {
  hall: string;
  selected: string[];
  onToggle: (seatId: string) => void;
  seed: string;
  soldSeats: string[];
  checkedInSeats: string[];
};

type SeatStatus = "removed" | "selected" | "vip" | "regular" | "sold" | "checkedIn";

function getRowLabel(rowIndex: number) {
  return String.fromCharCode(65 + rowIndex);
}

function getSeatStatus(hall: ReturnType<typeof getHall>, seatId: string, rowLabel: string, selected: string[], soldSeats: string[], checkedInSeats: string[]): SeatStatus {
  if (hall.removed.includes(seatId)) return "removed";

  if (checkedInSeats.includes(seatId)) return "checkedIn";

  if (soldSeats.includes(seatId)) return "sold";

  if (selected.includes(seatId)) return "selected";

  if (hall.vipRows.includes(rowLabel)) return "vip";

  return "regular";
}

export function SeatMap({ hall: hallId, selected, onToggle, soldSeats, checkedInSeats }: SeatMapProps) {
  const hall = getHall(hallId);

  const totalSeats = hall.rows * hall.columns - hall.removed.length;

  return (
    <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10 max-w-3xl w-full">
      <div className="mx-auto h-10 w-2/3 rounded-t-[50%] border-t-4 border-foreground/30 bg-gradient-to-b from-foreground/10 to-transparent" />

      <p className="mb-8 mt-2 text-center text-xs tracking-widest text-muted-foreground">SCREEN THIS WAY</p>

      <div className="space-y-2 overflow-x-auto">
        {Array.from({ length: hall.rows }, (_, index) => {
          const rowLabel = getRowLabel(index);
          const isVip = hall.vipRows.includes(rowLabel);

          return (
            <div key={`row-${index}`} className={`flex items-center justify-center gap-2 rounded-xl py-1 ${isVip ? "bg-amber-500/10" : ""}`}>
              <span className="w-8 text-center text-xs text-muted-foreground">
                {rowLabel}
                {isVip && <span className="block text-[9px] font-bold text-red-800 dark:text-amber-400">VIP</span>}
              </span>

              {Array.from({ length: hall.columns }, (_, columnIndex) => {
                const col = columnIndex + 1;
                const seatId = rowLabel + col;
                const aisle = hall.aislesAfter.includes(col) ? "mr-6" : "";

                const status = getSeatStatus(hall, seatId, rowLabel, selected, soldSeats, checkedInSeats);

                if (status === "removed") {
                  return <span key={`column-${columnIndex}`} className={`size-8 ${aisle}`} />;
                }

                return (
                  <SeatButton
                    key={`column-${columnIndex}`}
                    seat={{ id: seatId, number: col }}
                    vip={status === "vip"}
                    chosen={status === "selected"}
                    sold={status === "sold"}
                    checkedIn={status === "checkedIn"}
                    className={aisle}
                    onPick={onToggle}
                  />
                );
              })}

              <span className="w-8 text-center text-xs text-muted-foreground">{rowLabel}</span>
            </div>
          );
        })}
      </div>

      <SeatLegend totalSeats={totalSeats} />
    </div>
  );
}

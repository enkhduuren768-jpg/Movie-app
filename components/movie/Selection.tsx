"use client";

import { useMemo, useState } from "react";
import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { HallId, HALLS } from "@/constants/halls";
import Checkout from "../Checkout/Checkout";

const VIP_PRICE = 40000;
const STANDARD_PRICE = 20000;

const formatMoney = (value: number) => `₮ ${value.toLocaleString()}`;

type Props = {
  movieTitle: string;
  selectedSeats: string[];
  hall: HallId;
  selectedDate: Date;
  time: string | null;
  posterUrl?: string;
  movieId: number;
};

export const Selection = ({ movieTitle, selectedSeats, hall, selectedDate, time, posterUrl, movieId }: Props) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  const hallInfo = HALLS[hall];

  const seats = useMemo(
    () =>
      selectedSeats.map((id) => ({
        id,
        price: hallInfo.vipRows.includes(id.charAt(0)) ? VIP_PRICE : STANDARD_PRICE,
      })),
    [selectedSeats, hallInfo]
  );

  const total = useMemo(() => seats.reduce((sum, seat) => sum + seat.price, 0), [seats]);

  const date = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(selectedDate),
    [selectedDate]
  );

  const count = seats.length;
  const seatLabel = count === 1 ? "seat" : "seats";

  const summary = (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Armchair size={18} className="text-primary dark:text-stone-200" />
        <p>Your selection</p>
      </div>

      <p className="text-sm text-muted-foreground">
        {date} · {time ?? "Choose a showtime"} · Hall {hall}
      </p>

      {count === 0 ? (
        <p className="text-muted-foreground">Your perfect seats are waiting.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {seats.map((seat) => (
            <li key={seat.id} className="rounded-xl border px-3 py-1.5 text-sm">
              {seat.id} · {formatMoney(seat.price)}
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">
          {count} {seatLabel}
        </span>
        <span className="text-3xl font-bold">{formatMoney(total)}</span>
      </div>

      <Checkout movieId={movieId} movieTitle={movieTitle} posterUrl={posterUrl} date={date} time={time ?? ""} hall={hall} seats={selectedSeats} total={total} />

      <p className="text-center text-xs text-muted-foreground">Seats are reserved when you confirm your booking.</p>
    </div>
  );

  return (
    <>
      <div className="sticky top-28 hidden h-fit rounded-2xl border bg-card p-6 text-card-foreground lg:block lg:w-80 lg:shrink-0">{summary}</div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t bg-background/95 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div>
          <p className="text-sm font-semibold">{formatMoney(total)}</p>
          <p className="text-xs text-muted-foreground">
            {count} {seatLabel} selected
          </p>
        </div>

        <Button className="h-11 px-5" disabled={count === 0} onClick={() => setSheetOpen(true)}>
          Review seats <ArrowRight />
        </Button>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl px-5 pb-8 lg:hidden">
          <SheetHeader className="p-4">
            <SheetTitle className="text-base font-medium">Your selection</SheetTitle>
          </SheetHeader>
          <div className="mt-6">{summary}</div>
        </SheetContent>
      </Sheet>
    </>
  );
};

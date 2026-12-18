"use client";

import { useEffect, useState } from "react";
import { Armchair } from "lucide-react";
import { DatePicker } from "./DatePicker";
import { addDays } from "date-fns";
import { Selection } from "./Selection";
import { ShowtimePicker } from "./ShowtimePicker";
import { SeatMap } from "./SeatMap";
import { getSeatPrice } from "@/constants/halls";
import { type HallId } from "@/constants/halls";
import { getSeats, getCheckedInSeats } from "@/lib/cloud-storage";

export function Booking({ hall, showtimes, movieId, movieTitle, posterUrl }: { movieTitle: string; posterUrl?: string; movieId: number; hall: string; price: number; showtimes: string[] }) {
  const [now, setNow] = useState<Date | null>(null);
  const [dayOffset, setDayOffset] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const [soldSeats, setSoldSeats] = useState<string[]>([]);
  const [checkedInSeats, setCheckedInSeats] = useState<string[]>([]);

  useEffect(() => setNow(new Date()), []);
  useEffect(() => {
    if (!now || !time) {
      setSoldSeats([]);
      setCheckedInSeats([]);
      return;
    }

    const selectedDay = addDays(now, dayOffset);

    const dateLabel = selectedDay.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const seatFileId = `${movieId}-${dateLabel}-${time}`;
    let cancelled = false;

    const loadSeats = async () => {
      try {
        const [sold, checkedIn] = await Promise.all([getSeats(seatFileId), getCheckedInSeats(seatFileId)]);

        if (!cancelled) {
          setSoldSeats(sold);
          setCheckedInSeats(checkedIn);
        }
      } catch (error) {
        console.error("Failed to load seats:", error);
      }
    };

    void loadSeats();

    return () => {
      cancelled = true;
    };
  }, [now, dayOffset, time, movieId]);

  if (!now) return <div className="mx-auto h-96 max-w-7xl px-10" />;

  const days = Array.from({ length: 7 }, (_, i) => addDays(now, i));
  const day = days[dayOffset];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const hasStarted = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return dayOffset === 0 && h * 60 + m <= nowMinutes;
  };
  const total = selected.reduce((sum, seatId) => sum + getSeatPrice(hall, seatId), 0);
  const MAX_SEATS = 8;

  const toggleSeat = (id: string) =>
    setSelected((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id);
      if (s.length >= MAX_SEATS) return s;
      return [...s, id];
    });

  const dateLabel = day.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-10 py-12">
      <div className="scroll-mt-24">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <span className="grid size-10 place-items-center rounded-full bg-muted text-sm">01</span>
            Pick your moment
          </h2>
          <span className="text-sm text-muted-foreground">{Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
        </div>

        <DatePicker
          days={days}
          value={dayOffset}
          onChange={(i) => {
            setDayOffset(i);
            setTime(null);
            setSelected([]);
          }}
        />
        <ShowtimePicker
          showtimes={showtimes}
          value={time}
          hasStarted={hasStarted}
          onChange={(t) => {
            setTime(t);
            setSelected([]);
          }}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="max-w-6xl w-full overflow-x-scroll">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-3 text-2xl font-bold">
                <span className="grid size-10 place-items-center rounded-full bg-muted text-sm">02</span>
                Find your favorite seat
              </h2>
              <span className="text-sm text-muted-foreground">Hall {hall}</span>
            </div>

            {time ? (
              <SeatMap hall={hall} seed={`${movieId}-${day.toDateString()}-${time}`} selected={selected} onToggle={toggleSeat} soldSeats={soldSeats} checkedInSeats={checkedInSeats} />
            ) : (
              <div className="mt-6 grid h-80 place-items-center rounded-2xl border border-dashed text-center">
                <div>
                  <Armchair className="mx-auto mb-4 text-muted-foreground" size={40} />
                  <p className="text-xl font-semibold">First, choose your showtime.</p>
                  <p className="text-muted-foreground">Then make yourself comfortable.</p>
                </div>
              </div>
            )}
          </div>
          <Selection movieId={movieId} selectedSeats={selected} hall={hall as HallId} selectedDate={day} time={time} movieTitle={movieTitle} posterUrl={posterUrl} />
        </div>
      </div>
    </div>
  );
}

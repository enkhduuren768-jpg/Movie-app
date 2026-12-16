"use client";

import { useRef, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Film } from "lucide-react";

export type Booking = {
  movieTitle: string;
  posterUrl?: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
  total: number;
  fullName: string;
  phoneEnd: string;
};

const subscribe = () => () => {};

export default function Ticket({ id }: { id: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const saved = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(`ticket-${id}`),
    () => null
  );

  if (!saved) return <p className="p-10 text-center">Ticket not found.</p>;
  const booking: Booking = JSON.parse(saved);

  async function download() {
    if (!cardRef.current) return;
    const link = document.createElement("a");
    link.href = await toPng(cardRef.current, { pixelRatio: 2 });
    link.download = `ticket-${id}.png`;
    link.click();
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({ title: booking.movieTitle, url: location.href }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(location.href);
      toast.success("Link copied");
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-5 p-4">
      <h1 className="text-2xl font-bold">Booking confirmed</h1>

      <div ref={cardRef} className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex justify-between bg-primary px-5 py-3 text-primary-foreground">
          <span className="flex items-center gap-2 font-semibold">
            <Film size={20} /> Box Office
          </span>
          <span className="font-mono">ADMIT {booking.seats.length}</span>
        </div>

        <div className="flex items-center gap-4 border-b p-5">
          {booking.posterUrl && <img src={`https://image.tmdb.org/t/p/w500${booking.posterUrl}`} alt="" crossOrigin="anonymous" className="w-24 rounded-lg" />}
          <div>
            <h2 className="text-xl font-bold">{booking.movieTitle}</h2>
            <p className="text-muted-foreground">{booking.date}</p>
          </div>
        </div>

        <div className="flex gap-8 border-b border-dashed p-5">
          <div>
            <p className="text-muted-foreground text-sm">Showtime</p>
            <b>{booking.time}</b>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Hall</p>
            <b>{booking.hall}</b>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Seats</p>
            <b className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm">{booking.seats.join(", ")}</b>
          </div>
        </div>

        <div className="space-y-2 p-5">
          <p className="text-muted-foreground text-sm">Ticket holder</p>
          <p className="text-lg font-bold">{booking.fullName}</p>
          <p className="text-muted-foreground">•••• ••{booking.phoneEnd}</p>
          <p>
            Total <b>₮ {booking.total.toLocaleString("en-US")}</b>
          </p>
          <p className="text-muted-foreground font-mono text-xs">{id}</p>
          <div className="flex items-center gap-4 border-b "></div>
          <div className="mx-auto w-fit bg-white p-4">
            <QRCodeSVG value={id} size={160} />
          </div>
          <p className="text-center text-sm font-semibold">Scan at the entrance</p>
        </div>
      </div>
      <div className=" mt-4 leading-relaxed text-muted-foreground">
        <p className="text-foreground text-xl">Save your ticket before you leave.</p>
        <p className="text-[#737373] justify-center items-center text-base  ">Download it or take a screenshot with the QR code visible.</p>
      </div>

      <div className="flex gap-3">
        <Button className="flex-1 h-12" onClick={download}>
          <Download /> Download ticket
        </Button>
        <Button variant="outline" className="h-12" onClick={share}>
          <Share2 /> Share
        </Button>
      </div>
    </div>
  );
}

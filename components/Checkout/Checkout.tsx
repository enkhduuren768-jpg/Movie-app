"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { bookingSchema } from "@/lib/booking-schema";
import { saveSeats, saveTicket } from "@/lib/cloud-storage";

type Props = {
  movieTitle: string;
  posterUrl?: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
  total: number;
  movieId: number;
};

export default function Checkout(props: Props) {
  const { movieTitle, date, time, seats, total, movieId } = props;
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const price = `₮ ${total.toLocaleString("en-US")}`;
  const info = `${date} · ${time} · Seats ${seats.join(", ")}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      const result = bookingSchema.safeParse(data);

      if (!result.success) {
        setError(result.error.issues[0].message);
        return;
      }

      const id = crypto.randomUUID();
      const { fullName, phone } = result.data;

      await saveTicket(
        id,
        JSON.stringify({
          ...props,
          status: "pending",
          fullName,
          phoneEnd: phone.slice(-2),
        })
      );

      await saveSeats(`${movieId}-${date}-${time}`, seats);

      console.log("SAVED SEATS:", `${movieId}-${date}-${time}`, seats);

      toast.success("Your movie night is booked!");
      router.push(`/tickets/${id}`);
    } catch (error) {
      console.error("BOOKING SAVE ERROR:", error);
      toast.error("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog onOpenChange={() => setError("")}>
      <DialogTrigger className={buttonVariants({ className: "w-full mt-5 h-10 text-base text-white dark:text-black" })} disabled={seats.length === 0 || !time}>
        Continue <ArrowRight className="ml-2" />
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">You’re almost there.</DialogTitle>
          <DialogDescription className="text-base">Add your details to reserve these seats. No payment is collected in this learning app.</DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border p-4 text-base">
          <p className="font-semibold">{movieTitle}</p>
          <p className="text-muted-foreground">{info}</p>
          <div className="mt-3 flex justify-between border-t pt-3">
            <span>{seats.length} tickets</span>
            <span className="font-bold">{price}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1 ">
            <Label className="text-base" htmlFor="fullName">
              Full name *
            </Label>
            <Input className="text-lg h-10" id="fullName" name="fullName" placeholder="Your full name" required />
          </div>
          <div className="space-y-1">
            <Label className="text-base" htmlFor="phone">
              Phone number *
            </Label>
            <Input className="text-lg h-10" id="phone" name="phone" inputMode="numeric" maxLength={8} placeholder="99112233" required />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full h-13 mt-1 text-lg">
            {loading ? "Loading..." : `Confirm booking · ${price}`}
          </Button>
        </form>

        <p className="text-center mt-1 text-sm text-muted-foreground">Keep your ticket link private. Your QR code is your entry pass.</p>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkInTicket } from "@/lib/cloud-storage";

type StaffPinProps = {
  ticketId: string;
};

export const StaffPin = ({ ticketId }: StaffPinProps) => {
  const router = useRouter();

  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [staffPin, setStaffPin] = useState("");
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [checkInMessage, setCheckInMessage] = useState("");

  const handleCheckIn = async () => {
    if (staffPin.length !== 4 || isCheckingIn || isCheckedIn) return;

    setIsCheckingIn(true);
    setCheckInMessage("");

    try {
      await checkInTicket(ticketId);

      setIsCheckedIn(true);
      setCheckInMessage("Check-in successful!");

      setTimeout(() => {
        router.replace("/scan");
      }, 1500);
    } catch (error) {
      console.error(error);
      setCheckInMessage("Check-in failed. Please try again.");
    } finally {
      setIsCheckingIn(false);
    }
  };

  return (
    <div className={`mt-8 rounded-2xl border p-5 ${isCheckedIn ? "border-border" : "border-2 border-[#FAFAF9]"}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">Staff admission</h2>

        <span className={isCheckedIn ? "text-sm font-medium text-green-500" : "text-sm text-muted-foreground"}>{isCheckedIn ? "Checked in" : "Awaiting check-in"}</span>
      </div>

      <label className="mt-7 block text-base">Staff PIN</label>

      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_190px]">
        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={staffPin}
          onChange={(e) => setStaffPin(e.target.value.replace(/\D/g, ""))}
          disabled={isCheckedIn || isCheckingIn}
          className="h-12 w-full rounded-xl border border-border bg-background px-4 text-lg tracking-widest"
        />

        <button
          type="button"
          onClick={handleCheckIn}
          disabled={isCheckedIn || isCheckingIn || staffPin.length !== 4}
          className="h-12 rounded-xl bg-white px-4 font-semibold text-black disabled:opacity-50"
        >
          {isCheckedIn ? "Checked in" : isCheckingIn ? "Checking..." : "Check in ticket"}
        </button>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">{checkInMessage || "Checking in admits everyone on this ticket."}</p>
    </div>
  );
};

"use client";

import { Button } from "@/components/ui/button";
import { HallId, hallIds } from "@/constants/halls";
import { SlidersHorizontal } from "lucide-react";

type HallFilterProps = {
  value: HallId | "All halls";
  onChange: (hall: HallId | "All halls") => void;
};

export const HallFilter = ({ value, onChange }: HallFilterProps) => {
  return (
    <div className=" flex items-center px-6 max-w-6xl mx-auto border-b pb-5 ">
      <SlidersHorizontal className=" size-4 text-[#A1A1A1] mr-4"/>
      <div className="flex flex-wrap gap-2" role="group">
        {["All halls", ...hallIds].map((hall) => (
          <Button key={hall} type="button" size="sm" variant={value === hall ? "default" : "outline"} onClick={() => onChange(hall as HallId)} className="rounded-full">
            {hall === "All halls" ? "All halls" : `Hall ${hall}`}
          </Button>
        ))}
      </div>
    </div>
  );
};

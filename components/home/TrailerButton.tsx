
"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

export function TrailerButton({
  videoKey,
}: {
  videoKey?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (!videoKey) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-white hover:bg-white/10"
      >
        <Play size={18} />
        Watch trailer
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-12 right-0 text-white"
            >
              <X size={28} />
            </button>

            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full rounded-xl"
                src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
                title="Movie trailer"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

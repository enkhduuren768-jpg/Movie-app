"use client";

import { useState } from "react";
import { useZxing } from "react-zxing";
import { Camera, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function Scanner({ onResult }: { onResult: (value: string) => void }) {
  const { ref } = useZxing({
    onDecodeResult(result) {
      onResult(result.rawValue);
    },
  });

  return <video ref={ref} muted playsInline className="h-full w-full object-cover" />;
}

export default function ScanView() {
  const [on, setOn] = useState(false);
  const [result, setResult] = useState("");
  const [scanning, setScanning] = useState(false);
  const { push } = useRouter();

  const handleResult = (value: string) => {
    if (scanning) return;

    setScanning(true);
    setResult(value);
    setOn(false);

    push(value);
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm text-muted-foreground">CINEMA ENTRANCE</p>

      <h1 className="mt-4 text-4xl font-black tracking-tight">Scan. Check. Enjoy.</h1>

      <p className="mt-5 max-w-xl text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>

      <div className="mx-auto mt-12 max-w-xl rounded-3xl border p-8">
        <div className="mx-auto aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl bg-black">
          {on ? (
            <Scanner onResult={handleResult} />
          ) : (
            <div className="grid h-full place-items-center text-center text-muted-foreground">
              <div>
                <ScanLine className="mx-auto mb-4" size={48} />
                <p>Position the ticket QR inside the frame</p>
              </div>
            </div>
          )}
        </div>

        <Button
          onClick={() => {
            setResult("");
            setScanning(false);
            setOn((v) => !v);
          }}
          className="mx-auto mt-8 flex h-14 w-full max-w-md text-lg"
        >
          <Camera className="mr-2" />
          {on ? "Stop camera" : "Enable camera"}
        </Button>

        {result && (
          <p className="mt-6 break-all text-center text-sm">
            <span className="text-muted-foreground">Last result: </span>
            <span className="font-semibold">{result}</span>
          </p>
        )}

        <p className="mt-4 text-base leading-5 text-[#A1A1A1]">Camera access requires HTTPS or localhost. Scan only Box Office tickets.</p>
      </div>
    </section>
  );
}

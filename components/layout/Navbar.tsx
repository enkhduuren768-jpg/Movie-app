import Link from "next/link";

import { Clapperboard, ScanLine } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="z-40 bg-background/80 sticky border-border backdrop-blur-xl top-0 border-b">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-2xl items-center tracking-tight flex font-black gap-2">
          <span className="p-2 bg-primary text-primary-foreground rounded-lg">
            <Clapperboard size={22} aria-hidden="true" />
          </span>
          <span>
            Box <span className="dark:text-stone-200 text-primary">Office</span>
          </span>
        </Link>

        <div className="gap-2 flex items-center">
          <Link href="/#now-showing">Now showing</Link>
          <Link href="/scan" aria-label="Scan ticket" className={cn(buttonVariants({ size: "icon", variant: "ghost" }))}>
            <ScanLine size={20} />
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

import Link from "next/link";

import { Clapperboard, ScanLine } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="z-40 bg-background/80 sticky border-border backdrop-blur-xl top-0 border-b">
      <nav className="flex max-w-7xl px-5 items-center sm:px-8 mx-auto justify-between h-16">
        <Link href="/" className="text-2xl items-center tracking-tight flex font-black gap-2">
          <span className="p-2 bg-primary text-primary-foreground rounded-lg">
            <Clapperboard size={22} aria-hidden="true" />
          </span>
          <span>
            Box <span className="dark:text-stone-200 text-primary">Office</span>
          </span>
        </Link>

        <div className="gap-2 flex items-center">
          <a href="/#now-showing" className="hidden text-sm sm:block text-muted-foreground">
            Now showing
          </a>
          <Link href="/scan" aria-label="Scan ticket" className={cn(buttonVariants({ size: "icon", variant: "ghost" }))}>
            <ScanLine />
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

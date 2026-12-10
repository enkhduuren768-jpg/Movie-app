import { Search } from "lucide-react";

type ShowLineProps = {
  search: string;
  onSearchChange: (value: string) => void;
  count: number;
};

export const ShowLine = ({ search, onSearchChange, count }: ShowLineProps) => {
  return (
    <div className="mx-auto my-6 flex w-full max-w-6xl  flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-3xl font-sans">
        Now showing
        <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">{count} movies</span>
      </h2>

      <div className="relative h-11 w-full sm:w-72">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#A1A1A1]" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-full w-full rounded-full border border-[#525252] bg-transparent pl-10 pr-4 text-sm outline-none placeholder:text-[#A1A1A1] focus:border-[#A1A1A1]"
          placeholder="Find your next movie…"
        />
      </div>
    </div>
  );
};
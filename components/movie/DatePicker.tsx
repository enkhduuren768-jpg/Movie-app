import { format, isToday, isTomorrow } from "date-fns";

export function DatePicker({
  days,
  value,
  onChange,
}: {
  days: Date[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {days.map((d, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          className={`min-w-[110px] rounded-2xl border px-5 py-3 text-center ${
            i === value ? "bg-foreground text-background" : ""
          }`}
        >
          <div className="text-xs uppercase">
            {isToday(d) ? "Today" : isTomorrow(d) ? "Tomorrow" : format(d, "EEE")}
          </div>
          <div className="font-semibold">{format(d, "MMM d")}</div>
        </button>
      ))}
    </div>
  );
}
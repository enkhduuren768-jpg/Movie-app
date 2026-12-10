export function ShowtimePicker({
    showtimes,
    value,
    hasStarted,
    onChange,
  }: {
    showtimes: string[];
    value: string | null;
    hasStarted: (time: string) => boolean;
    onChange: (time: string) => void;
  }) {
    return (
      <div className="mt-6 flex flex-wrap gap-3">
        {showtimes.map((t) => {
          const started = hasStarted(t);
          return (
            <button
              key={t}
              type="button"
              disabled={started}
              onClick={() => onChange(t)}
              className={`rounded-xl border px-5 py-3 disabled:opacity-40 ${
                value === t ? "bg-foreground text-background" : ""
              }`}
            >
              <span className="text-lg font-semibold">{t}</span>
            </button>
          );
        })}
      </div>
    );
  }
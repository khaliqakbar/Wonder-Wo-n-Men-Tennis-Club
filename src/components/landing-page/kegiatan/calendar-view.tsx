"use client";

import { Button } from "@/components/ui/button";


interface CalendarViewProps {
  month: string;
  year: number;
  monthIndex: number; // tambahkan index bulan untuk pengecekan
  days: (number | null)[];
  selectedDate?: Date;
  onSelectDay?: (day: number, month: number, year: number) => void; // kirim info lengkap
  activityDates?: number[]; // array tanggal yang ada kegiatan
}

export function CalendarView({
  month,
  year,
  monthIndex,
  days,
  selectedDate,
  onSelectDay,
  activityDates
}: CalendarViewProps) {
  const weekDays = ["M", "S", "S", "R", "K", "J", "S"];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-center mb-6">
        <h3 className="font-semibold text-foreground text-lg">
          {month} {year}
        </h3>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day, index) => (
          <div
            key={`weekday-${day}-${index + 1}`}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}

        {days.map((day, i) => {
          if (day === null) return <div key={`empty-${i + 1}`} className="aspect-square"></div>;

          const isSelected =
            selectedDate &&
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === monthIndex &&
            selectedDate.getFullYear() === year;

          const hasActivity = activityDates?.includes(day);

          return (
            <div
              key={`${year}-${month}-${day}`}
              className="aspect-square flex flex-col items-center justify-center"
            >
              <Button
                variant="ghost"
                className={`h-9 w-9 rounded-full text-sm transition-colors ${isSelected
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-accent text-foreground"
                  }`}
                onClick={() =>
                  onSelectDay && onSelectDay(day, monthIndex, year)
                }
              >
                {day}
              </Button>
              {hasActivity && <span className="h-1.5 w-1.5 bg-primary rounded-full mt-1"></span>}
            </div>
          );
        })}

      </div>
    </div>
  );
}


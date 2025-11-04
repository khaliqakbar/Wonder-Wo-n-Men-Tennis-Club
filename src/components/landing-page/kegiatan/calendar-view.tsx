"use client";

import { Button } from "../../ui/button";

interface CalendarViewProps {
  month: string;
  year: number;
  days: (number | null)[];
  selectedDay?: number;
}

export function CalendarView({ month, year, days, selectedDay }: CalendarViewProps) {
  const weekDays = ["M", "S", "S", "R", "K", "J", "S"];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-center mb-6">
        <h3 className="font-semibold text-foreground text-lg">
          {month} {year}
        </h3>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {/* Gunakan nama hari sebagai key */}
        {weekDays.map((day) => (
          <div
            key={`weekday-${day}`}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}

        {/* Gunakan kombinasi month-year-day sebagai key yang unik */}
        {days.map((day, i) => (
          <div
            key={day ? `${year}-${month}-${day}` : `empty-${i}`}
            className="aspect-square flex items-center justify-center"
          >
            {day && (
              <Button
                variant="ghost"
                className={`h-9 w-9 rounded-full text-sm transition-colors ${
                  day === selectedDay
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "hover:bg-accent text-foreground"
                }`}
              >
                {day}
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

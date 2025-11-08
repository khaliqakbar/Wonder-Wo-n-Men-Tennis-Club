"use client"

import ActivityContainer from "@/components/landing-page/kegiatan/activity-container";
import { useCalendar } from "@/hooks/use-calendar";

export default function Page() {
  const {
    today,
    currentMonth,
    currentYear,
    prevMonth,
    prevMonthYear,
    prevDays,
    currentDays,
    monthNames,
  } = useCalendar();

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Jadwal Kegiatan Tennis
          </h1>
          <p className="text-muted-foreground text-balance max-w-2xl mx-auto">
            Ikuti terus jadwal kegiatan Tennis terbaru kami. Jangan lewatkan
            kesempatan untuk berpartisipasi!
          </p>
        </div>

        <ActivityContainer
          monthNames={monthNames}
          today={today}
          currentMonth={currentMonth}
          currentYear={currentYear}
          prevMonth={prevMonth}
          prevMonthYear={prevMonthYear}
          prevDays={prevDays}
          currentDays={currentDays}
        />
      </div>
    </main>
  );
}

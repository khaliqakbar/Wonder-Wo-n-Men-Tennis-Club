"use client";

import { useEffect, useState } from "react";
import { getAllEvents } from "@/libs/apis";
import { ActivityTable } from "./activity-table";
import { CalendarView } from "./calendar-view";

interface ActivityContainerProps {
  monthNames: string[];
  today: Date;
  currentMonth: number;
  currentYear: number;
  prevMonth: number;
  prevMonthYear: number;
  prevDays: (number | null)[];
  currentDays: (number | null)[];
}

export default function ActivityContainer({
  monthNames,
  today,
  currentMonth,
  currentYear,
  prevMonth,
  prevMonthYear,
  prevDays,
  currentDays,
}: ActivityContainerProps) {
  const [selectedDate, setSelectedDate] = useState(today);

  // nanti getAllEvents bisa diganti dengan fetch data dari API jika ingin real-time
  const [activities, setActivities] = useState<any[]>([]);

  const prevActivityDates = activities
    .filter((a) => {
      const d = new Date(a.startDate);
      return d.getMonth() === prevMonth && d.getFullYear() === prevMonthYear;
    })
    .map((a) => new Date(a.startDate).getDate());

  // Ambil semua tanggal untuk bulan saat ini
  const currentActivityDates = activities
    .filter((a) => {
      const d = new Date(a.startDate);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .map((a) => new Date(a.startDate).getDate());

  // Fetch data saat komponen mount
  useEffect(() => {
    getAllEvents().then((data) => setActivities(data));
  }, []);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Kalender bulan sebelumnya */}
        <CalendarView
          month={monthNames[prevMonth]}
          monthIndex={prevMonth}
          year={prevMonthYear}
          days={prevDays}
          selectedDate={selectedDate}
          activityDates={prevActivityDates}
          onSelectDay={(day, month, year) =>
            setSelectedDate(new Date(year, month, day))
          }
        />

        {/* Kalender bulan saat ini */}
        <CalendarView
          month={monthNames[currentMonth]}
          monthIndex={currentMonth}
          year={currentYear}
          days={currentDays}
          selectedDate={selectedDate}
          activityDates={currentActivityDates}
          onSelectDay={(day, month, year) =>
            setSelectedDate(new Date(year, month, day))
          }
        />
      </div>

      <ActivityTable activities={activities} selectedDate={selectedDate} />
    </>
  );
}

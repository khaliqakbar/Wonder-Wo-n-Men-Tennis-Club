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
          monthIndex={prevMonth} // pastikan ini 0-based
          year={prevMonthYear}
          days={prevDays}
          selectedDate={selectedDate}
          onSelectDay={(day, month, year) =>
            setSelectedDate(new Date(year, month, day)) // day langsung pakai, jangan dikurangi
          }
        />

        {/* Kalender bulan saat ini */}
        <CalendarView
          month={monthNames[currentMonth]}
          monthIndex={currentMonth} // pastikan 0-based
          year={currentYear}
          days={currentDays}
          selectedDate={selectedDate}
          onSelectDay={(day, month, year) =>
            setSelectedDate(new Date(year, month, day))
          }
        />
      </div>

      <ActivityTable activities={activities} selectedDate={selectedDate} />
    </>
  );
}

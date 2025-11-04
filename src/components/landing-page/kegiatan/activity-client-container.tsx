"use client";

import { useEffect, useState } from "react";
import { ActivityTable } from "./activity-table";
import { CalendarView } from "./calendar-view";

interface Activity {
  id: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
}

export default function ActivityClientContainer({
  monthNames,
  today,
  data,
}: {
  monthNames: string[];
  today: Date;
  data: Activity[];
}) {
  const [selectedDate, setSelectedDate] = useState<Date>(today);

  useEffect(() => {
    console.log("📅 Selected Date:", selectedDate);
  }, [selectedDate]);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <CalendarView
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </div>

      <ActivityTable activities={data} selectedDate={selectedDate} />
    </>
  );
}

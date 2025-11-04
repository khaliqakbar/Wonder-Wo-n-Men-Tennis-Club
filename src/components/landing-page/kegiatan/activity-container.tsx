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

export default async function ActivityContainer({
  monthNames,
  today,
  currentMonth,
  currentYear,
  prevMonth,
  prevMonthYear,
  prevDays,
  currentDays,
}: ActivityContainerProps) {
  const data = await getAllEvents();

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <CalendarView
          month={monthNames[prevMonth]}
          year={prevMonthYear}
          days={prevDays}
        />
        <CalendarView
          month={monthNames[currentMonth]}
          year={currentYear}
          days={currentDays}
          selectedDay={today.getDate()}
        />
      </div>

      <ActivityTable activities={data} />
    </>
  );
}

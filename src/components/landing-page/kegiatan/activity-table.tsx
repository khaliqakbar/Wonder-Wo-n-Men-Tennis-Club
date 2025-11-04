import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";

interface Activity {
  id: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
}

interface ActivityTableProps {
  activities: Activity[];
  selectedDate: Date; // tambahkan
}

export function ActivityTable({ activities, selectedDate }: ActivityTableProps) {
  const selectedDateStr = selectedDate.toISOString().split("T")[0];

  const filteredActivities = activities.filter((activity) => {
    const activityDate = new Date(activity.startDate);

    return (
      activityDate.getFullYear() === selectedDate.getFullYear() &&
      activityDate.getMonth() === selectedDate.getMonth() &&
      activityDate.getDate() === selectedDate.getDate()
    );
  });


  return (
    <div className="bg-accent/40 rounded-lg p-6 shadow-sm">
      <div className="overflow-x-auto">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="border-b border-border">
              <TableCell>Tanggal</TableCell>
              <TableCell>Waktu</TableCell>
              <TableCell>Tempat</TableCell>
              <TableCell>Judul</TableCell>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredActivities.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-6 text-muted-foreground text-sm">
                  Tidak ada kegiatan pada tanggal ini.
                </td>
              </tr>
            ) : (
              filteredActivities.map((activity) => {
                const start = new Date(activity.startDate);
                const end = new Date(activity.endDate);
                const date = start.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });
                const time = `${start.getHours().toString().padStart(2, "0")}:${start
                  .getMinutes()
                  .toString()
                  .padStart(2, "0")} - ${end
                    .getHours()
                    .toString()
                    .padStart(2, "0")}:${end.getMinutes().toString().padStart(2, "0")}`;

                return (
                  <TableRow key={activity.id}>
                    <TableCell>{date}</TableCell>
                    <TableCell>{time}</TableCell>
                    <TableCell>{activity.location}</TableCell>
                    <TableCell>{activity.title}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-6">
        Jadwal dapat berubah sewaktu-waktu. Periksa kembali sebelum kegiatan dimulai.
      </p>
    </div>
  );
}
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
}

export function ActivityTable({ activities }: ActivityTableProps) {
  // 🕒 Ambil tanggal hari ini (tanpa jam)
  const today = new Date();
  const todayDate = today.toISOString().split("T")[0]; // Format YYYY-MM-DD

  // 🔍 Filter hanya kegiatan yang dimulai hari ini
  const todayActivities = activities.filter((activity) => {
    const startDate = new Date(activity.startDate).toISOString().split("T")[0];
    return startDate === todayDate;
  });

  return (
    <div className="bg-accent/40 rounded-lg p-6 shadow-sm">
      <div className="overflow-x-auto">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="border-b border-border">
              <TableCell className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Tanggal
              </TableCell>
              <TableCell className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Waktu
              </TableCell>
              <TableCell className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Tempat
              </TableCell>
              <TableCell className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Judul
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody>
            {todayActivities.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-6 text-muted-foreground text-sm">
                  Tidak ada kegiatan hari ini.
                </td>
              </tr>
            ) : (
              todayActivities.map((activity) => {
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
                  <TableRow
                    key={activity.id}
                    className="border-b border-border/50 last:border-0 hover:bg-accent/60 transition-colors"
                  >
                    <TableCell className="py-3 px-4 text-sm text-foreground">{date}</TableCell>
                    <TableCell className="py-3 px-4 text-sm text-muted-foreground">{time}</TableCell>
                    <TableCell className="py-3 px-4 text-sm text-muted-foreground">{activity.location}</TableCell>
                    <TableCell className="py-3 px-4 text-sm text-muted-foreground">{activity.title}</TableCell>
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

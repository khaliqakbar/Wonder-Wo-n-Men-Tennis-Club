interface Activity {
  date: string
  time: string
  location: string
  category: string
}

const activities: Activity[] = [
  {
    date: "15 Juni 2024",
    time: "09:00 - 12:00",
    location: "Lapangan Utama",
    category: "Turnamen Junior",
  },
  {
    date: "22 Juni 2024",
    time: "14:00 - 16:00",
    location: "Lapangan 2",
    category: "Latihan Bersama",
  },
  {
    date: "29 Juni 2024",
    time: "10:00 - 13:00",
    location: "Lapangan Utama",
    category: "Turnamen Senior",
  },
  {
    date: "6 Juli 2024",
    time: "10:00 - 18:00",
    location: "Lapangan 1",
    category: "Latihan Bersama",
  },
  {
    date: "13 Juli 2024",
    time: "09:00 - 12:00",
    location: "Lapangan Utama",
    category: "Turnamen Ganda",
  },
]

export function ActivityTable() {
  return (
    <div className="bg-accent/40 rounded-lg p-6 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Tanggal</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Waktu</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Tempat</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Kategori</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity, index) => (
              <tr key={index} className="border-b border-border/50 last:border-0 hover:bg-accent/60 transition-colors">
                <td className="py-3 px-4 text-sm text-foreground">{activity.date}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{activity.time}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{activity.location}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{activity.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-6">
        Jadwal dapat berubah sewaktu-waktu. Periksa untuk memastikan kembali sebelum kegiatan dimulai.
      </p>
    </div>
  )
}

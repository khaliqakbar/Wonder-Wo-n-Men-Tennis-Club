"use client"

import { useMemo } from "react"
import { ActivityTable } from "@/components/landing-page/kegiatan/activity-table"
import { CalendarView } from "@/components/landing-page/kegiatan/calendar-view"

// 🧩 Helper untuk membuat array tanggal dalam satu bulan
function generateDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay() // hari pertama (0=minggu)
  const totalDays = new Date(year, month + 1, 0).getDate() // jumlah hari dalam bulan
  const days: (number | null)[] = []

  // Tambah null di awal agar posisi tanggal sesuai hari pertama
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  for (let d = 1; d <= totalDays; d++) {
    days.push(d)
  }

  return days
}

// 🧭 Fungsi utama halaman
export default function Page() {
  const today = new Date()
  const currentMonth = today.getMonth() // 0 = Januari
  const currentYear = today.getFullYear()

  // Bulan sebelumnya
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1
  const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear

  // Gunakan useMemo agar tidak regenerate tiap render
  const { prevDays, currentDays } = useMemo(() => {
    return {
      prevDays: generateDays(prevMonthYear, prevMonth),
      currentDays: generateDays(currentYear, currentMonth),
    }
  }, [prevMonthYear, prevMonth, currentYear, currentMonth])

  // Format nama bulan (contoh: “Oktober”)
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ]

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Jadwal Kegiatan
          </h1>
          <p className="text-muted-foreground text-balance max-w-2xl mx-auto">
            Ikuti terus jadwal kegiatan tenis terbaru kami. Jangan lewatkan kesempatan untuk berpartisipasi!
          </p>
        </div>

        {/* 🗓️ Dua bulan: sebelumnya dan sekarang */}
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

        <ActivityTable />
      </div>
    </main>
  )
}

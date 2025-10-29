"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

type Activity = {
  id: string
  title: string
  date: string
  status: "Dipublikasikan" | "Draft"
}

const activities: Activity[] = [
  {
    id: "1",
    title: "Latihan Rutin Mingguan",
    date: "2025-10-27",
    status: "Dipublikasikan",
  },
  {
    id: "2",
    title: "Turnamen Internal",
    date: "2023-11-15",
    status: "Draft",
  },
  {
    id: "3",
    title: "Fun Match vs. Fakultas Teknik",
    date: "2023-11-20",
    status: "Dipublikasikan",
  },
]

export default function Page() {
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft">("all")

  const filteredActivities = activities.filter((activity) => {
    if (activeTab === "published") return activity.status === "Dipublikasikan"
    if (activeTab === "draft") return activity.status === "Draft"
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-foreground">Daftar Kegiatan</h1>

        {/* Tabs */}
        <div className="mb-6 flex gap-6 border-b border-border">
          <Button
            onClick={() => setActiveTab("all")}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === "all"
                ? "border-b-2 border-green-600 text-green-600"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Semua Kegiatan
          </Button>
          <Button
            onClick={() => setActiveTab("published")}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === "published"
                ? "border-b-2 border-green-600 text-green-600"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Dipublikasikan
          </Button>
          <Button
            onClick={() => setActiveTab("draft")}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === "draft"
                ? "border-b-2 border-green-600 text-green-600"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Draft
          </Button>
        </div>

        {/* Add Button */}
        <Button className="mb-6 bg-green-600 hover:bg-green-700 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Tambah Kegiatan Baru
        </Button>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Judul Kegiatan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{activity.title}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{activity.date}</td>
                  <td className="px-6 py-4">
                    <Badge
                      className={
                        activity.status === "Dipublikasikan"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button
                        className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        className="rounded p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button
                        className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                        aria-label="View"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

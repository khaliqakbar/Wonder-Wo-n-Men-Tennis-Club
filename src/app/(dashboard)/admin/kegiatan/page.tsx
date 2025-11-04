"use client";

import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Activity = {
  id: string;
  title: string;
  date: string;
};

const activities: Activity[] = [
  {
    id: "1",
    title: "Latihan Rutin Mingguan",
    date: "2025-10-27",
  },
  {
    id: "2",
    title: "Turnamen Internal",
    date: "2023-11-15",
  },
  {
    id: "3",
    title: "Fun Match vs. Fakultas Teknik",
    date: "2023-11-20",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-foreground">
          Daftar Kegiatan
        </h1>

        {/* Add Button */}
        <Link href={"kegiatan/create"}>
          <Button className="mb-6 bg-green-600 hover:bg-green-700 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Kegiatan Baru
          </Button>
        </Link>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <Table className="w-full">
            <TableHeader className="bg-gray-50 border-b border-border">
              <TableRow>
                <TableHead className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Judul Kegiatan
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Tanggal
                </TableHead>
                <TableHead className="px-6 py-3 text-xs text-center font-medium uppercase tracking-wider text-muted-foreground">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border">
              {activities.map((activity) => (
                <TableRow
                  key={activity.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="px-6 py-4 text-sm font-medium text-foreground">
                    {activity.title}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                    {activity.date}
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex gap-2 justify-center">
                      <Button
                        variant={"link"}
                        className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={"link"}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Link href={"kegiatan/detail/1"}>
                        <Button
                          variant={"link"}
                          className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                          aria-label="View"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

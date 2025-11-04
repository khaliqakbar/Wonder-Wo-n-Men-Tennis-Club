"use client";

import { Eye, ImageIcon, Pencil, Search, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Photo {
  id: string;
  filename: string;
  uploadDate: string;
  activity: string;
  thumbnail: string;
}

const samplePhotos: Photo[] = [
  {
    id: "1",
    filename: "latihan-rutin-01.jpg",
    uploadDate: "2025-10-28",
    activity: "Latihan Rutin Mingguan",
    thumbnail: "/diverse-team-training.png",
  },
  {
    id: "2",
    filename: "pemenang-turnamen.jpg",
    uploadDate: "2025-11-16",
    activity: "Turnamen Internal",
    thumbnail: "/medieval-jousting-tournament.png",
  },
  {
    id: "3",
    filename: "fun-match-bersama.png",
    uploadDate: "2025-11-21",
    activity: "Fun Match vs. Fakultas Teknik",
    thumbnail: "/match.jpg",
  },
  {
    id: "4",
    filename: "turnamen-internal-02.jpg",
    uploadDate: "2025-11-16",
    activity: "Turnamen Internal",
    thumbnail: "/medieval-jousting-tournament.png",
  },
];

export default function PhotoGalleryManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActivity, setFilterActivity] = useState("all");

  return (
    <div className="min-h-screen bg-[#f8f9f5] p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            Kelola Galeri Foto
          </h1>
          <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium">
            <Upload className="mr-2 h-4 w-4" />
            Unggah Foto Baru
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari foto atau kegiatan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-border"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Filter:</span>
            <Select value={filterActivity} onValueChange={setFilterActivity}>
              <SelectTrigger className="w-[200px] bg-white border-border">
                <SelectValue placeholder="Semua Kegiatan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kegiatan</SelectItem>
                <SelectItem value="latihan">Latihan Rutin Mingguan</SelectItem>
                <SelectItem value="turnamen">Turnamen Internal</SelectItem>
                <SelectItem value="funmatch">Fun Match</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border bg-white hover:bg-white">
                <TableHead className="font-bold text-foreground uppercase text-xs">
                  Foto
                </TableHead>
                <TableHead className="font-bold text-foreground uppercase text-xs">
                  Nama File
                </TableHead>
                <TableHead className="font-bold text-foreground uppercase text-xs">
                  Tanggal Upload
                </TableHead>
                <TableHead className="font-bold text-foreground uppercase text-xs">
                  Kegiatan
                </TableHead>
                <TableHead className="font-bold text-foreground uppercase text-xs text-right">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {samplePhotos.map((photo) => (
                <TableRow
                  key={photo.id}
                  className="border-b border-border hover:bg-muted/50"
                >
                  <TableCell className="py-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-md bg-muted">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {photo.filename}
                  </TableCell>
                  <TableCell className="text-[#22c55e] font-medium">
                    {photo.uploadDate}
                  </TableCell>
                  <TableCell className="text-[#22c55e] font-medium">
                    {photo.activity}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-[#22c55e] hover:text-[#16a34a] hover:bg-[#22c55e]/10"
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-[#22c55e] hover:text-[#16a34a] hover:bg-[#22c55e]/10"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-[#22c55e] hover:text-[#16a34a] hover:bg-[#22c55e]/10"
                      >
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View</span>
                      </Button>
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

"use client";

import { Calendar, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GalleryCard } from "@/components/landing-page/galeri/galeri-card";

// Data galeri kegiatan
const galleryData = [
  {
    id: 1,
    title: "Latihan Rutin Mingguan",
    date: "15 Oktober 2025",
    image: "/tennis-training-session.jpg",
  },
  {
    id: 2,
    title: "Turnamen Kampus",
    date: "28 September 2025",
    image: "/tennis-tournament-campus.jpg",
  },
  {
    id: 3,
    title: "Sesi Latihan Pagi",
    date: "10 September 2025",
    image: "/morning-tennis-practice.jpg",
  },
  {
    id: 4,
    title: "Acara Sosial Klub",
    date: "25 Agustus 2025",
    image: "/tennis-club-social-event.jpg",
  },
  {
    id: 5,
    title: "Latihan Ganda Campuran",
    date: "12 Agustus 2025",
    image: "/mixed-doubles-tennis.jpg",
  },
  {
    id: 6,
    title: "Kualifikasi Turnamen",
    date: "5 Agustus 2025",
    image: "/tennis-tournament-qualification.jpg",
  },
  {
    id: 7,
    title: "Pembukaan Lapangan Baru",
    date: "20 Juli 2025",
    image: "/new-tennis-court-opening.jpg",
  },
  {
    id: 8,
    title: "Final Turnamen Putra",
    date: "15 Juli 2025",
    image: "/mens-tennis-final.jpg",
  },
  {
    id: 9,
    title: "Workshop Teknik Servis",
    date: "8 Juli 2025",
    image: "/tennis-serve-workshop.jpg",
  },
  {
    id: 10,
    title: "Pertandingan Persahabatan",
    date: "1 Juli 2025",
    image: "/friendly-tennis-match.jpg",
  },
  {
    id: 11,
    title: "Latihan Junior",
    date: "24 Juni 2025",
    image: "/junior-tennis-training.jpg",
  },
  {
    id: 12,
    title: "Kompetisi Antar Klub",
    date: "17 Juni 2025",
    image: "/inter-club-tennis-competition.jpg",
  },
];

const ITEMS_PER_PAGE = 8;

export default function GaleriPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter data berdasarkan pencarian dan tanggal
  const filteredData = galleryData.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesDate = dateFilter === "all" || item.date.includes(dateFilter);
    return matchesSearch && matchesDate;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = filteredData.slice(startIndex, endIndex);

  const handleApplyFilter = () => {
    setCurrentPage(1); // Reset ke halaman pertama saat filter diterapkan
  };

  const handleReset = () => {
    setSearchQuery("");
    setDateFilter("all");
    setCurrentPage(1);
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        Galeri Kegiatan
      </h1>

      {/* Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari berdasarkan nama kegiatan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full md:w-[280px]">
            <Calendar className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter berdasarkan Tanggal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Tanggal</SelectItem>
            <SelectItem value="Oktober 2025">Oktober 2025</SelectItem>
            <SelectItem value="September 2025">September 2025</SelectItem>
            <SelectItem value="Agustus 2025">Agustus 2025</SelectItem>
            <SelectItem value="Juli 2025">Juli 2025</SelectItem>
            <SelectItem value="Juni 2025">Juni 2025</SelectItem>
          </SelectContent>
        </Select>

        <Button
          onClick={handleApplyFilter}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          Terapkan Filter
        </Button>

        <Button onClick={handleReset} variant="outline">
          Reset
        </Button>
      </div>

      {/* Gallery Grid */}
      {currentData.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {currentData.map((item) => (
              <GalleryCard
                key={item.id}
                title={item.title}
                date={item.date}
                image={item.image}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    className={
                      currentPage === 1
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => {
                    // Show first page, last page, current page, and pages around current
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => setCurrentPage(page)}
                            isActive={currentPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    } else if (
                      page === currentPage - 2 ||
                      page === currentPage + 2
                    ) {
                      return (
                        <PaginationItem key={page}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      );
                    }
                    return null;
                  },
                )}

                <PaginationItem>
                  <PaginationNext
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            Tidak ada kegiatan yang ditemukan
          </p>
        </div>
      )}
    </main>
  );
}

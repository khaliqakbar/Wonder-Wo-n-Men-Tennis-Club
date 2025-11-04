"use client"

import { useCallback, useEffect, useState } from "react";
import { getAllGallery } from "@/libs/apis";

export interface GalleryItem {
  id: string;
  title: string;
  date: string; // kita isi dari event.startDate
  imageUrl: string;
}

export function useGallery() {
  const [galleryData, setGalleryData] = useState<GalleryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const ITEMS_PER_PAGE = 8;

  const fetchGallery = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllGallery();
      // Pastikan format sesuai agar mudah difilter
      const data: GalleryItem[] = Array.isArray(res)
        ? res.map((item: any) => ({
          id: item.id,
          title: item.title || item.event?.title || "Tanpa Judul",
          imageUrl: item.imageUrl || item.event?.imageUrl || "/placeholder.png",
          date: item.event?.startDate
            ? new Date(item.event.startDate).toISOString().split("T")[0]
            : "Tidak diketahui",
        }))
        : [];
      console.log(data)

      setGalleryData(data);
    } catch (err) {
      console.error("Error fetching gallery:", err);
      setGalleryData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  // 🔹 Logika filter diperbaiki
  const filteredData = (galleryData ?? []).filter((item) => {
    const matchSearch = item.title
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchDate =
      dateFilter === "all" || item.date === dateFilter;

    return matchSearch && matchDate;
  });

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = filteredData.slice(startIndex, endIndex);

  const applyFilter = () => setCurrentPage(1);

  const resetFilter = () => {
    setSearchQuery("");
    setDateFilter("all");
    setCurrentPage(1);
  };

  return {
    galleryData,
    currentData,
    totalPages,
    currentPage,
    searchQuery,
    dateFilter,
    loading,
    setSearchQuery,
    setDateFilter,
    setCurrentPage,
    applyFilter,
    resetFilter,
  };
}

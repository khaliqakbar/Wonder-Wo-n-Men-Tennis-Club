import { useCallback, useEffect, useState } from "react";
import { getAllGallery } from "@/libs/apis";

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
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
      const data: GalleryItem[] = Array.isArray(res) ? res : [];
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

  // 🔹 Logika filter
  const filteredData = (galleryData ?? []).filter((item) => {
    const matchSearch = item.title
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());

    // jika dateFilter === "all" maka tampilkan semua
    const matchDate =
      dateFilter === "all" || item.date?.startsWith(dateFilter);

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

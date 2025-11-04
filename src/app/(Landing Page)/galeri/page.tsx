"use client";

import GaleriFilters from "@/components/landing-page/galeri/galeri-filters";
import GaleriGrid from "@/components/landing-page/galeri/galeri-grid";
import GaleriPagination from "@/components/landing-page/galeri/galeri-pagination";
import { useGallery } from "@/hooks/use-gallery";

export default function GaleriPage() {
  const {
    searchQuery,
    setSearchQuery,
    dateFilter,
    setDateFilter,
    currentPage,
    setCurrentPage,
    currentData,
    totalPages,
    loading,
    applyFilter,
    resetFilter,
  } = useGallery();

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <GaleriFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        onApplyFilter={applyFilter}
        onReset={resetFilter}
      />

      {loading ? (
        <div className="text-center py-12 text-lg text-muted-foreground">
          Memuat galeri...
        </div>
      ) : currentData.length > 0 ? (
        <>
          <GaleriGrid data={currentData} />
          <GaleriPagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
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

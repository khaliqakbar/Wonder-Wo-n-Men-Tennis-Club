import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface GaleriFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  dateFilter: string; // simpan format: yyyy-mm-dd
  setDateFilter: (value: string) => void;
  onApplyFilter: () => void;
  onReset: () => void;
}

export default function GaleriFilters({
  searchQuery,
  setSearchQuery,
  dateFilter,
  setDateFilter,
  onApplyFilter,
  onReset,
}: GaleriFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* Search */}
      <div className="relative flex-1">
        <Input
          placeholder="Cari berdasarkan nama kegiatan..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-3"
        />
      </div>

      {/* Date Picker */}
      <Input
        type="date"
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
        className="w-full md:w-[280px]"
      />

      {/* Buttons */}
      <Button
        onClick={onApplyFilter}
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        Terapkan Filter
      </Button>
      <Button onClick={onReset} variant="outline">
        Reset
      </Button>
    </div>
  );
}

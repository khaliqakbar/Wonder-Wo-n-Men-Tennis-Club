import { Plus } from "lucide-react";
import Link from "next/link";
import KegiatanTableContainer from "@/components/dashboard/admin/kegiatan/kegiatan-table-container";
import { Button } from "@/components/ui/button";
import { getAllEvents } from "@/libs/apis";
import type { TEvent } from "@/libs/types";

export default async function Page() {
  const data: TEvent[] = await getAllEvents();
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-foreground">
          Daftar Kegiatan
        </h1>

        <Link href={"kegiatan/create"}>
          <Button className="mb-6 bg-green-600 hover:bg-green-700 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Kegiatan Baru
          </Button>
        </Link>

        <KegiatanTableContainer data={data} />
      </div>
    </div>
  );
}

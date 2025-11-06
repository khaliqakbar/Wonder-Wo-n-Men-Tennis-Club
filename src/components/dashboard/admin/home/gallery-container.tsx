import GalleryCard from "@/components/dashboard/admin/home/gallery-card";
import type { TEvent } from "@/libs/types";

interface GaleriContainerProps {
  data: TEvent[];
}

export default function GaleriContainer({ data }: GaleriContainerProps) {
  return (
    <section>
      <div className="flex flex-col">
        <h2 className="font-semibold text-2xl">Galeri Foto</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {data.length > 0 ? (
            data.map((item: TEvent) => (
              <GalleryCard key={item.id} item={item} />
            ))
          ) : (
            <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 col-span-full">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <p className="text-sm mt-1">Tidak ada gambar yang diunggah</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

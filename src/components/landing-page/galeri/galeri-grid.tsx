import type { GalleryItem } from "@/hooks/use-gallery";
import { GalleryCard } from "./galeri-card";

interface GaleriGridProps {
  data: GalleryItem[];
}

export default function GaleriGrid({ data }: GaleriGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {data.map((item) => (
        <GalleryCard
          key={item.id} // sekarang string, aman untuk key
          title={item.title}
          date={item.date}
          image={item.imageUrl} // sudah sesuai
        />
      ))}
    </div>
  );
}

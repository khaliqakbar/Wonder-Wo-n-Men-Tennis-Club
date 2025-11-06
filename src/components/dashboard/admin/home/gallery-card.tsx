import Image from "next/image";
import type { TEvent, TGallery } from "@/libs/types";

interface GalleryCardProps {
  item: TEvent;
}

const GalleryCard = ({ item }: GalleryCardProps) => {
  return (
    <>
      {item.galleries.map((item: TGallery) => (
        <div
          key={item.id}
          className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm"
        >
          <Image
            src={item.imageUrl}
            className="h-full w-full object-cover"
            alt={"gambar"}
            width={150}
            height={150}
            quality={100}
          />
        </div>
      ))}
    </>
  );
};

export default GalleryCard;

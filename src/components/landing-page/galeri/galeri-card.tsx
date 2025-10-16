import Image from "next/image"
import { Card } from "@/components/ui/card"

interface GalleryCardProps {
  title: string
  date: string
  image: string
}

export function GalleryCard({ title, date, image }: GalleryCardProps) {
  return (
    <Card className="group relative overflow-hidden rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={"https://placehold.co/600x400/png"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-semibold text-lg mb-1 line-clamp-2">{title}</h3>
          <p className="text-sm text-white/90">{date}</p>
        </div>
      </div>
    </Card>
  )
}

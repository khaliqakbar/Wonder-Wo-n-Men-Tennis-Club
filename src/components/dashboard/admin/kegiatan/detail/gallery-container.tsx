import Image from "next/image"

interface GalleryKegiatanContainerProps {
  data: any
}

export default function GalleryContainer({ data }: GalleryKegiatanContainerProps) {
  console.log(data)
  return (
    <section className="pt-10">
      <h2 className="text-[#333333] dark:text-white text-2xl font-bold leading-tight tracking-tight pb-4">
        Gambar Kegiatan
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data.length > 0 ? (
          data.map((item: any) => (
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
          ))
        ) : (
          // Placeholder jika tidak ada gambar
          <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 col-span-full">
            <div className="text-center text-gray-500 dark:text-gray-400">
              {/* <MaterialSymbol iconName="image" className="text-4xl" /> */}
              <p className="text-sm mt-1">
                Tidak ada gambar yang diunggah
              </p>
            </div>
          </div>
        )}

        {/* Contoh Placeholder tambahan jika Anda ingin menunjukkan Card yang kosong */}
        {data.length < 3 && data.length > 0 && (
          <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600">
            <div className="text-center text-gray-500 dark:text-gray-400">
              {/* <MaterialSymbol iconName="image" className="text-4xl" /> */}
              <p className="text-sm mt-1">Gambar Lain</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

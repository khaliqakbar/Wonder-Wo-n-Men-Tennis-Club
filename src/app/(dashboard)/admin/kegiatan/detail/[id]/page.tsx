// DetailKegiatanPage.tsx

import React from 'react';

// Anda mungkin perlu mengimpor Material Symbols CSS di root aplikasi Anda

const MaterialSymbol = ({ iconName, className = '' }: { iconName: string, className?: string }) => (
  <span 
    className={`material-symbols-outlined ${className}`} 
  >
    {iconName}
  </span>
);

const DetailKegiatanPage: React.FC = () => {
  // Data dummy (Contoh data yang akan diambil dari API di aplikasi nyata)
  const activity = {
    title: "Latihan Rutin Mingguan",
    location: "Lapangan Tenis Kampus Utama",
    startTime: "Sabtu, 28 Okt 2024, 16:00",
    endTime: "Sabtu, 28 Okt 2024, 18:00",
    description: [
      "Bergabunglah dalam sesi latihan rutin mingguan kami untuk mengasah pukulan Anda, meningkatkan kebugaran, dan bertemu dengan sesama anggota klub. Sesi ini terbuka untuk semua tingkat keahlian, dari pemula hingga pemain tingkat lanjut.",
      "Kami akan fokus pada latihan dasar, permainan ganda, dan pertandingan persahabatan untuk meningkatkan skill dan membangun kerjasama tim. Jangan lupa membawa raket sendiri dan botol minum. Sampai jumpa di lapangan!"
    ],
    images: [
      { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuaVuaFdsScxb1EQlL1E6n3iDD1oZoW5zXCLLcY74QeeKbUSC7geiuNkp2Fst-Nn7F9dm1uQYiym3PTkEIUjNNh6YWTDE8-ZGWsy6J6lCQbUxg2ZjKgKj4qKBnhFPkF5Cm-ZHl4DWTsSEhFsIk-ckb976hm0QFK_890TsCbZ2WZlveVdSEOS4tAJvQ_81Npc_j28PtwYUqNCaJQxAAwOrq3f5ZV7DtjC_8-qZnPxnW3XzjvKpiK8ugahntMoWhkfXBImOKEZjdy1PR", alt: "Pemain tenis sedang melakukan servis di lapangan outdoor." },
      { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgYzOGZDpmcOsSvSL5oQzbjmQQwQezAK59z1HsYLHaAdPJ3SUxW7BwHtK57z_VVsNAikY0djQWKKPD4GqdWgMSWsXSjsvISuJ_J2giPj-67E9_yDx6a-p0x1YRnnliIEsStp767l3Op3zTFXHHQ1qSGKM_WQ4iKo6-KCUAEF8dJxQ1AdOuhlyfbNRRfgke83K6mvGq8bQn-qAP9wOZmp_tjh37ciZPEfQXe2WUZ7IoYmWJjDDU8rOIjy2IZyfjaAm7tIhwh7YBS1R0", alt: "Dua pemain tenis berjabat tangan di atas net setelah pertandingan." },
      { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSg3eLNWPo3khP0vEu_qC_J4liXZykP6K0BpCsTh70b0QXXWqsxKM_GHgM2BNT4JQr4CeWHPVjl9rgPNfUVrOYlecIy4feunWNgxFc1daqvzgYCdlr6OkHLIofVt8iwHv5E4hMD_PjOkUccirF9y4qP8bV0EcEAvbJ-qE8QvDsx8pqM_Tjc_lDMjtupjH6WY3AUfOuZFHv6Ul818nfNG4JUHPf_slUPc0lvxmKCoFgZSEOnjw6FxHZn4AIDVd78C3UJpPhT8NJtoTU", alt: "Foto grup anggota klub tenis di lapangan." },
    ]
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#333333] dark:text-gray-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          
          <main className="flex-1 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-8">
            <div className="layout-content-container mx-auto flex max-w-4xl flex-col flex-1">
              
              
              {/* Page Heading */}
              <div className="flex flex-wrap justify-between gap-3 pb-6">
                <h1 className="text-[#333333] dark:text-white text-4xl lg:text-5xl font-bold leading-tight tracking-tighter min-w-72">
                  {activity.title}
                </h1>
              </div>
              
              {/* Description List (Mulai, Selesai, Lokasi) - Urutan dan styling diubah */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-solid border-gray-200 dark:border-gray-700">
                
                {/* Jadwal Mulai (Kolom 1 - Atas Kiri) */}
                <div className="flex flex-col gap-1 py-5 pr-4 border-b sm:border-b-0 border-solid border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">Jadwal Mulai</p>
                  <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">{activity.startTime}</p>
                </div>
                
                {/* Jadwal Selesai (Kolom 2 - Atas Kanan) */}
                <div className="flex flex-col gap-1 py-5 pl-0 sm:pl-4 border-b sm:border-b-0 sm:border-l border-solid border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">Jadwal Selesai</p>
                  <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">{activity.endTime}</p>
                </div>
                
                {/* Lokasi Kegiatan (Baris Penuh - Bawah) */}
                <div className="flex flex-col gap-1 border-t border-solid border-gray-200 dark:border-gray-700 py-5 pr-4 col-span-1 sm:col-span-2">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">Lokasi Kegiatan</p>
                  <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">{activity.location}</p>
                </div>
              </div>
              
              {/* Section: Deskripsi */}
              <div className="pt-10">
                <h2 className="text-[#333333] dark:text-white text-2xl font-bold leading-tight tracking-tight pb-3">Deskripsi Kegiatan</h2>
                <div className="text-[#333333] dark:text-gray-300 text-base font-normal leading-relaxed space-y-4">
                  {activity.description.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
              
              {/* Section: Gambar Kegiatan (Galeri Card) */}
              <div className="pt-10">
                <h2 className="text-[#333333] dark:text-white text-2xl font-bold leading-tight tracking-tight pb-4">Gambar Kegiatan</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  
                  {activity.images.length > 0 ? (
                    activity.images.map((image, index) => (
                      <div key={index} className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm">
                        {/* Menambahkan penekanan pada tag img bahwa ini disengaja */}
                        <img 
                          alt={image.alt} 
                          className="h-full w-full object-cover" 
                          src={image.url}
                        />
                      </div>
                    ))
                  ) : (
                    // Placeholder jika tidak ada gambar
                    <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 col-span-full">
                      <div className="text-center text-gray-500 dark:text-gray-400">
                        <MaterialSymbol iconName="image" className="text-4xl" />
                        <p className="text-sm mt-1">Tidak ada gambar yang diunggah</p>
                      </div>
                    </div>
                  )}

                  {/* Contoh Placeholder tambahan jika Anda ingin menunjukkan Card yang kosong */}
                  {activity.images.length < 3 && activity.images.length > 0 && (
                    <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600">
                      <div className="text-center text-gray-500 dark:text-gray-400">
                        <MaterialSymbol iconName="image" className="text-4xl" />
                        <p className="text-sm mt-1">Gambar Lain</p>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DetailKegiatanPage;

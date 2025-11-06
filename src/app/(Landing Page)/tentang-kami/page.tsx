import { Building, PersonStanding, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const about = [
  {
    icon: <Building className="w-5 h-5" />, // Tambahkan ukuran ikon
    title: "Pelatihan Profesional",
    desc: "Dapatkan bimbingan dari pelatih berpengalaman untuk mengasah teknik dan strategi permainan Anda.",
  },
  {
    icon: <PersonStanding className="w-5 h-5" />, // Tambahkan ukuran ikon
    title: "Komunitas Solid",
    desc: "Temukan teman baru, partner sparring, dan jaringan pertemanan yang kuat di dalam dan di luar lapangan.",
  },
  {
    icon: <Trophy className="w-5 h-5" />, // Tambahkan ukuran ikon
    title: "Turnamen & Acara",
    desc: "Uji kemampuan Anda dalam berbagai kompetisi internal dan acara sosial yang kami selenggarakan secara rutin.",
  },
];

export default function Page() {
  const PRIMARY_COLOR = "text-[#4CAF50]";
  const LIGHT_BG = "bg-gray-50";
  const FEATURE_BG = "bg-gray-100/50";
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col">
      {/* Hero Section (Dibiarkan tidak berubah) */}
      <section
        className="flex flex-col justify-center items-center text-center bg-cover bg-no-repeat min-h-[600px] px-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 33, 17, 0.5) 0%, rgba(17, 33, 17, 0.8) 100%), url('/tentangkami12.jpg')",
        }}
      >
        <div className="text-white space-y-6 max-w-2xl">
          <h1
            className="text-6xl md:text-7x2 font-extrabold leading-tight"
            style={{
              textShadow:
                "0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.3)",
            }}
          >
            Wonder Wo 'N Man Tennis Club
          </h1>
          <h2
            className="text-gray-200 text-lg md:text-xl leading-relaxed"
            style={{
              textShadow:
                "0 0 6px rgba(255,255,255,0.2), 0 0 10px rgba(0,0,0,0.5)",
            }}
          >
            Komunitas tenis yang berdedikasi untuk menghadirkan semangat olahraga,
            persahabatan, dan prestasi dalam satu tempat. Kami percaya bahwa tenis
            bukan hanya tentang permainan — tetapi juga tentang membangun komunitas
            yang saling mendukung dan berkembang bersama.
          </h2>
        </div>
      </section>

      {/* Bagian Tentang Kami (Diubah agar mirip gambar) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1a2c1a] flex-1">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Tentang Kami
          </h2>
          <div className="grid md:grid-cols-2 gap-4 items-stretch">
            {/* Card Misi Kami (Kiri) */}
            <div
              className={`p-8 rounded-xl shadow-lg ${LIGHT_BG} dark:bg-gray-800`}
              // Menggunakan 'items-stretch' pada grid agar kedua card sama tingginya
            >
              <h3 className={`text-2xl font-bold ${PRIMARY_COLOR} mb-4`}>
                Misi Kami
              </h3>
              {/* DESKRIPSI BARU SUDAH DITEMPATKAN DI SINI */}
              <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
                Tempat di mana Semangat, gaya hidup sehat, dan keseruan tenis bertemu! 
                Bergabunglah dengan Wonder Wo 'N Man Tennis Club untuk menikmati tenis di fasilitas 
                modern bersama komunitas yang hangat dan penuh energi. 🌟
              </p>
            </div>

            {/* Card Keunggulan (Kanan) - Berisi 3 item */}
            <div className="space-y-4">
              {about.map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className={`flex items-start gap-4 p-4 rounded-xl shadow-md ${FEATURE_BG} dark:bg-gray-700/50`}
                >
                  <div className={`text-primary ${PRIMARY_COLOR}`}>
                    {icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {title}
                    </h4>
                    <p className="mt-1 text-gray-600 dark:text-gray-400 text-sm">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tombol Aksi (Diatur di luar section agar berada di bawah konten card) */}
      <div className="flex flex-wrap gap-4 justify-center py-10 px-4">
        {/* Tombol Jadwal Kegiatan (Gaya Utama/Hijau) */}
        <Button 
          style={{ backgroundColor: '#4CAF50', color: 'white' }} 
          className="items-center justify-center rounded-lg h-12 px-5 transition-all duration-300 transform hover:scale-105 shadow-md"
        >
          Jadwal Kegiatan
        </Button>
        {/* Tombol Galeri Kegiatan (Gaya Sekunder/Putih Ber-border) */}
        <Button
          variant={"outline"}
          style={{ borderColor: '#4CAF50', color: '#4CAF50', borderWidth: '2px' }}
          className="flex items-center justify-center rounded-lg h-12 px-5 font-bold transition-all duration-300 transform hover:scale-105 bg-white"
        >
          Galeri Kegiatan
        </Button>
      </div>
    </div>
  );
}

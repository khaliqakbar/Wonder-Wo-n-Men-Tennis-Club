import { Button } from "@/components/ui/button";
import { Users, Trophy, HeartHandshake } from "lucide-react";
import Link from "next/link";

const about = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Komunitas Aktif",
    desc: "Bergabunglah dengan komunitas Tennis yang suportif dan aktif di berbagai kegiatan sosial serta latihan bersama.",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Prestasi & Kompetisi",
    desc: "Kami rutin mengadakan turnamen internal dan eksternal untuk mengasah kemampuan serta semangat kompetisi.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Semangat Kebersamaan",
    desc: "Wonder Wo 'n Men Tennis Club dibangun atas dasar kebersamaan dan semangat saling mendukung antar anggota.",
  },
];

export default function Page() {
  const PRIMARY_COLOR_CLASS = "text-green-600";
  const PRIMARY_BG_CLASS = "bg-green-600";
  const LIGHT_BG = "bg-gray-50";
  const FEATURE_BG = "bg-gray-100/50";

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col">
      {/* 1️⃣ Hero Section 🎾 */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center py-24 text-center text-white bg-cover bg-no-repeat px-6"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url("/tentangkami12.jpg")',
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            Tentang <span className="text-yellow-400">Wonder Wo 'N Men</span>{" "}
            Tennis Club
          </h1>
          <p className="mt-6 text-lg font-light leading-relaxed sm:text-xl md:text-2xl text-gray-200">
            <strong>Datang Main Senang</strong> salah satu program kegiatan Wonder Wo 'n Men Tennis Club yang agenda kegiatannya adalah full play atau full permainan. 
            Namun disediakan juga pelatih bagi yang memerlukan drill dan coaching untuk mengasah keterampilan bagi yang memerlukan, 
            dengan catatan datang lebih awal. 
          </p>
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      {/* 2️⃣ Filosofi Kami Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1a2c1a] flex-1">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {/* Misi Kami */}
            <div
              className={`p-8 rounded-xl shadow-lg ${LIGHT_BG} dark:bg-gray-800 h-full flex flex-col justify-between`}
            >
              <h3 className={`text-2xl font-bold ${PRIMARY_COLOR_CLASS} mb-4`}>
                Misi Kami
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed flex-1">
                Tempat di mana{" "}
                <span className="font-semibold text-green-700 dark:text-green-400">
                  semangat
                </span>
                , gaya hidup sehat, dan{" "}
                <span className="italic">keseruan Tennis</span> bertemu!
                Bergabunglah dengan{" "}
                <strong>Wonder Wo 'n Men Tennis Club</strong> untuk menikmati tenis
                di fasilitas modern bersama komunitas yang hangat dan penuh energi. 🌟
              </p>

              <div className="mt-6">
                <h4 className={`text-2xl font-bold ${PRIMARY_COLOR_CLASS} mb-2`}>
                  Motto Kami
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  Kemenangan bukan menjadi tujuan, tetapi menjaga kesehatan dan
                  silaturahmi yang utama. 💪🎾
                </p>
              </div>
            </div>

            {/* Keunggulan */}
            <div className="space-y-4">
              {about.map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className={`flex items-start gap-4 p-4 rounded-xl shadow-md ${FEATURE_BG} dark:bg-gray-700/50`}
                >
                  <div className={`text-primary ${PRIMARY_COLOR_CLASS}`}>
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

      {/* 3️⃣ Tombol Aksi */}
      <div className="flex flex-wrap gap-4 justify-center py-10 px-4">
        {/* Jadwal Kegiatan */}
        <Link href="/kegiatan">
          <Button
            className={`items-center justify-center rounded-lg h-12 px-5 transition-all duration-300 transform hover:scale-105 shadow-lg ${PRIMARY_BG_CLASS} text-white hover:bg-green-700 font-bold`}
          >
            Jadwal Kegiatan
          </Button>
        </Link>

        {/* Galeri */}
        <Link href="/galeri">
          <Button
            variant="outline"
            className="flex items-center justify-center rounded-lg h-12 px-5 font-bold transition-all duration-300 transform hover:scale-105 bg-white border-2 border-green-600 text-green-600 hover:bg-green-50/50"
          >
            Galeri Kegiatan
          </Button>
        </Link>
      </div>
    </div>
  );
}

import { Instagram, Mail, MapPin, PhoneCall, Globe } from "lucide-react";
import Link from "next/link";

const PRIMARY_COLOR_CLASS = "text-green-600";
const PRIMARY_BG_CLASS = "bg-green-600";
const HOVER_BG_CLASS = "hover:bg-green-700";
const LIGHT_BG = "bg-gray-50";
const DARK_BG = "dark:bg-[#1a2c1a]";

      export default function Page() {
  return (
    <div className={`bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col`}>
      {/* 🎾 Hero Section */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center text-center bg-cover bg-no-repeat px-6"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url("/kontak11.jpg")',
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-white text-center">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl leading-tight">
            Hubungi Kami
          </h1>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-yellow-400 mt-2">
            Wonder Wo 'n Men
          </h2>
          <p className="mt-6 text-lg font-light leading-relaxed sm:text-xl md:text-2xl text-gray-200">
            Punya pertanyaan tentang pendaftaran, jadwal latihan, atau
            acara tenis ? Jangan ragu untuk menghubungi kami melalui
            formulir atau kontak di bawah ini. Tim kami siap membantu Anda 💬
          </p>
        </div>
      </section>

      {/* 📞 Section Kontak */}
      <section className={`py-20 px-6 ${LIGHT_BG} ${DARK_BG} flex-1`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
          {/* 🧭 Kiri - Detail Klub */}
          <div className="flex flex-col space-y-8">
            <div
              className={`p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 ${LIGHT_BG} dark:bg-gray-800 h-full flex flex-col justify-between`}
            >
              <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3 text-center md:text-left">
                Detail Klub
              </h3>

              <ul className="space-y-6 text-gray-700 dark:text-gray-300 flex-1 text-base leading-relaxed">
                <li className="flex items-start gap-4">
                  <MapPin className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR_CLASS}`} />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">Alamat Klub</p>
                    <p className="text-sm md:text-base">
                      Sekretariat Klub Tenis, Gedung Pusat Kegiatan Mahasiswa Lt. 2,
                      Universitas Maju Jaya, Jakarta Selatan.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <PhoneCall className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR_CLASS}`} />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">
                      WhatsApp (Fast Response)
                    </p>
                    <p className="text-sm md:text-base">+62 812 3456 7890</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR_CLASS}`} />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">Email Resmi</p>
                    <p className="text-sm md:text-base">kontak@teniskampus.ac.id</p>
                  </div>
                </li>
              </ul>

              {/* 🌐 Sosial Media */}
              <div className="mt-10 border-t border-gray-200 dark:border-gray-700 pt-6 text-center md:text-left">
                <h4 className="font-bold mb-4 text-gray-800 dark:text-white text-lg">
                  Ikuti Kami di Media Sosial!
                </h4>
                <div className="flex justify-center md:justify-start space-x-4">
                  <Link
                    href="#"
                    className={`size-12 rounded-full flex items-center justify-center ${PRIMARY_COLOR_CLASS} bg-green-100/50 dark:bg-green-900/50 transition duration-300 transform hover:scale-110`}
                  >
                    <Instagram className="w-6 h-6" />
                  </Link>
                  <Link
                    href="#"
                    className={`size-12 rounded-full flex items-center justify-center ${PRIMARY_COLOR_CLASS} bg-green-100/50 dark:bg-green-900/50 transition duration-300 transform hover:scale-110`}
                  >
                    <Globe className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 📝 Kanan - Formulir Pesan */}
          <div
            className={`p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 ${LIGHT_BG} dark:bg-gray-800 h-full flex flex-col justify-between`}
          >
            <h3 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3 text-center md:text-left">
              Kirim Pesan Langsung
            </h3>

            <form className="space-y-5 flex-1 flex flex-col justify-between">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <input
                type="text"
                placeholder="Subjek: Pertanyaan Pendaftaran"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <textarea
                placeholder="Tulis pesan Anda di sini..."
                rows={6}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              ></textarea>

              <button
                type="submit"
                className={`w-full ${PRIMARY_BG_CLASS} ${HOVER_BG_CLASS} text-white font-bold py-3 rounded-lg transition shadow-md hover:shadow-lg`}
              >
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

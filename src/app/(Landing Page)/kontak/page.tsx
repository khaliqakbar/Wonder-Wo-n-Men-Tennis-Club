import { Instagram, Mail, MapPin, PhoneCall, Globe } from "lucide-react";
import Link from "next/link";

const PRIMARY_COLOR = "text-green-600";
const PRIMARY_BG = "bg-green-600";
const HOVER_BG = "hover:bg-green-700";

export default function Page() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-display min-h-screen flex flex-col">
      {/* Hero Section - min-h diubah dari 400px menjadi 500px */}
      <section
        className="flex flex-col justify-center items-center text-center bg-cover bg-no-repeat min-h-[500px] px-6" // NILAI INI DIUBAH
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 33, 17, 0.5) 0%, rgba(17, 33, 17, 0.8) 100%), url('/kontak11.jpg')",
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
            Hubungi Kami
          </h1>
          <h2 className="text-gray-200 text-lg leading-relaxed">
            Punya pertanyaan tentang pendaftaran, jadwal latihan, atau acara? 
            Jangan ragu untuk menghubungi kami melalui formulir atau kontak di bawah ini. 
            Tim kami siap membantu Anda!
          </h2>
        </div>
      </section>

      {/* Kontak Section - Dibiarkan tidak berubah */}
      <section className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
          
          {/* Kolom Kiri: Detail Klub & Sosial Media */}
          <div className="flex flex-col space-y-8">
            {/* Kartu Detail Kontak Utama */}
            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 border border-gray-100 dark:border-gray-700 h-full">
              <h3 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white border-b pb-3">Detail Klub</h3>
              
              <ul className="space-y-6 text-gray-700 dark:text-gray-300">
                {/* Alamat */}
                <li className="flex items-start gap-4">
                    <MapPin className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR}`} />
                    <div>
                        <p className="font-bold text-gray-900 dark:text-white">Alamat Klub</p>
                        <p className="text-sm">
                            Sekretariat Klub Tenis, Gd. Pusat Kegiatan Mahasiswa Lt. 2,
                            Universitas Maju Jaya, Jakarta.
                        </p>
                    </div>
                </li>
                
                {/* WhatsApp */}
                <li className="flex items-start gap-4">
                    <PhoneCall className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR}`} />
                    <div>
                        <p className="font-bold text-gray-900 dark:text-white">WhatsApp (Fast Response)</p>
                        <p className="text-sm">+62 812 3456 7890</p>
                    </div>
                </li>
                
                {/* Email */}
                <li className="flex items-start gap-4">
                    <Mail className={`w-6 h-6 flex-shrink-0 ${PRIMARY_COLOR}`} />
                    <div>
                        <p className="font-bold text-gray-900 dark:text-white">Email Resmi</p>
                        <p className="text-sm">kontak@teniskampus.ac.id</p>
                    </div>
                </li>
              </ul>
            </div>

            {/* Kartu Sosial Media */}
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h4 className="font-bold mb-4 text-gray-800 dark:text-white">
                Ikuti Kami di Media Sosial!
              </h4>
              <div className="flex space-x-4">
                <Link 
                    href="#" 
                    className={`size-12 rounded-full flex items-center justify-center ${PRIMARY_COLOR} bg-green-100/50 dark:bg-green-900/50 transition duration-300 transform hover:scale-110`}
                >
                    <Instagram className="w-6 h-6" />
                </Link>
                <Link 
                    href="#" 
                    className={`size-12 rounded-full flex items-center justify-center ${PRIMARY_COLOR} bg-green-100/50 dark:bg-green-900/50 transition duration-300 transform hover:scale-110`}
                >
                    <Globe className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>


          {/* Kolom Kanan: Formulir Kontak */}
          <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 flex flex-col w-full border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white border-b pb-3">
              Kirim Pesan Langsung
            </h3>
            <form className="space-y-5 w-full">
              {/* Nama dan Email dalam satu baris */}
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <input
                type="text"
                placeholder="Subjek: Pertanyaan Pendaftaran"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-base bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <textarea
                placeholder="Tulis pesan Anda di sini..."
                rows={5}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3.5 text-base bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
              <button
                type="submit"
                className={`w-full ${PRIMARY_BG} ${HOVER_BG} text-white font-semibold py-3 rounded-lg transition shadow-md`}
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

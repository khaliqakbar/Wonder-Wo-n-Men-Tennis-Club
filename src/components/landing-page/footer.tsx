import Link from "next/link";
import { MapPin, Phone, MessageSquare } from "lucide-react";

const footerLinks = [
  {
    title: "Navigasi Cepat",
    links: [
      { name: "Beranda", href: "/" },
      { name: "Kegiatan", href: "/kegiatan" },
      { name: "Turnamen", href: "/turnamen"},
      { name: "Tentang Kami", href: "/tentang-kami" },
      { name: "Galeri", href: "/galeri" },
      { name: "Kontak", href: "/kontak"},
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-t border-slate-200 dark:border-gray-800 shadow-inner">
      <div className="container mx-auto px-6 py-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-10">
          
          {/* Kolom A: Logo */}
          <div className="space-y-3">
            <h3 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-lime-500 dark:from-yellow-500 dark:to-green-400 bg-clip-text text-transparent">
              Wonder Wo 'n Men
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Komunitas yang memberdayakan dan berkomitmen pada semangat serta inklusivitas.
            </p>
            <Link
              href="/kontak"
              className="inline-flex items-center text-green-700 dark:text-yellow-500 hover:scale-105 hover:text-green-800 dark:hover:text-yellow-400 font-semibold transition-all duration-300"
            >
              <MessageSquare size={18} className="mr-2" />
              Hubungi Kami Sekarang
            </Link>
          </div>

          {/* Kolom B: Navigasi */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-gray-700 pb-2">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-600 dark:text-slate-400 hover:text-green-600 dark:hover:text-yellow-500 transition duration-200 text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-green-500 dark:bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Kolom C: Lokasi */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-gray-700 pb-2">
              Lokasi Kami
            </h4>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-start">
                <MapPin
                  size={18}
                  className="mr-2 mt-0.5 text-green-600 dark:text-yellow-500"
                />
                <p>Lapangan Tenis Pemda Cimahi</p>
              </div>
              <div className="flex items-center">
                <Phone
                  size={18}
                  className="mr-2 text-green-600 dark:text-yellow-500"
                />
                <p>(+62) 812-3456-7890</p>
              </div>
              <p className="pt-2 font-medium text-slate-700 dark:text-slate-300">
                Jadwal: <span className="text-green-600 dark:text-yellow-400 font-semibold">Selasa</span> 06.00–13.00 WIB
              </p>
            </div>
          </div>

          {/* Kolom D: Map */}
          <div className="h-[220px] md:h-[250px] lg:h-[220px] rounded-xl overflow-hidden shadow-lg border border-slate-200 dark:border-gray-700 hover:scale-[1.01] transition-transform duration-500">
            <iframe
              title="Lokasi Lapangan Tenis Pemda Cimahi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8854782862184!2d107.54064957585323!3d-6.906508993091613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e423e52b9a39%3A0x2b6dc48b4020c7b0!2sLapangan%20Tenis%20Pemda%20Cimahi!5e0!3m2!1sid!2sid!4v1731061587927!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Sub-footer */}
      <div className="border-t border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 py-4">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm text-slate-600 dark:text-slate-400 gap-2">
          <p>
            © {currentYear}{" "}
            <span className="font-semibold text-green-700 dark:text-yellow-500">
              Wonder Wo 'n Men
            </span>
            . Hak Cipta Dilindungi.
          </p>
          <p className="italic">Dibuat dengan semangat kebersamaan 🎾</p>
        </div>
      </div>
    </footer>
  );
}

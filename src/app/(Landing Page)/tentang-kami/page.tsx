import { Button } from "@/components/ui/button";

// app/page.tsx
const about = [
  {
    icon: "school",
    title: "Pelatihan Profesional",
    desc: "Dapatkan bimbingan dari pelatih berpengalaman untuk mengasah teknik dan strategi permainan Anda.",
  },
  {
    icon: "groups",
    title: "Komunitas Solid",
    desc: "Temukan teman baru, partner sparring, dan jaringan pertemanan yang kuat di dalam dan di luar lapangan.",
  },
  {
    icon: "emoji_events",
    title: "Turnamen & Acara",
    desc: "Uji kemampuan Anda dalam berbagai kompetisi internal dan acara sosial yang kami selenggarakan secara rutin.",
  },
]

export default function Page() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="@container flex flex-col justify-center items-center text-center bg-cover bg-no-repeat min-h-[480px] px-4"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 33, 17, 0.5) 0%, rgba(17, 33, 17, 0.8) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9puHDEW-k7QDtB8AOBkDoCErgrzYQ9QhjY8KUggANDTOwbMCA6SeE8f87Cy-BtOH8lcOAjUB_WPGyFzAm7IVPaLs_DQ-KAR_KqnuZ1r8fj25zRoTAN4pjqxLNvmLzJsMYbNw9NRjL8oplbsVJA8YeVvuVePDtoTT0m7N2tWIR21U2zxQOXxaYrXOEmvVm0uupUlzrBbENIL__UuW8-ULgolbnw1cdzOdxsTBBslDTv0Eetq1nwD207VQTACSmTan5Jpv_hAELuROF')",
        }}
      >
        <div className="max-w-2xl text-white space-y-2">
          <h1 className="text-4xl font-black leading-tight @[480px]:text-5xl">
            Selamat Datang di Klub Tenis Kampus
          </h1>
          <h2 className="text-gray-200 text-sm @[480px]:text-base">
            Bergabunglah dengan komunitas tenis kami yang dinamis dan tingkatkan permainan Anda.
            Terbuka untuk semua level keahlian!
          </h2>
        </div>
      </section>

      {/* Tentang Kami */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1a2c1a] flex-1">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Tentang Kami
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Misi Kami</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Kami adalah komunitas mahasiswa pecinta tenis yang bersemangat untuk berbagi,
                belajar, dan berkompetisi bersama. Misi kami adalah menciptakan lingkungan yang
                mendukung bagi para pemain dari semua tingkatan, dari pemula hingga ahli.
              </p>
            </div>
            <div className="space-y-6">
              {about.map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 text-primary">
                    <span className="material-symbols-outlined">{icon}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h4>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tombol Aksi */}
      <div className="flex flex-wrap gap-4 justify-center py-10 px-4">
        <Button className="flex min-w-[140px] max-w-[480px] items-center justify-center rounded-lg h-12 px-5 bg-primary text-[#0e1b0e] text-base font-bold hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105">
          Jadwal Kegiatan
        </Button>
        <Button className="flex min-w-[140px] max-w-[480px] items-center justify-center rounded-lg h-12 px-5 bg-[#e7f3e7] dark:bg-primary/20 text-[#0e1b0e] dark:text-white text-base font-bold hover:bg-opacity-80 dark:hover:bg-primary/30 transition-all duration-300 transform hover:scale-105">
          Galeri Kegiatan
        </Button>
      </div>
    </div>
  );
}

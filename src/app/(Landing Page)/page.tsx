import {
  Trophy,
  Users,
  HeartHandshake,
} from "lucide-react";
import EventCard from "@/components/landing-page/home/event-card";
import FeatureCard from "@/components/landing-page/home/feature-card";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Turnamen Musim Panas 🏆",
    description:
      "Saksikan pertandingan seru dan dukung pemain favorit Anda di turnamen musim panas kami yang bergengsi.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzC8GGHjURGX4hWFoQ8HW0B9gQ4UB18LRL_YvJGnGQ2NhuvaERX2uf6m_J-VShYLBy5-vKswIDcblkHdQ8HoLpYzHFMq3EFJkdal6q0gVuLne73ujXk_I1iQANTz1gLWyIOBctfn8HdMgOBY0JZNCFf_y4pL1XKYx9uYUel_b4uu09dcIu0MKoTzj_UfLJvRRFnZ-glQVhqHSBIhM2Q4I_3R99yxSJhPWkoky2mH82VccCmuW8ZGi_-GZmmiIdvrY_1JJsi8HdVn-a",
  },
  {
    title: "Pelatihan Intensif 🔥",
    description:
      "Tingkatkan keterampilan Anda secara drastis dengan pelatihan intensif bersama pelatih profesional bersertifikat.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASBp1KXetGsPZlJ3N3NJr8q9ZoCF4rd1OQkgVovF77eVa2k0GYzsWnxR8hWAg3K2zegOl7RPzZFuLM9vKLjgou2YoXgCRf7CMluim15AIhSOHVTHFkXULU8C_Wa6zIcxv956ot5WR5Soubad9jGotSgbiPw2wpb8Ad1mUQQpLTJY2SlMXVsiquFomm254cv1DCSEqyYvs_kncU_UZauV_gHG2Kym4q8JNfOwuVGB8wzu5IRSuHFyItPoacr5e141B2q5XJYsow36CZ",
  },
  {
    title: "Malam Sosial Tenis 🎉",
    description:
      "Nikmati malam yang menyenangkan, bermain tenis santai, dan bersosialisasi dengan anggota klub lainnya.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzZrFKTtR1VZHUUqpp8pHZVmlJXqaU7qGWHl1E89LciZRTwb_eemXZdnOcHMiMyUubejsDSYrg466Z6DTyXbfu5raYCjQUOg9aC6c6dlNlw0I5COlZFT_gohVBZkBZWV5zb5YSWZhXk-z07ee2j0lj35GfQP84XD6t1MmD8miFoRlotEWlXeTL5kMY2-vPEBRQ4omenpkoiwt8vlU7GCsO7Jk1a5Mr47rPgujHDLhu3HEN4WjZP4EeoXs6d3c5Uayvh56aMFj2SoUZ",
  },
];

export default function Home() {
  return (
    <main>
      {/* 1. Hero Section (Banner Utama) 🎾 */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center py-24 text-center text-white"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkquaFEUXxusSF6Ghct5VFcaJz9hDPXI-0cXojaB7l0xQEdXv4UZOGS4VMP6czpsEnAUSrtgIrfwbn76S_aPGAziWU0QI1wjT2-x1C7SsQGGY5onWpamLbQ2-WlVHvP2rqVzfJhpGvXv2QTfx_tO--wfQi8jmf3U5ZcM7Y39-438rHMmvm_GrVNBArY-iEO902dcDb3fOq06rU69pPkn_krfQhjlxNvN3ghB5vNzINsbpm6-EA7MrqMH4a8hkP01WmcIpXMjuyt6F5")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            Selamat Datang di{" "}
            <span className="text-yellow-400">Wonder Wo 'N Man</span> Tennis Club
          </h1>
          <p className="mt-6 text-lg font-light leading-relaxed sm:text-xl md:text-2xl">
            Tempat di mana semangat, gaya hidup sehat, dan keseruan tenis
            bertemu! Bergabunglah dengan kami dan nikmati fasilitas modern,
            pelatih ahli, serta komunitas yang suportif.
            <span className="ml-2 text-yellow-400">🌟</span>
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button className="rounded-full bg-green-600 hover:bg-green-700 px-8 py-3 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02]">
              Bergabung Sekarang
            </Button>
          </div>
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      {/* 2. Keunggulan Klub 🥇 */}
      <section className="bg-gray-50 py-16 dark:bg-slate-800/50 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Mengapa Memilih Kami?
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-400">
              Wonder Wo 'N Man Tennis Club menghadirkan pengalaman tenis terbaik
              dengan fokus pada tiga pilar utama.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
            <FeatureCard
              icon={<Users className="h-10 w-10 text-primary-500" />}
              title="Lapangan Tenis Modern"
              description="Nikmati permainan di lapangan berstandar internasional dengan permukaan berkualitas tinggi dan pencahayaan LED yang optimal."
            />
            <FeatureCard
              icon={<Trophy className="h-10 w-10 text-primary-500" />}
              title="Pelatih Profesional"
              description="Akses ke pelatih bersertifikat dengan pengalaman luas, siap membantu Anda meraih potensi maksimal."
            />
            <FeatureCard
              icon={<HeartHandshake className="h-10 w-10 text-primary-500" />}
              title="Komunitas yang Aktif"
              description="Bergabunglah dengan keluarga tenis yang ramah dan berpartisipasi dalam kegiatan sosial mingguan serta turnamen internal."
            />
          </div>
        </div>
      </section>

      <hr className="my-0 border-gray-200" />

      {/* 3. Sorotan Kegiatan Terbaru 📅 */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Sorotan Kegiatan Terbaru
          </h2>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.title}
                {...event}
              />
            ))}
          </div>
        </div>
      </section>

      <hr className="my-0 border-gray-200" />

      {/* 4. Call-to-Action 🚀 */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Siap Meningkatkan Permainan anda?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400">
            Jangan tunda lagi! Bergabunglah dengan Wonder Wo 'N Man Tennis Club
            hari ini dan mulailah perjalanan tenis anda bersama komunitas juara.
          </p>
          <Button className="mt-8 rounded-full bg-green-600 hover:bg-green-700 px-12 py-4 text-xl font-bold text-white transition-all duration-300 hover:scale-105 shadow-lg">
            Bergabung Sekarang
          </Button>
        </div>
      </section>
    </main>
  );
}

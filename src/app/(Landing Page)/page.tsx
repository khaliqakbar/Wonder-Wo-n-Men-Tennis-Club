import { Award, HeartHandshake, Users } from "lucide-react";
import EventCard from "@/components/landing-page/home/event-card";
import FeatureCard from "@/components/landing-page/home/feature-card";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Turnamen Musim Panas",
    description:
      "Saksikan pertandingan seru dan dukung pemain favorit Anda di turnamen musim panas kami.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzC8GGHjURGX4hWFoQ8HW0B9gQ4UB18LRL_YvJGnGQ2NhuvaERX2uf6m_J-VShYLBy5-vKswIDcblkHdQ8HoLpYzHFMq3EFJkdal6q0gVuLne73ujXk_I1iQANTz1gLWyIOBctfn8HdMgOBY0JZNCFf_y4pL1XKYx9uYUel_b4uu09dcIu0MKoTzj_UfLJvRRFnZ-glQVhqHSBIhM2Q4I_3R99yxSJhPWkoky2mH82VccCmuW8ZGi_-GZmmiIdvrY_1JJsi8HdVn-a",
  },
  {
    title: "Pelatihan Intensif",
    description:
      "Tingkatkan keterampilan Anda dengan pelatihan intensif bersama pelatih profesional.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASBp1KXetGsPZlJ3N3NJr8q9ZoCF4rd1OQkgVovF77eVa2k0GYzsWnxR8hWAg3K2zegOl7RPzZFuLM9vKLjgou2YoXgCRf7CMluim15AIhSOHVTHFkXULU8C_Wa6zIcxv956ot5WR5Soubad9jGotSgbiPw2wpb8Ad1mUQQpLTJY2SlMXVsiquFomm254cv1DCSEqyYvs_kncU_UZauV_gHG2Kym4q8JNfOwuVGB8wzu5IRSuHFyItPoacr5e141B2q5XJYsow36CZ",
  },
  {
    title: "Malam Sosial Tenis",
    description:
      "Nikmati malam yang menyenangkan dengan anggota klub lainnya, bermain tenis santai, dan bersosialisasi.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzZrFKTtR1VZHUUqpp8pHZVmlJXqaU7qGWHl1E89LciZRTwb_eemXZdnOcHMiMyUubejsDSYrg466Z6DTyXbfu5raYCjQUOg9aC6c6dlNlw0I5COlZFT_gohVBZkBZWV5zb5YSWZhXk-z07ee2j0lj35GfQP84XD6t1MmD8miFoRlotEWlXeTL5kMY2-vPEBRQ4omenpkoiwt8vlU7GCsO7Jk1a5Mr47rPgujHDLhu3HEN4WjZP4EeoXs6d3c5Uayvh56aMFj2SoUZ",
  },
];

export default function Home() {
  return (
    <main>
      <section
        className="relative flex min-h-[60vh] items-center justify-center py-20 text-center text-white"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkquaFEUXxusSF6Ghct5VFcaJz9hDPXI-0cXojaB7l0xQEdXv4UZOGS4VMP6czpsEnAUSrtgIrfwbn76S_aPGAziWU0QI1wjT2-x1C7SsQGGY5onWpamLbQ2-WlVHvP2rqVzfJhpGvXv2QTfx_tO--wfQi8jmf3U5ZcM7Y39-438rHMmvm_GrVNBArY-iEO902dcDb3fOq06rU69pPkn_krfQhjlxNvN3ghB5vNzINsbpm6-EA7MrqMH4a8hkP01WmcIpXMjuyt6F5")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl">
            Selamat Datang di Ace Tennis Club
          </h1>
          <p className="mt-4 text-base font-light leading-relaxed sm:text-lg">
            Klub tenis terkemuka dengan fasilitas modern dan komunitas yang
            bersemangat. Bergabunglah dengan kami untuk meningkatkan permainan
            Anda dan menikmati tenis dalam suasana yang bersahabat.
          </p>
          <Button className="mt-8 rounded-lg bg-primary px-6 py-3 text-base font-bold text-white transition-transform hover:scale-105">
            Bergabung Sekarang
          </Button>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Sorotan Kegiatan Terbaru
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.title} {...event} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 dark:bg-slate-800/50 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Bagian Judul */}
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Mengapa Memilih Ace Tennis Club?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
              Fasilitas Kelas Dunia, Pelatihan Profesional, dan Komunitas yang
              Aktif
            </p>
            <p className="mt-2 max-w-3xl mx-auto text-base text-slate-600 dark:text-slate-400">
              Ace Tennis Club menawarkan fasilitas lapangan tenis modern,
              pelatih berpengalaman, dan komunitas yang aktif untuk mendukung
              perkembangan tenis Anda.
            </p>
            <Button className="mt-8 rounded-lg border border-primary bg-transparent px-6 py-3 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-white">
              Lihat Fasilitas Kami
            </Button>
          </div>

          {/* Bagian Fitur */}
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Lapangan Tenis Modern"
              description="Lapangan tenis dengan permukaan berkualitas tinggi dan pencahayaan yang baik."
            />
            <FeatureCard
              icon={<Award className="h-8 w-8" />}
              title="Pelatih Profesional"
              description="Pelatih bersertifikat dengan pengalaman luas dalam melatih berbagai tingkat pemain."
            />
            <FeatureCard
              icon={<HeartHandshake className="h-8 w-8" />}
              title="Komunitas yang Aktif"
              description="Komunitas yang ramah dan suportif dengan berbagai kegiatan sosial dan turnamen."
            />
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Siap Meningkatkan Permainan Anda?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-slate-600 dark:text-slate-400">
            Bergabunglah dengan Ace Tennis Club hari ini dan mulailah perjalanan
            tenis Anda bersama kami.
          </p>
          <Button className="mt-8 rounded-lg bg-primary px-8 py-3 text-base font-bold text-white transition-transform hover:scale-105">
            Bergabung Sekarang
          </Button>
        </div>
      </section>
    </main>
  );
}

import React from "react";
import { Calendar, Trophy, MapPin, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <main className="font-sans text-gray-800 dark:text-gray-100">
      {/* 🎾 1. Hero Section */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center py-24 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url('/internal.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Turnamen Internal{" "}
            <span className="text-yellow-400">Wonder Wo 'n Men</span>
          </h1>
          <p className="mt-6 text-lg font-light leading-relaxed sm:text-xl md:text-2xl">
            Pertandingan persahabatan antar anggota klub sebagai ajang untuk
            menunjukkan semangat sportivitas dan kebersamaan di lapangan!
          </p>
          <Button className="mt-10 rounded-full bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.03]">
            Bergabung Sekarang
          </Button>
        </div>
      </section>

      {/* 📖 2. Info Penyelenggaraan */}
      <section className="bg-white dark:bg-slate-900 py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-extrabold text-green-600 dark:text-green-400 mb-10">
            Penyelenggaraan Turnamen
          </h2>
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <strong>Wonder Wo 'n Men Tennis Club</strong> menyelenggarakan{" "}
            <strong>2 kali turnamen internal</strong> setiap tahun — biasanya
            pada momen <em>Kemerdekaan</em> dan <em>Hari Pahlawan</em>. Turnamen
            tambahan dapat digelar sesuai antusiasme anggota dan kesiapan
            anggaran.
          </p>
        </div>
      </section>

      {/* 📅 3. Detail Turnamen */}
      <section className="bg-gray-50 py-20 dark:bg-slate-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-green-600 dark:text-green-400 mb-14">
            Detail Turnamen
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* 🗓️ Tanggal */}
            <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-10 hover:shadow-xl transition-all duration-300">
              <Calendar className="mx-auto text-green-600 w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Tanggal</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Turnamen Kemerdekaan – Agustus <br />
                Turnamen Hari Pahlawan – Oktober
              </p>
            </div>

            {/* 📍 Lokasi */}
            <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-10 hover:shadow-xl transition-all duration-300">
              <MapPin className="mx-auto text-green-600 w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Lokasi</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Lapangan Tenis Pemda Cimahi
              </p>
            </div>

            {/* 🏆 Hadiah */}
            <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-10 hover:shadow-xl transition-all duration-300">
              <Trophy className="mx-auto text-green-600 w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hadiah</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Piala Bergilir <br />
                Merchandise Eksklusif Klub
              </p>
            </div>

            {/* 🏅 Pemenang */}
            <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-10 hover:shadow-xl transition-all duration-300">
              <Award className="mx-auto text-green-600 w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Pemenang</h3>
              <ul className="text-gray-700 dark:text-gray-300 space-y-1">
                <li>🥇 Juara 1</li>
                <li>🥈 Juara 2</li>
                <li>🥉 Juara 3</li>
                <li>🏅 Juara Harapan</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 🧾 4. Peraturan Turnamen */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-extrabold text-center text-green-600 dark:text-green-400 mb-12">
            Peraturan Turnamen Internal
          </h2>

          <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl shadow-lg p-10 space-y-8">
            {[
              "Peserta adalah anggota Wonder Wo 'n Men Tennis Club dan wajib hadir minimal 2x dalam 1 bulan pada jadwal rutin.",
              "Turnamen adalah partai double dengan sistem undian pasangan.",
              "Seeded ditentukan berdasarkan level pemain.",
              "Drawing dan jadwal pertandingan diundi, kecuali seeded ditempatkan terlebih dahulu.",
              "Sistem turnamen menyesuaikan jumlah pendaftar.",
              "Pertandingan menggunakan Game 6, no Deuce kecuali 5–5. Pada skor 40–40, tim return dapat memilih penerima servis.",
            ].map((rule, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Nomor dalam lingkaran */}
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white font-bold text-lg shadow-md">
                  {index + 1}
                </div>

                {/* Isi peraturan */}
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {index === 1 ? (
                    <>
                      Turnamen adalah partai <strong>double</strong> dengan
                      sistem undian pasangan:
                      <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                        <li>
                          Pemain yang sebelumnya telah berpasangan tidak boleh
                          kembali berpasangan, kecuali semua peserta telah
                          menjadi pasangan.
                        </li>
                        <li>
                          Level pemain dibagi menjadi:
                          <ul className="list-disc list-inside ml-6">
                            <li>Baik</li>
                            <li>Cukup</li>
                          </ul>
                          Anggota dengan level <strong>Baik</strong> tidak boleh
                          saling berpasangan.
                        </li>
                      </ul>
                    </>
                  ) : (
                    rule
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🏆 5. CTA Section */}
      <section className="text-center py-24 px-6 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
            Junjung Sportivitas & Persaudaraan!
          </h2>
          <p className="text-lg md:text-xl mb-10 leading-relaxed">
            Jadikan turnamen ini sebagai wadah mempererat hubungan antar anggota
            dan mengasah kemampuan bermain tenis dengan semangat kebersamaan.
          </p>
          <Button className="rounded-full bg-white text-green-700 hover:bg-green-100 px-10 py-4 text-lg font-bold transition-all duration-300 hover:scale-[1.05] shadow-lg">
            Daftar Turnamen Sekarang
          </Button>
        </div>
      </section>
    </main>
  );
}

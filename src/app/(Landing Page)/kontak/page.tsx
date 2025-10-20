"use client";
import React from "react";

export default function Kontak() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-text-main-dark min-h-screen flex flex-col">

      {/* MAIN CONTENT */}
      <main className="flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-text-main-dark">
              Hubungi Kami
            </h1>
            <p className="mt-4 text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
              Kami senang mendengar dari Anda! Gunakan informasi di bawah ini
              atau kirim pesan langsung melalui formulir.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Informasi Kontak */}
            <div className="space-y-8">
              <div className="p-6 bg-section-bg dark:bg-section-bg-dark rounded-xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="text-primary-active flex items-center justify-center rounded-lg bg-primary/20 size-12">
                    <span className="material-symbols-outlined text-3xl">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold">Alamat Klub</h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                      Sekretariat Klub Tenis, Gd. Pusat Kegiatan Mahasiswa Lt. 2,
                      Universitas Maju Jaya, Jakarta.
                    </p>
                  </div>
                </div>

                <div className="border-t border-border-color dark:border-border-color-dark" />

                <div className="flex items-center gap-4">
                  <div className="text-primary-active flex items-center justify-center rounded-lg bg-primary/20 size-12">
                    <span className="material-symbols-outlined text-3xl">
                      call
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold">WhatsApp</h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                      +62 812 3456 7890
                    </p>
                  </div>
                </div>

                <div className="border-t border-border-color dark:border-border-color-dark" />

                <div className="flex items-center gap-4">
                  <div className="text-primary-active flex items-center justify-center rounded-lg bg-primary/20 size-12">
                    <span className="material-symbols-outlined text-3xl">
                      email
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                      kontak@teniskampus.ac.id
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-section-bg dark:bg-section-bg-dark rounded-xl">
                <h3 className="text-lg font-bold mb-4">Ikuti Kami</h3>
                <div className="flex gap-4">
                  {["Instagram", "Facebook", "Twitter"].map((sosmed, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex items-center justify-center size-12 bg-white dark:bg-gray-700 rounded-full text-text-secondary hover:bg-primary/20 hover:text-primary-active transition"
                    >
                      <span className="material-symbols-outlined">
                        {sosmed === "Instagram"
                          ? "photo_camera"
                          : sosmed === "Facebook"
                          ? "thumb_up"
                          : "chat"}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulir Kontak */}
            <div className="p-8 bg-section-bg dark:bg-section-bg-dark rounded-xl">
              <h3 className="text-2xl font-bold mb-6">Kirim Pesan</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan nama Anda"
                    required
                    className="block w-full rounded-lg border border-border-color bg-background-light dark:bg-gray-700 text-text-main focus:border-primary-active focus:ring-primary-active shadow-sm px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Masukkan alamat email Anda"
                    required
                    className="block w-full rounded-lg border border-border-color bg-background-light dark:bg-gray-700 text-text-main focus:border-primary-active focus:ring-primary-active shadow-sm px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Pesan</label>
                  <textarea
                    placeholder="Tulis pesan Anda di sini..."
                    rows={4}
                    required
                    className="block w-full rounded-lg border border-border-color bg-background-light dark:bg-gray-700 text-text-main focus:border-primary-active focus:ring-primary-active shadow-sm px-3 py-2"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-bold text-text-main bg-primary hover:bg-primary-active transition"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

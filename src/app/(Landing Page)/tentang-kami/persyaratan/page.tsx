"use client";

import React from "react";

export default function Page() {
  const requirements = [
    "Pastikan sudah memiliki kemampuan bermain (bukan pemula).",
    "Menghubungi kontak person untuk mengatur jadwal dan info lainnya.",
    "Hadir sesuai jadwal yang telah ditentukan untuk uji coba.",
    "Calon anggota akan diuji oleh salah satu peserta yang ditunjuk pengurus.",
    "Jika dinyatakan memenuhi syarat, calon anggota dapat langsung bergabung dengan membayar biaya keanggotaan dan iuran.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center font-display px-4 py-12">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-10 md:p-14">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-green-700 dark:text-green-400">
          Persyaratan Bermain
        </h1>

        <ul className="space-y-6 text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
          {/* PERBAIKAN DI SINI: Menggunakan konten (req) sebagai key */}
          {requirements.map((req, index) => (
            <li key={req} className="flex items-start">
              <span className="flex items-center justify-center bg-gray-900 text-white font-bold rounded-full min-w-[36px] h-9 px-2 mr-4">
                {index + 1}
              </span>
              <p className="flex-1">{req}</p>
            </li>
          ))}
        </ul>

        {/* Tombol Kembali */}
        <div className="mt-12 flex justify-center">
          <a
            href="/tentang-kami"
            className="px-8 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            Kembali ke Tentang Kami
          </a>
        </div>
      </div>
    </div>
  );
}
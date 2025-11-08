"use client";

import React from "react";

export default function Page() {
  const rules = [
    "Pemain membawa perlengkapan pribadi masing-masing (pakaian, sepatu, raket, air minum, dan lain-lain).",
    "Jumlah lapangan yang disewakan kebutuhan.",
    "Ballboy bersifat situasional dan optional (hanya jika lapangan mewajibkan menggunakan ballboy dan hanya 1 lapangan yang dibantu oleh Ballboy).",
    "Bola disediakan oleh pengurus dengan ketentuan satu lapangan 2 bola baru.",
    "Pemain yang mengeluarkan bola main dari lapangan dan hilang (apapun alasannya) wajib membayar denda Rp.20.000.",
    "Aturan permainan adalah game 6 tanpa Adv kecuali jika score 5:5 maka menggunakan Adv.",
    "Setiap pemain wajib saling menahan giliran bermain.",
    "Pemain wajib patuh kepada pengurus terkait pengaturan giliran bermain maupun pengaturan pasangan jika dibutuhkan.",
    "Pemain harus menanamkan diri untuk bersikap mandiri dan tahu diri serta tidak bergantung pada ballboy secara berlebihan jika ada.",
    "Pemain wajib bermain secara sportif serta menjunjung tinggi etika dan kebersamaan.",
    "Pemain wajib menaati tata-tertib yang diterbitkan oleh pengelola lapangan dan pemerintah.",
    "Pengurus dapat memberikan sanksi bagi pemain yang tidak mematuhi peraturan ini.",
    "Menjaga sopan santun dan etika.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center py-10 px-6 font-display">
      <div className="max-w-4xl w-full h-full bg-white shadow-2xl rounded-3xl p-10 border border-gray-200">
        <h1 className="text-4xl font-extrabold text-green-700 mb-10 text-center">
          Peraturan Regulasi Klub Tenis
        </h1>

        <ul className="space-y-6 text-gray-800 leading-relaxed">
          {/* PERBAIKAN DI SINI: Menggunakan konten (rule) sebagai key */}
          {rules.map((rule, index) => (
            <li key={rule} className="flex items-start">
              <span className="flex items-center justify-center bg-gray-900 text-white font-bold rounded-full min-w-[36px] h-9 px-2 mr-4">
                {index + 1}
              </span>
              <p className="flex-1">{rule}</p>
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
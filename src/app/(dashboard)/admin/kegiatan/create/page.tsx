
import React from 'react';
const MaterialSymbol = ({ iconName, fill = false, className = '' }: { iconName: string, fill?: boolean, className?: string }) => (
  <span 
    className={`material-symbols-outlined ${className}`} 
    style={{ fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24` }}
  >
    {iconName}
  </span>
);

const TambahKegiatanPage: React.FC = () => {
  // Anda bisa menambahkan state di sini untuk mengelola input form
  
  return (
    // Body / Main Layout Wrapper - Disesuaikan untuk full-width
    <div className="bg-background-light dark:bg-background-dark font-display text-[#1A1A1A] dark:text-gray-200 min-h-screen">
      
      {/* SideNavBar telah dihapus */}

      {/* Main Content kini menjadi satu-satunya konten di dalam wrapper */}
      <main className="flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-4xl">

          {/* Page Heading */}
          <div className="mb-3">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#1A1A1A] dark:text-white">Tambah Kegiatan Baru</h1>
            <p className="text-base font-normal leading-normal text-[#666666] dark:text-gray-400 mt-1">Isi detail di bawah ini untuk menambahkan kegiatan baru ke dalam jadwal klub.</p>
          </div>

          {/* Form Container */}
          <div className="bg-white dark:bg-[#1A1A1A] p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <form className="space-y-6">
              
              {/* Judul Kegiatan */}
              <div>
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Judul Kegiatan</p>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#1A1A1A] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#86C83C] border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-[#86C83C] h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 text-sm font-normal leading-normal" 
                    placeholder="Contoh: Latihan Rutin Mingguan" 
                    type="text" 
                  />
                </label>
              </div>

              {/* Deskripsi Kegiatan */}
              <div>
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Deskripsi Kegiatan</p>
                  <textarea 
                    className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-[#1A1A1A] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#86C83C] border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-[#86C83C] min-h-32 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-4 text-sm font-normal leading-normal" 
                    placeholder="Jelaskan detail kegiatan, seperti agenda, persyaratan, dll."
                  ></textarea>
                </label>
              </div>

              {/* Lokasi Kegiatan */}
              <div>
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Lokasi Kegiatan</p>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#1A1A1A] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#86C83C] border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-[#86C83C] h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 text-sm font-normal leading-normal" 
                    placeholder="Contoh: Lapangan Tenis Utama" 
                    type="text" 
                  />
                </label>
              </div>

              {/* Jadwal Mulai & Selesai */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex flex-col w-full">
                    <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Jadwal Mulai</p>
                    <div className="relative">
                      <input 
                        className="form-input flex w-full min-w-0 flex-1 overflow-hidden rounded-lg text-[#1A1A1A] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#86C83C] border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-[#86C83C] h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 pl-10 text-sm font-normal leading-normal" 
                        type="datetime-local"
                      />
                    </div>
                  </label>
                </div>
                <div>
                  <label className="flex flex-col w-full">
                    <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Jadwal Selesai</p>
                    <div className="relative">
                      <input 
                        className="form-input flex w-full min-w-0 flex-1 overflow-hidden rounded-lg text-[#1A1A1A] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#86C83C] border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-[#86C83C] h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 pl-10 text-sm font-normal leading-normal" 
                        type="datetime-local"
                      />
                    </div>
                  </label>
                </div>
              </div>

              {/* Image Uploader */}
              <div>
                <p className="text-sm font-medium leading-normal pb-2 text-[#1A1A1A] dark:text-gray-200">Gambar Kegiatan</p>
                <div className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-gray-800">
                  <p className="mt-2 text-sm text-center text-[#666666] dark:text-gray-400">
                    <span className="font-semibold">Seret & lepas gambar di sini</span>, atau
                  </p>
                  <label className="relative cursor-pointer mt-2" htmlFor="file-upload">
                    <span className="px-4 py-2 text-sm font-medium text-[#1A1A1A] dark:text-white bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">Pilih File</span>
                    <input className="sr-only" id="file-upload" name="file-upload" type="file" />
                  </label>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">PNG, JPG, GIF hingga 10MB</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button 
                  className="px-6 py-2.5 text-sm font-semibold text-[#1A1A1A] dark:text-white bg-[#E9E9E9] dark:bg-[#666666] rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors" 
                  type="button"
                >
                  Batal
                </button>
                <button 
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#86C83C] rounded-lg hover:bg-opacity-90 transition-colors" 
                  type="submit"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TambahKegiatanPage;
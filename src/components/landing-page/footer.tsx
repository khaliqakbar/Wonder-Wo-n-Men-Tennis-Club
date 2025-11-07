  export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 py-10 text-center text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
        {/* Navigasi Footer */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">
            Beranda
          </a>
          <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">
            Tentang Kami
          </a>
          <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">
            Kegiatan
          </a>
          <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">
            Galeri
          </a>
          <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">
            Kontak
          </a>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-sm">© 2023 Wonder Wo 'N Man Tennis Club</p>
      </div>
    </footer>
  );
}


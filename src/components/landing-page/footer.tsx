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

        {/* Sosial Media */}
        <div className="mt-8 flex justify-center gap-6">
          {/* Twitter */}
          <a className="text-slate-400 hover:text-primary dark:hover:text-primary" href="#">
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M22.46,6.45c-.81.36-1.68.61-2.6.72a4.61,4.61,0,0,0,1.99-2.5,9.25,9.25,0,0,1-2.87,1.1A4.61,4.61,0,0,0,11.1,9.74,13.06,13.06,0,0,1,1.64,4.71a4.61,4.61,0,0,0,1.42,6.15,4.58,4.58,0,0,1-2.09-.58v.06a4.61,4.61,0,0,0,3.7,4.52,4.6,4.6,0,0,1-2.08.08,4.61,4.61,0,0,0,4.3,3.2A9.26,9.26,0,0,1,1.54,19.8,13.02,13.02,0,0,0,8.68,21.5c8.61,0,13.32-7.14,13.32-13.32,0-.2,0-.41-.05-.61A9.52,9.52,0,0,0,22.46,6.45Z" />
            </svg>
          </a>

          {/* Facebook */}
          <a className="text-slate-400 hover:text-primary dark:hover:text-primary" href="#">
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm1,17.93V14h3l.5-3.5h-3.5V8.25c0-1.09.28-1.75,1.75-1.75H16V3.07A18.4,18.4,0,0,0,13.25,3c-2.73,0-4.5,1.66-4.5,4.65V10.5H6V14h2.75v5.93A8,8,0,1,1,13,19.93Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a className="text-slate-400 hover:text-primary dark:hover:text-primary" href="#">
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12,2C8.7,2,8.28,2,7.03,2.07,5.78,2.14,4.9,2.32,4.14,2.62a4.8,4.8,0,0,0-1.75,1.75C2.1,5.15,1.93,6,1.93,7.25,1.93,8.5,1.93,9,1.93,12s0,3.5.07,4.75c.07,1.25.25,2.13.55,2.89a4.8,4.8,0,0,0,1.75,1.75c.77.29,1.65.47,2.89.54,1.25.08,1.73.08,4.75.08s3.5,0,4.75-.08c1.25-.07,2.13-.25,2.89-.54a4.8,4.8,0,0,0,1.75-1.75c.29-.77.47-1.65.54-2.89C22.07,15.5,22.07,15,22.07,12s0-3.5-.07-4.75c-.07-1.25-.25-2.13-.54-2.89a4.8,4.8,0,0,0-1.75-1.75C19.13,2.1,18.25,1.93,17,1.93,15.75,1.93,15.27,1.93,12,1.93ZM12,4c3.24,0,3.62,0,4.87.07,1.17.06,1.8.25,2.22.42a2.8,2.8,0,0,1,1.48,1.48c.17.42.36,1,.42,2.22C21,9.38,21,9.76,21,12s0,2.62-.07,3.87c-.06,1.17-.25,1.8-.42,2.22a2.8,2.8,0,0,1-1.48,1.48c-.42.17-1,.36-2.22.42C15.62,19.93,15.24,20,12,20s-3.62,0-4.87-.07c-1.17-.06-1.8-.25-2.22-.42a2.8,2.8,0,0,1-1.48-1.48c-.17-.42-.36-1-.42-2.22C3,14.62,3,14.24,3,12s0-2.62.07-3.87c.06-1.17.25-1.8.42-2.22A2.8,2.8,0,0,1,4.93,4.43c.42-.17,1-.36,2.22-.42C8.38,4,8.76,4,12,4Zm0,3a5,5,0,1,0,5,5A5,5,0,0,0,12,7Zm0,8a3,3,0,1,1,3-3A3,3,0,0,1,12,15Zm5.5-8.5A1.25,1.25,0,1,0,16.25,8,1.25,1.25,0,0,0,17.5,6.5Z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-sm">© 2023 Ace Tennis Club. All rights reserved.</p>
      </div>
    </footer>
  );
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { checkAccessToken } from "./libs/apis";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;

  const isLoginPage = pathname.startsWith("/login");
  const isAdminPage = pathname.startsWith("/admin");

  // 1️⃣ Jika tidak ada token
  if (!token) {
    // jika ke /admin tanpa token → redirect ke login
    if (isAdminPage) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // selain itu (halaman publik) → lanjutkan
    return NextResponse.next();
  }

  // 2️⃣ Jika token ada, coba validasi
  try {
    const response = await checkAccessToken(token);

    // token invalid → hapus cookie dan redirect login
    if (!response?.dataToken) {
      const res = NextResponse.redirect(new URL("/login", request.url));
      res.cookies.delete("access_token");
      return res;
    }

    // token valid → jika admin masuk ke login → redirect ke /admin
    if (response.dataToken.role === "Admin" && isLoginPage) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Middleware: gagal validasi token → server mungkin offline");

    // Jika backend mati, jangan redirect — biarkan akses lanjut
    // (opsional: bisa juga diarahkan ke halaman khusus "maintenance")
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/", "/login", "/admin/:path*"],
};

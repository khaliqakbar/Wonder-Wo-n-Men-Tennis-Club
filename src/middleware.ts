import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { checkAccessToken } from "./libs/apis";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isLoginPage = pathname.startsWith("/login");
  const isAdminPage = pathname.startsWith("/admin");

  try {
    const token = request.cookies.get("access_token")?.value;

    // Jika tidak ada token dan user mencoba masuk ke /admin → redirect ke login
    if (!token && isAdminPage) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Jika tidak ada token dan buka halaman publik → lanjutkan
    if (!token) {
      return NextResponse.next();
    }

    // Jika token ada, cek validitas token (misal ke backend)
    const response = await checkAccessToken(token);
    console.log(response)
    // Jika token tidak valid → hapus cookie dan redirect ke login
    if (!response?.dataToken) {
      const res = NextResponse.redirect(new URL("/login", request.url));
      res.cookies.delete("access_token");
      return res;
    }

    // Jika user adalah admin dan mencoba membuka halaman login → redirect ke /admin
    if (response.dataToken.role === "Admin" && isLoginPage) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    // Jika semua valid → lanjutkan ke route berikutnya
    return NextResponse.next();
  } catch (error) {
    console.error("Middleware error:", error);
    // Jika terjadi error server, arahkan ke halaman login
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/", "/login", "/admin/:path*"],
};

import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value
  const role = req.cookies.get("role")?.value

  const path = req.nextUrl.pathname

  // !=== PROTECT WITHOUT LOGIN ===//
  const protectedPaths = ["/dashboard", "/dashboard/user", "/dashboard/admin"]

  const isTryingToAccessProtected = protectedPaths.some((p) =>
    path.startsWith(p)
  )

  if (isTryingToAccessProtected && !token) {
    return NextResponse.redirect(new URL("/auth/login", req.url))
  }

  // !=== BLOCK USER FROM ADMIN PAGE ===//
  if (path.startsWith("/dashboard/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard/user", req.url))
  }

  return NextResponse.next()
}

// !=== DEFINE WHICH PATHS USE MIDDLEWARE ===//
export const config = {
  matcher: [
    "/dashboard/:path*",  // semua dashboard pages dilindungi
  ],
}

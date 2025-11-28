"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import axios from "axios"

type User = {
  id?: number
  name?: string
  email?: string
  profile_photo?: string
  role?: string
}

export default function AdminSidebar() {
  const pathname = usePathname()
  const token = Cookies.get("token")

  const [user, setUser] = useState<User | null>(null)

  // Ambil data user login dari API
  useEffect(() => {
    if (!token) return

    axios
      .get("https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "1",
        },
      })
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
  }, [token])

  const menu = [
    { name: "Booking", href: "/dashboard/admin/booking" },
    { name: "Fotografer", href: "/dashboard/admin/fotografer" },
    { name: "Payment", href: "/dashboard/admin/payment" },
    { name: "asiggn", href: "/dashboard/admin/asiggnpg" },
  ]

  return (
    <div className="fixed flex flex-col w-64 h-screen text-white border-r bg-black/40 backdrop-blur-2xl border-white/10">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 pt-5">
        <Image
          src={"/image/Fotograferin.png"}
          alt="logo"
          width={160}
          height={80}
          className="mx-auto"
        />
      </Link>

      {/* PROFILE */}
      {user && (
        <div className="flex flex-col items-center py-8 border-b border-white/20">

          <Image
            src={
              user?.profile_photo
                ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${user.profile_photo}`
                : "/default-avatar.png"
            }
            alt="Profile"
            width={80}
            height={80}
            className="object-cover object-center w-20 h-20 overflow-hidden border-2 border-white rounded-full shadow-md"
          />


          <p className="mt-3 text-lg font-semibold">
            {user?.name || "Guest"}
          </p>

          <p className="text-sm text-gray-300 capitalize">
            {user?.role || "no role"}
          </p>

        </div>
      )}

      {/* MENU */}
      <nav className="flex flex-col gap-3 p-4">
        {menu.map((m) => {
          const active = pathname.startsWith(m.href)

          return (
            <Link
              key={m.href}
              href={m.href}
              className={`px-4 py-3 rounded-lg transition font-medium ${active
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-200 hover:bg-white/20"
                }`}
            >
              {m.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

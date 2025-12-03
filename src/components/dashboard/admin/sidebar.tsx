"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import axios from "axios"
import { FiHome, FiCalendar, FiUsers, FiPackage, FiGift, FiCreditCard, FiSettings } from "react-icons/fi"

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
    { name: "Dashboard", href: "/dashboard/admin", icon: <FiHome /> },
    { name: "Booking", href: "/dashboard/admin/booking", icon: <FiCalendar /> },
    { name: "Fotografer", href: "/dashboard/admin/fotografer", icon: <FiUsers /> },
    { name: "Tipe Fotografer", href: "/dashboard/admin/tipe-fotografer", icon: <FiUsers /> },
    { name: "Package", href: "/dashboard/admin/package", icon: <FiPackage /> },
    { name: "Addons", href: "/dashboard/admin/addons", icon: <FiGift /> },
    { name: "Event", href: "/dashboard/admin/event", icon: <FiCalendar /> },
    { name: "Customer", href: "/dashboard/admin/customer", icon: <FiUsers /> },
    { name: "Payment", href: "/dashboard/admin/payment", icon: <FiCreditCard /> },
    { name: "Metode Pembayaran", href: "/dashboard/admin/metode-pembayaran", icon: <FiSettings /> },
  ]

  return (
    <>
      {/* TOPBAR */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-6 text-white bg-gray-700 border-b border-gray-600 shadow-md">
        {/* LOGO */}
        <div className="flex items-center">
          <Image
            src="/image/Fotograferin.png"
            alt="logo"
            width={120}
            height={50}
            className="object-contain"
          />
        </div>

        {/* USER */}
        <div className="flex items-center space-x-3">
          {user && (
            <>
              <div className="w-10 h-10 overflow-hidden border-2 border-gray-500 rounded-full shadow-lg">
                <Image
                  src={
                    user.profile_photo
                      ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${user.profile_photo}`
                      : "/image/a.jpg"
                  }
                  alt="profile"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="text-sm font-medium">{user.name}</span>
            </>
          )}
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="fixed top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)] bg-gray-700 text-white shadow-lg flex flex-col border-r border-gray-600">
        {/* MENU */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menu.map((m, idx) => {
            const active = pathname === m.href
            return (
              <div key={m.href}>
                <Link
                  href={m.href}
                  className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 font-medium text-sm ${
                    active
                      ? "bg-gray-600 text-white shadow-inner"
                      : "text-gray-200 hover:bg-gray-600 hover:text-white hover:shadow-md"
                  }`}
                >
                  <span className="mr-3 text-lg">{m.icon}</span>
                  {m.name}
                </Link>
                {/* Separator tipis antar menu */}
                {idx < menu.length - 1 && <div className="my-1 border-b border-gray-600"></div>}
              </div>
            )
          })}
        </nav>

        {/* FOOTER */}
        <div className="p-4 text-xs text-center text-gray-300 border-t border-gray-600">
          <p>Fotograferin Dashboard</p>
          <p className="mt-1">v1.0.0</p>
        </div>
      </div>
    </>
  )
}

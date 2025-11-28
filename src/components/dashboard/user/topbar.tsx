'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, LogOut, Settings, User } from 'lucide-react'
import Cookies from 'js-cookie'
import axios from 'axios'
import {FaMoneyBillWave } from "react-icons/fa";


type User = {
  id?: number
  name?: string
  email?: string
  profile_photo?: string
  role?: string
}

export default function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const token = Cookies.get('token')

  // ✅ Smooth Scroll TANPA ANY
  const smoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    target: string
  ) => {
    e.preventDefault()

    const offset = 80 // navbar height
    const element = document.querySelector(target)

    if (!element) return

    const top = element.getBoundingClientRect().top + window.scrollY - offset

    window.scrollTo({
      top,
      behavior: 'smooth',
    })
  }

  // ⬇️ Fetch user data
  useEffect(() => {
    if (token) {
      axios
        .get('https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
            'ngrok-skip-browser-warning': '1',
          },
        })
        .then((res) => setUser(res.data))
        .catch(() => setUser(null))
    }
  }, [token])

  const handleLogout = () => {
    Cookies.remove('token')
    setUser(null)
    window.location.href = '/login'
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-black/40 backdrop-blur-md border-white/10">
      <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={"/image/Fotograferin.png"}
            alt="logo"
            width={160}
            height={80}
            className="mx-auto"
          />
        </Link>

        {/* MENU UNTUK USER */}
        {user?.role === 'user' && (
          <nav className="hidden gap-6 font-medium text-gray-100 md:flex">

            <Link href="/dashboard/user" className="transition hover:text-teal-600">
              Home
            </Link>

            <a
              href="#features"
              onClick={(e) => smoothScroll(e, '#features')}
              className="transition hover:text-teal-600"
            >
              Features
            </a>

            <a
              href="#steps"
              onClick={(e) => smoothScroll(e, '#steps')}
              className="transition hover:text-teal-600"
            >
              Steps
            </a>

            <a
              href="#pricing"
              onClick={(e) => smoothScroll(e, '#pricing')}
              className="transition hover:text-teal-600"
            >
              Pricing
            </a>

            <a
              href="#categories"
              onClick={(e) => smoothScroll(e, '#categories')}
              className="transition hover:text-teal-600"
            >
              Categories
            </a>
          </nav>
        )}

        {/* RIGHT SECTION */}
        <div className="relative flex items-center gap-6">

          {/* Jika belum login */}
          {!user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 text-sm transition border border-gray-300 rounded-lg hover:bg-teal-600 hover:text-white"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="px-4 py-2 text-sm text-white transition bg-teal-600 rounded-lg hover:bg-teal-700"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 overflow-hidden border rounded-full">
                  <Image
                    src={
                      user?.profile_photo
                        ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${user.profile_photo}`
                        : "/image/a.jpg"
                    }
                    alt="profile"
                    width={32}
                    height={32}
                    className="object-cover w-full h-full"
                  />
                </div>

                <ChevronDown className="w-4 h-4 text-gray-600" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 py-2 mt-2 bg-white border shadow-lg w-44 rounded-xl">
                  <Link
                    href="/dashboard/user/histori-booking"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FaMoneyBillWave className="w-4 h-4" /> Booking histori
                  </Link>

                  <Link
                    href="/settings"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </header>
  )
}

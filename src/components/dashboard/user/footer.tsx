"use client"

import Image from "next/image"
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa"
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi"

export default function Footer() {
  return (
    <footer className="bg-[#2f2f2f] text-white py-16 px-6">
      <div className="grid max-w-6xl grid-cols-1 gap-12 mx-auto md:grid-cols-4">

        {/* BRAND */}
        <div>
          <h2 className="mb-3 text-xl font-bold">Fotograferin</h2>
          <p className="text-sm text-gray-300">
            Were Here To Help You to Capture your <br /> Memorial Journey
          </p>

          <div className="flex gap-4 mt-6 text-xl">
            <FaFacebookF className="cursor-pointer hover:text-gray-300" />
            <FaLinkedinIn className="cursor-pointer hover:text-gray-300" />
            <FaTwitter className="cursor-pointer hover:text-gray-300" />
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Services</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="cursor-pointer hover:text-white">About Us</li>
            <li className="cursor-pointer hover:text-white">Dentations</li>
            <li className="cursor-pointer hover:text-white">Services</li>
            <li className="cursor-pointer hover:text-white">Our Blog</li>
            <li className="cursor-pointer hover:text-white">Contact Us</li>
          </ul>
        </div>

        {/* INSTAGRAM GRID */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Instagram</h3>

          <div className="grid grid-cols-3 gap-3">
            {[
              "/image/auth-bg.jpg",
              "/image/auth-bg.jpg",
              "/image/auth-bg.jpg",
              "/image/auth-bg.jpg",
              "/image/auth-bg.jpg",
              "/image/auth-bg.jpg",
            ].map((img, i) => (
              <div key={i} className="relative w-full h-20 overflow-hidden rounded-md">
                <Image src={img} alt="insta" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Contact</h3>

          <div className="flex items-center gap-3 mb-3 text-sm text-gray-300">
            <FiMapPin size={18} />
            <span>Malang, Blimbing</span>
          </div>

          <div className="flex items-center gap-3 mb-3 text-sm text-gray-300">
            <FiPhone size={18} />
            <span>+62 9876543210</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-300">
            <FiMail size={18} />
            <span>Fotograferin@gmail.com</span>
          </div>
        </div>
      </div>

      <p className="mt-12 text-sm text-center text-gray-400">
        Fotograferin©2025 all right reserve
      </p>
    </footer>
  )
}

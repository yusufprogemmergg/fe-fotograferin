/** @type {import('next').NextConfig} */
const nextConfig = {
  
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "unchangefully-unmusicianly-benson.ngrok-free.dev",
      },
    ],
    // Atau bisa pakai domains (lebih sederhana), tapi remotePatterns lebih ketat dan aman:
    // domains: ["unchangefully-unmusicianly-benson.ngrok-free.dev"],
  },
}

module.exports = nextConfig
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className="
        min-h-screen w-full 
        bg-fixed bg-cover bg-center 
        flex items-center justify-center md:justify-end 
        relative
      "
      style={{
        backgroundImage: `url('/image/auth-bg.jpg')`,
      }}
    >
      {/* Overlay gelap */}
      {/* <div className="absolute inset-0 bg-black/30"></div> */}

      {/* Konten supaya tidak motong background */}
      <div className="relative z-10 w-full md:w-auto flex justify-center">
        {children}
      </div>
    </div>
  )
}

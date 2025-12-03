"use client"

import Image from "next/image"

export default function AnimatedBackground() {
  // Array of photography images - generates 8 images for seamless looping
  const images = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    query: `professional photography adventure${i % 2 === 0 ? " mountain hiking" : " action sports"}`,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full animate-scroll-infinite">
        {/* Column 1 - Left side */}
        <div className="absolute top-0 w-24 h-32 left-4 sm:left-10 sm:w-32 sm:h-40">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl -rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 1" fill className="object-cover" />
          </div>
        </div>

        {/* Column 2 - Right side */}
        <div className="absolute right-8 sm:right-16 top-32 w-28 sm:w-36 h-36 sm:h-44">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 2" fill className="object-cover" />
          </div>
        </div>

        {/* Column 1 - Repeating */}
        <div className="absolute w-24 h-32 left-4 sm:left-10 top-96 sm:w-32 sm:h-40">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 3" fill className="object-cover" />
          </div>
        </div>

        {/* Column 2 - Repeating */}
        <div className="absolute right-8 sm:right-16 top-[32rem] w-28 sm:w-36 h-36 sm:h-44">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl -rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 4" fill className="object-cover" />
          </div>
        </div>

        {/* Column 1 - Third set */}
        <div className="absolute left-4 sm:left-10 top-[48rem] w-24 sm:w-32 h-32 sm:h-40">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl -rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 5" fill className="object-cover" />
          </div>
        </div>

        {/* Column 2 - Third set */}
        <div className="absolute right-8 sm:right-16 top-[56rem] w-28 sm:w-36 h-36 sm:h-44">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 6" fill className="object-cover" />
          </div>
        </div>

        {/* Column 1 - Loop */}
        <div className="absolute left-4 sm:left-10 top-[72rem] w-24 sm:w-32 h-32 sm:h-40">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 7" fill className="object-cover" />
          </div>
        </div>

        {/* Column 2 - Loop */}
        <div className="absolute right-8 sm:right-16 top-80 w-28 sm:w-36 h-36 sm:h-44">
          <div className="relative w-full h-full overflow-hidden transform shadow-lg rounded-2xl -rotate-6">
            <Image src="/image/a.jpg" alt="Adventure photo 8" fill className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}

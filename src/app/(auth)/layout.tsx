"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

/* ======================================================
   VARIAN ANIMASI PER COLUMN (BISA DIATUR BEBAS)
====================================================== */
const columnVariantUp: Variants = {
  animate: {
    y: ["0%", "-50%"],
    transition: { duration: 40, repeat: Infinity, ease: "linear" },
  },
};

const columnVariantDown: Variants = {
  animate: {
    y: ["-50%", "0%"],
    transition: { duration: 40, repeat: Infinity, ease: "linear" },
  },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#cfe6f7] flex items-center justify-center">
      
      {/* ================= LEFT/RIGHT MARQUEE ================= */}
      <div className="absolute right-[-100px] top-0 h-full w-[520px] rotate-20 pointer-events-none">

        <div className="flex h-full gap-4">

          {/* COLUMN 1 — A ONLY — UP */}
          <MarqueeColumn
            images={["/image/a.jpg", "/image/a.jpg", "/image/a.jpg", "/image/a.jpg", "/image/a.jpg"]}
            variant={columnVariantUp}
          />

          {/* COLUMN 2 — OTHERS — DOWN */}
          <MarqueeColumn
            images={["/image/a.jpg", "/image/a.jpg", "/image/a.jpg", "/image/a.jpg", "/image/a.jpg"]}
            variant={columnVariantDown}
          />

          {/* COLUMN 3 — A ONLY — UP */}
          <MarqueeColumn
            images={["/image/a.jpg", "/image/a.jpg", "/image/a.jpg"]}
            variant={columnVariantUp}
          />

        </div>

      </div>

      {/* FORM AREA */}
      <div className="relative z-20 w-full max-w-[75%]">
        {children}
      </div>

    </div>
  );
}

/* ======================================================
   COLUMN DENGAN ANIMASI
====================================================== */
function MarqueeColumn({
  images,
  variant,
}: {
  images: string[];
  variant: Variants; // <-- TIDAK ADA ANY
}) {
  return (
    <motion.div
      className="flex flex-col gap-4"
      variants={variant}
      animate="animate"
    >
      <Column images={images} />
      <Column images={images} />
    </motion.div>
  );
}

/* ======================================================
   COLUMN BIASA
====================================================== */
function Column({ images }: { images: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      {images.map((src, i) => (
        <Card src={src} key={i} />
      ))}
    </div>
  );
}

/* ======================================================
   CARD COMPONENT
====================================================== */
function Card({ src }: { src: string }) {
  return (
    <div className="relative overflow-hidden shadow-lg rounded-xl h-72 w-52 ">
      <Image src={src} alt="" fill className="object-cover" />
    </div>
  );
}

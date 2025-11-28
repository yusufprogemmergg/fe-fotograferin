"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CiCamera } from "react-icons/ci";
import { FaCamera, FaMoneyBillWave, FaMagic, FaLock } from "react-icons/fa";

export default function BookingFotograferPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const banners = [
    "/image/auth-bg.jpg",
    "/image/auth-bg.jpg",
    "/image/auth-bg.jpg",
  ];

  const handleBooking = () => {
    router.push("user/booking"); // ganti sesuai route kamu
  };

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentSlide((p) => (p + 1) % banners.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-white">

      {/* ======================= BANNER ======================= */}
      <section id="home" className="relative h-[450px] w-full overflow-hidden">
        <div
          className="flex h-full transition-transform duration-[1500ms]"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {banners.map((banner, i) => (
            <div key={i} className="relative min-w-full h-[450px]">
              <Image src={banner} alt="banner" fill className="object-cover" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <p className="mb-4 text-lg">Abadikan setiap momen sepesial anda dengan mudah !</p>
          <button
            onClick={handleBooking}
            className="flex px-5 py-2 text-sm text-black bg-white rounded-full shadow-lg hover:bg-gray-200"
          >
            <CiCamera size={20} /> Book Now From IDR 100.000
          </button>
        </div>
      </section>

      {/* ======================= FEATURE ICONS ======================= */}
      <section id="features" className="grid max-w-6xl grid-cols-1 gap-6 px-6 py-12 mx-auto text-center md:grid-cols-4">
        {[
          {
            icon: <FaCamera size={40} />,
            title: "Complete Photography Services",
            desc: "Get your perfect photographer for every occasion",
          },
          {
            icon: <FaMoneyBillWave size={40} />,
            title: "Fixed Rate",
            desc: "Easy booking photographer with fixed hourly rate",
          },
          {
            icon: <FaMagic size={40} />,
            title: "Unlimited Editing",
            desc: "Awesome editing to get the best photo possible",
          },
          {
            icon: <FaLock size={40} />,
            title: "Secured Payment",
            desc: "Payment to photographer only once photo delivered",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="p-6 transition border shadow-sm rounded-xl hover:shadow-md"
          >
            <div className="flex justify-center mb-3 text-gray-600">
              {item.icon}
            </div>
            <h3 className="font-semibold text-gray-800">{item.title}</h3>
            <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ======================= 4 SIMPLE STEPS ======================= */}
      <section id="steps" className="py-16 text-center bg-gray-50">
        <h2 className="mb-10 text-xl font-semibold text-gray-800">
          Simple Step To Get Your Photos!
        </h2>

        <div className="grid max-w-4xl grid-cols-2 gap-8 mx-auto md:grid-cols-4">
          {[
            { num: "1", title: "Book", desc: "Book your preferred photographer." },
            { num: "2", title: "Photo Shoot", desc: "Get the best photo shoot experience." },
            { num: "3", title: "Editing", desc: "Doing some magic to your photos." },
            { num: "4", title: "Delivery", desc: "Deliver your awesome photos." },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="flex items-center justify-center w-16 h-16 mb-3 text-2xl font-bold text-white bg-gray-600 rounded-full">
                {step.num}
              </div>

              <h3 className="mt-1 font-semibold text-gray-700">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= FIND PHOTOGRAPHER ======================= */}
      <section className="relative h-[350px] my-16">
        <Image
          src="/image/auth-bg.jpg"
          fill
          alt="search"
          className="object-cover rounded-xl"
        />
        <div className="absolute inset-0 bg-black/40 rounded-xl"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h2 className="max-w-xl text-xl font-bold md:text-2xl">
            Instantly get the best photographer for all your needs
          </h2>

          <button
            onClick={handleBooking}
            className="px-6 py-2 mt-5 text-sm text-black bg-white rounded-full shadow hover:bg-gray-200"
          >
            FIND YOUR PHOTOGRAPHER
          </button>
        </div>
      </section>

      {/* ======================= PRICING ======================= */}
      <section id="pricing" className="py-16 text-center bg-gradient-to-b from-white to-gray-50">
        <h2 className="mb-2 text-2xl font-bold text-gray-800">Pricing</h2>
        <p className="text-sm text-gray-500">
          Get your photo taken from IDR 100.000 / Hour
        </p>

        <div className="grid max-w-4xl grid-cols-2 gap-6 mx-auto mt-12 md:grid-cols-4">
          {[
            { time: "1 Hour", photos: "10 Enhanced Photos", price: "100K" },
            { time: "2 Hours", photos: "20 Enhanced Photos", price: "200K" },
            { time: "3 Hours", photos: "30 Enhanced Photos", price: "300K" },
            { time: "4 Hours", photos: "40 Enhanced Photos", price: "400K" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 transition transform border border-gray-200 shadow-sm rounded-2xl bg-white/60 backdrop-blur-md hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-lg font-semibold text-gray-800">{item.time}</p>
              <p className="mt-1 text-xs text-gray-500">{item.photos}</p>

              <p className="mt-4 text-xl font-bold text-gray-900">{item.price}</p>

              <button
                onClick={handleBooking}
                className="w-full px-4 py-1 mt-4 text-xs font-semibold text-white transition bg-gray-800 rounded-full hover:bg-gray-900"
              >
                Select
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={handleBooking}
          className="px-8 py-3 mt-10 text-sm font-semibold text-white transition bg-gray-900 rounded-full shadow-md hover:shadow-lg hover:bg-black"
        >
          BOOK NOW
        </button>
      </section>

      {/* ======================= CATEGORY GRID ======================= */}
      <section id="categories" className="py-16 bg-white">
        <h2 className="mb-2 text-xl font-bold text-center text-gray-800">
          Select from thousands of photographers
        </h2>
        <p className="mb-10 text-sm text-center text-gray-500">
          for your every occasion
        </p>

        <div className="grid max-w-6xl grid-cols-1 gap-8 px-6 mx-auto sm:grid-cols-2 md:grid-cols-3">
          {[
            { title: "Portrait Photography", img: "/image/auth-bg.jpg" },
            { title: "Prewedding Photography", img: "/image/auth-bg.jpg" },
            { title: "Wedding Photography", img: "/image/auth-bg.jpg" },
            { title: "Maternity Photography", img: "/image/auth-bg.jpg" },
            { title: "Newborn Photography", img: "/image/auth-bg.jpg" },
            { title: "Event Photography", img: "/image/auth-bg.jpg" },
            { title: "Food Photography", img: "/image/auth-bg.jpg" },
            { title: "Product Photography", img: "/image/auth-bg.jpg" },
            { title: "Family Photography", img: "/image/auth-bg.jpg" },
          ].map((item, i) => (
            <div
              key={i}
              onClick={handleBooking}
              className="relative overflow-hidden cursor-pointer group rounded-xl"
            >
              <Image
                src={item.img}
                alt={item.title}
                width={600}
                height={400}
                className="object-cover w-full h-[250px] transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 transition bg-black/40 group-hover:bg-black/50"></div>

              <div className="absolute border inset-3 border-white/40 rounded-xl"></div>
              <div className="absolute border inset-1 border-white/60 rounded-xl"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-sm font-semibold text-center text-white drop-shadow">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

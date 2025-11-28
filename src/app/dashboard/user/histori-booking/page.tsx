"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Image from "next/image";

// ========================
// INTERFACES
// ========================

interface Photographer {
  id: number;
  name: string;
  phone: string;
  email: string;
  bio: string;
  photo_url: string | null;
}

interface Addon {
  id: number;
  name: string;
  price: number;
}

interface BookingAddon {
  id: number;
  quantity: number;
  subtotal: number;
  addon: Addon;
}

interface Booking {
  id: number;
  user_name: string;
  user_phone: string;
  date: string;
  start_time: string;
  end_time: string;
  duration: number;
  price_type: string;
  total_price: number;
  note: string;
  photographer: Photographer | null;
  booking_status: string;
  booking_addons: BookingAddon[];
}

// ========================
// PAGE
// ========================

export default function UserBookingPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const token = Cookies.get("token");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/bookings",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "1",
            },
          }
        );

        const data = Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data)
          ? res.data
          : [];

        setBookings(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    if (token) fetchBookings();
  }, [token]);

  // ========================
  // DOWNLOAD INVOICE (HANYA PAID)
  // ========================
  const downloadInvoice = async (id: number) => {
    try {
      const res = await axios.get(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/bookings/${id}/invoice?token=${token}`,
        {
          responseType: "blob",
          headers: {
            Accept: "application/pdf",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Invoice-BOOKING-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Invoice download failed:", error);
    }
  };

  // ========================
  // BADGE CLASS
  // ========================
  const badgeClass = (status: string) => {
    switch (status) {
      case "PENDING_PAYMENT":
        return "bg-yellow-500 text-white";
      case "CANCELED":
        return "bg-red-500 text-white";
      case "PAID":
        return "bg-green-600 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="p-6">
      <h2 className="mb-6 text-3xl font-bold text-gray-800">Riwayat Booking</h2>

      <div className="flex flex-col gap-6">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="p-5 transition bg-white border shadow-sm rounded-xl hover:shadow-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-800">
                Booking
              </h3>

              <span
                className={`px-3 py-1 rounded-md text-xs font-medium ${badgeClass(
                  b.booking_status
                )}`}
              >
                {b.booking_status.replace(/_/g, " ")}
              </span>
            </div>

            {/* Booking Details */}
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Tanggal:</span> {b.date}
              </p>
              <p>
                <span className="font-semibold">Jam:</span> {b.start_time} -{" "}
                {b.end_time} ({b.duration} jam)
              </p>
              <p>
                <span className="font-semibold">Jenis Harga:</span>{" "}
                {b.price_type}
              </p>
              <p>
                <span className="font-semibold">Catatan:</span>{" "}
                {b.note || "-"}
              </p>
            </div>

            {/* Total */}
            <p className="mt-4 text-2xl font-bold text-teal-600">
              Rp {b.total_price.toLocaleString()}
            </p>

            {/* Addons */}
            {b.booking_addons.length > 0 && (
              <div className="mt-4">
                <p className="font-semibold text-gray-800">Addons:</p>

                <div className="mt-1 space-y-1 text-sm">
                  {b.booking_addons.map((a) => (
                    <div
                      key={a.id}
                      className="flex justify-between text-gray-700"
                    >
                      <span>
                        {a.addon.name} × {a.quantity}
                      </span>
                      <span>Rp {a.subtotal.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Photographer */}
            {b.photographer && (
              <div className="pt-3 mt-5 border-t">
                <p className="mb-2 text-sm font-semibold text-gray-800">
                  Photographer:
                </p>

                <div className="flex items-center gap-3">
                  <Image
                    src={
                      b.photographer.photo_url
                        ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${b.photographer.photo_url}`
                        : "/image/default-user.png"
                    }
                    width={45}
                    height={45}
                    alt="Photographer"
                    className="object-cover border rounded-full shadow-sm"
                  />

                  <div>
                    <p className="font-medium">{b.photographer.name}</p>
                    <p className="text-sm text-gray-600">
                      {b.photographer.email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {(b.booking_status === "PAID" ||
              b.booking_status === "IN_PROGRESS") && (
              <button
                onClick={() => downloadInvoice(b.id)}
                className="w-full px-4 py-2 mt-6 text-center text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Download Invoice
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import apiClient from "@/src/services/apiClient";

// ========================
// INTERFACE TYPES
// ========================
interface User {
  id: number;
  name: string;
  email: string;
  profile_photo: string | null;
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
  date: string;
  start_time: string;
  end_time: string;
  duration: number;
  price_type: string;
  note: string;
  total_price: number;
  booking_status: string;
  user: User;
  photographer: User | null;
  booking_addons: BookingAddon[];
}

// ========================
// PAGE
// ========================

export default function AdminBookingPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiClient.get("/api/admin/bookings");
        setBookings(res.data.data ?? []);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    load();
  }, []);

  // === FILTER DATA ===
  const filteredBookings =
    filterStatus === "ALL"
      ? bookings
      : bookings.filter((b) => b.booking_status === filterStatus);

  // === BADGE COLORS ===
  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING_PAYMENT":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "PAID":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "IN_PROGRESS":
        return "bg-purple-100 text-purple-700 border-purple-300";
      case "COMPLETED":
        return "bg-green-100 text-green-700 border-green-300";
      case "CANCELED":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="p-6 text-gray-900">
      <div className="flex flex-col justify-between gap-3 mb-8 md:flex-row md:items-center">
        <h2 className="text-3xl font-semibold">Admin — Semua Booking</h2>

        {/* FILTER DROPDOWN */}
        <select
          className="px-4 py-2 text-gray-800 bg-white border rounded-lg shadow-sm"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">Semua Status</option>
          <option value="PENDING_PAYMENT">Pending Payment</option>
          <option value="PAID">Paid</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELED">Canceled</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredBookings.map((b) => (
          <div
            key={b.id}
            className="p-5 transition-all duration-200 bg-white border shadow-sm rounded-xl hover:shadow-md"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">Booking #{b.id}</h3>
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                  b.booking_status
                )}`}
              >
                {b.booking_status.replace(/_/g, " ")}
              </span>
            </div>

            {/* USER */}
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={
                  b.user.profile_photo
                    ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${b.user.profile_photo}`
                    : "/image/default-user.png"
                }
                alt="User"
                width={48}
                height={48}
                className="object-cover border rounded-full shadow-sm"
              />

              <div>
                <p className="font-medium leading-tight">{b.user.name}</p>
                <p className="text-sm text-gray-600">{b.user.email}</p>
              </div>
            </div>

            {/* DETAILS */}
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Tanggal:</span> {b.date}
              </p>
              <p>
                <span className="font-medium">Jam:</span> {b.start_time} –{" "}
                {b.end_time} ({b.duration} jam)
              </p>
              <p>
                <span className="font-medium">Harga:</span> {b.price_type}
              </p>
              <p>
                <span className="font-medium">Catatan:</span> {b.note || "-"}
              </p>
            </div>

            {/* PRICE */}
            <p className="mt-4 text-xl font-semibold text-teal-600">
              Rp {b.total_price.toLocaleString()}
            </p>

            {/* ADDONS */}
            {b.booking_addons.length > 0 && (
              <div className="pt-4 mt-4 border-t">
                <p className="mb-2 text-sm font-semibold">Addons</p>

                <div className="space-y-1 text-sm text-gray-700">
                  {b.booking_addons.map((a) => (
                    <div key={a.id} className="flex justify-between">
                      <span>
                        {a.addon.name} × {a.quantity}
                      </span>
                      <span>Rp {a.subtotal.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PHOTOGRAPHER */}
            {b.photographer && (
              <div className="pt-4 mt-4 border-t">
                <p className="mb-2 text-sm font-semibold">Fotografer</p>

                <div className="flex items-center gap-3">
                  <Image
                    src={
                      b.photographer.profile_photo
                        ? `https://unchangefully-unmusicianly-benson.ngrok-free.dev${b.photographer.profile_photo}`
                        : "/image/default-user.png"
                    }
                    alt="Photographer"
                    width={42}
                    height={42}
                    className="object-cover border rounded-full"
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
          </div>
        ))}
      </div>
    </div>
  );
}

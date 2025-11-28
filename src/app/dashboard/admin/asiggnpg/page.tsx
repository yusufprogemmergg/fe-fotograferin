"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

interface Photographer {
  id: number;
  name: string;
  phone: string;
  email: string;
  bio: string | null;
  photo_url: string;
  category: string;
  status: string;
  price_type: string;
  city_name: string;
  price_per_hour: number;
  city: {
    id: number;
    province: string;
    name: string;
    created_at: string;
    updated_at: string;
  };
}

interface Booking {
  id: number;
  user_name: string;
  user_phone: string;
  date: string;
  start_time: string;
  end_time: string;
  total_price: number;
  booking_status: string;
  photographer_id: number | null;
}

interface Payment {
  id: number;
  payment_status: string;
  booking: Booking;
}

export default function AssignPhotographerPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [photographers, setPhotographers] = useState<Photographer[]>([]);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState<number | null>(null);

  const token = Cookies.get("token");

  // ============================
  // FETCH BOOKINGS
  // ============================
  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/payments",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      const allPayments: Payment[] = res.data.data ?? [];

      // Ambil booking dengan payment paid + belum ada fotografer
      const filtered = allPayments
        .filter((p) => p.payment_status === "paid")
        .map((p) => p.booking)
        .filter((b) => b.photographer_id === null);

      setBookings(filtered);
    } catch (err) {
      console.error("Fetch booking error:", err);
    }
  };

  // ============================
  // FETCH PHOTOGRAPHERS
  // ============================
  const fetchPhotographers = async () => {
    try {
      const res = await axios.get(
        "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/photographers",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      const data: Photographer[] = res.data ?? [];
      setPhotographers(data);
    } catch (err) {
      console.error("Fetch photographers error:", err);
    }
  };

  useEffect(() => {
    if (!token) return;

    const load = async () => {
      await fetchBookings();
      await fetchPhotographers();
      setLoading(false);
    };

    load();
  }, [token]);

  // ============================
  // ASSIGN PHOTOGRAPHER
  // ============================
  const assignPhotographer = async (bookingId: number, photographerId: number) => {
    if (!photographerId) return alert("Pilih fotografer dulu!");

    setAssigning(bookingId);

    try {
      await axios.patch(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/bookings/${bookingId}/assign-photographer`,
        { photographer_id: photographerId },
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      alert("Fotografer berhasil ditugaskan!");
      fetchBookings();
    } catch (err) {
      console.error("Assign error:", err);
      alert("Gagal assign fotografer!");
    } finally {
      setAssigning(null);
    }
  };

  return (
    <div className="p-6 text-black">
      <h2 className="mb-4 text-2xl font-bold">Assign Photographer</h2>

      {loading ? (
        <p>Loading data...</p>
      ) : bookings.length === 0 ? (
        <p>Tidak ada booking paid yang belum memiliki fotografer.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="p-4 bg-white border rounded-lg shadow-sm">
              <div className="flex justify-between mb-3">
                <p className="font-semibold">Booking ID #{b.id}</p>
                <span className="px-3 py-1 text-white bg-green-600 rounded">
                  PAID
                </span>
              </div>

              <p>Nama: {b.user_name}</p>
              <p>No HP: {b.user_phone}</p>
              <p>
                Jadwal: {b.date} • {b.start_time} - {b.end_time}
              </p>
              <p className="mt-1 font-semibold">
                Total: Rp {b.total_price.toLocaleString()}
              </p>

{/* CUSTOM DROPDOWN */}
<div className="relative mt-3">
  <label className="font-semibold">Pilih Fotografer:</label>

  <div
    className="flex items-center justify-between px-3 py-2 mt-1 bg-white border rounded cursor-pointer"
    onClick={() => {
      const box = document.getElementById(`dd-${b.id}`);
      box?.classList.toggle("hidden");
    }}
  >
    <span id={`dd-selected-${b.id}`} className="text-gray-700">
      -- Pilih Fotografer --
    </span>
    <span>▼</span>
  </div>

  {/* DROPDOWN LIST */}
  <div
    id={`dd-${b.id}`}
    className="absolute left-0 right-0 z-20 hidden mt-1 overflow-y-auto bg-white border rounded shadow-md max-h-52"
  >
    {photographers.map((pg) => (
      <div
        key={pg.id}
        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
        onClick={() => {
          // Set selected text
          const label = document.getElementById(
            `dd-selected-${b.id}`
          ) as HTMLSpanElement;
          label.textContent = `${pg.name} (${pg.phone})`;

          // Save selected ID
          (document.getElementById(`pg-${b.id}`) as HTMLInputElement).value =
            String(pg.id);

          // Close dropdown
          const box = document.getElementById(`dd-${b.id}`);
          box?.classList.add("hidden");
        }}
      >
        {pg.name} ({pg.phone})
      </div>
    ))}
  </div>

  {/* HIDDEN INPUT UNTUK MENYIMPAN ID */}
  <input id={`pg-${b.id}`} type="hidden" />
</div>


              {/* ASSIGN BUTTON */}
              <button
                onClick={() => {
                  const pgId = Number(
                    (document.getElementById(`pg-${b.id}`) as HTMLSelectElement)
                      .value
                  );
                  assignPhotographer(b.id, pgId);
                }}
                disabled={assigning === b.id}
                className="px-4 py-2 mt-3 text-white bg-blue-600 rounded hover:bg-blue-700 disabled:bg-gray-400"
              >
                {assigning === b.id ? "Assigning..." : "Assign Photographer"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Image from "next/image";

// ========================
// INTERFACES (SESUAI RESPONSE API)
// ========================

interface User {
  id: number;
  name: string;
  email: string;
  profile_photo: string | null;
  role: string;
}

interface Booking {
  id: number;
  user_id: number;
  user_name: string;
  user_phone: string;
  date: string;
  start_time: string;
  end_time: string;
  duration: number;
  price_type: string;
  base_price: number;
  total_price: number;
  note: string | null;
  photographer_id: number | null;
  booking_status: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  total_addons_price: number;
  user: User;
}

interface Payment {
  id: number;
  booking_id: number;
  order_id: string;
  amount: number;
  payment_status: string;
  expires_at: string | null;
  auto_failed_at: string | null;
  transaction_status: string | null;
  fraud_status: string | null;
  created_at: string;
  updated_at: string;
  channel: string | null;
  snap_token: string | null;
  redirect_url: string | null;
  midtrans_payload: string | null;
  proof: string | null;
  payment_method: string | null;
  options: string | null;
  booking: Booking;
}

// ========================
// PAGE
// ========================

export default function PaymentPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<number | null>(null);
  const [showProof, setShowProof] = useState<{ [key: number]: boolean }>({});
  const [filterStatus, setFilterStatus] = useState("all");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;

  const token = Cookies.get("token");

  // Fetch payments list
  const fetchPayments = async (controller?: AbortController) => {
    try {
      const res = await axios.get(
        "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/payments",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
          signal: controller?.signal,
        }
      );

      setPayments(res.data.data ?? []);
    } catch (err) {
      if (!axios.isCancel(err)) console.error("Fetch payments error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ACC PAYMENT
  const approvePayment = async (paymentId: number) => {
    setUpdating(paymentId);

    try {
      await axios.patch(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/payment/${paymentId}/status`,
        { payment_status: "paid" },
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      await fetchPayments();
    } catch (err) {
      console.error("Approve error:", err);
    } finally {
      setUpdating(null);
    }
  };

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();
    fetchPayments(controller);

    return () => controller.abort();
  }, [token]);

  // FILTER DATA
  const filteredPayments = payments.filter((item) =>
    filterStatus === "all" ? true : item.payment_status === filterStatus
  );

  // PAGINATED DATA
  const totalPages = Math.ceil(filteredPayments.length / perPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // Toggle Bukti
  const toggleProof = (id: number) => {
    setShowProof((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="p-6 text-black">
      <h2 className="mb-4 text-2xl font-bold">Payment List</h2>

      {/* FILTER */}
      <div className="flex gap-3 mb-5">
        <select
          className="px-4 py-2 border rounded"
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setCurrentPage(1); // reset halaman
          }}
        >
          <option value="all">Semua Status</option>
          <option value="in_review">Menunggu Review</option>
          <option value="paid">Sudah Dibayar</option>
          <option value="failed">Gagal</option>
        </select>
      </div>

      {loading ? (
        <p>Loading payments...</p>
      ) : paginatedPayments.length === 0 ? (
        <p>Tidak ada data pembayaran.</p>
      ) : (
        <div className="space-y-4">
          {paginatedPayments.map((p) => (
            <div
              key={p.id}
              className="p-4 text-black bg-white border rounded-lg shadow-sm"
            >
              {/* HEADER */}
              <div className="flex justify-between mb-2">
                <p className="font-semibold">Payment ID #{p.id}</p>

                <span
                  className={`px-3 py-1 rounded text-white text-sm ${
                    p.payment_status === "in_review"
                      ? "bg-yellow-500"
                      : p.payment_status === "failed"
                      ? "bg-red-500"
                      : "bg-green-600"
                  }`}
                >
                  {p.payment_status.toUpperCase()}
                </span>
              </div>

              {/* PAYMENT DETAILS */}
              <p>Booking ID: {p.booking_id}</p>
              <p>Order ID: {p.order_id}</p>
              <p>Metode: {p.payment_method ?? "-"}</p>
              <p>Opsi: {p.options ?? "-"}</p>

              {/* TOTAL */}
              <p className="mt-2 font-semibold">
                Total: Rp {p.amount.toLocaleString()}
              </p>

              {/* TANGGAL */}
              <p className="text-sm text-gray-500">
                Dibuat: {new Date(p.created_at).toLocaleString()}
              </p>

              {/* BUKTI TRANSFER */}
              {p.proof && (
                <div className="mt-4">
                  <button
                    onClick={() => toggleProof(p.id)}
                    className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
                  >
                    {showProof[p.id] ? "Sembunyikan Bukti" : "Lihat Bukti"}
                  </button>

                  {showProof[p.id] && (
                    <div className="mt-3">
                      <div className="max-w-md">
                        <Image
                          src={`https://unchangefully-unmusicianly-benson.ngrok-free.dev/uploads/payments/${p.proof}`}
                          alt="Bukti Pembayaran"
                          width={800}
                          height={800}
                          className="w-full h-auto border rounded"
                          unoptimized
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* BOOKING INFO */}
              <div className="p-3 mt-4 bg-gray-100 rounded">
                <p className="font-semibold">Booking Detail:</p>
                <p>Nama: {p.booking.user_name}</p>
                <p>No HP: {p.booking.user_phone}</p>
                <p>
                  Jadwal: {p.booking.date} • {p.booking.start_time} -{" "}
                  {p.booking.end_time}
                </p>
                <p>Total Booking: Rp {p.booking.total_price.toLocaleString()}</p>
              </div>

              {/* BUTTON ACC PAYMENT */}
              {p.payment_status === "in_review" && (
                <button
                  onClick={() => approvePayment(p.id)}
                  disabled={updating === p.id}
                  className="px-4 py-2 mt-4 text-white bg-green-600 rounded hover:bg-green-700 disabled:bg-gray-400"
                >
                  {updating === p.id ? "Processing..." : "Setujui Pembayaran"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Halaman {currentPage} / {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

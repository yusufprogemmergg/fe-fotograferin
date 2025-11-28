"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, DragEvent, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Image from "next/image";

interface PaymentData {
  id: number;
  options: "QRIS" | "BANK_TRANSFER";
  payment_status: "pending" | "paid" | "failed";
  qris_url?: string;
  expires_at: string;
  auto_failed_at: string;
}

interface PaymentResponse {
  data: PaymentData;
}

export default function PaymentPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<PaymentResponse | null>(null);
  const [showPaymentBox, setShowPaymentBox] = useState(false);
  const [countdown, setCountdown] = useState(300);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<
    "pending" | "paid" | "failed" | null
  >(null);
  const [dragActive, setDragActive] = useState(false);

  const token = Cookies.get("token");

  // Format mm:ss
  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" + s : s}`;
  };

  // Expire Payment
  const expirePayment = async () => {
    if (!paymentId) return;

    try {
      await axios.patch(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/payment/${paymentId}/expire`,
        {},
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      setPaymentStatus("failed");
      setShowPaymentBox(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!showPaymentBox) return;

    if (countdown <= 0) {
      const deferTimer = setTimeout(() => {
        expirePayment();
      }, 0);
      return () => clearTimeout(deferTimer);
    }

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showPaymentBox, countdown]);

  // Create Payment
  const handlePayment = async (method: "QRIS" | "BANK_TRANSFER") => {
    setLoading(true);

    try {
      const res = await axios.post<PaymentResponse>(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/bookings/${id}/payment`,
        { options: method, payment_method: "MANUAL" },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      const data = res.data.data;
      setResponseData(res.data);
      setPaymentId(data.id);
      setPaymentStatus("pending");
      setShowPaymentBox(true);
      setCountdown(60);
    } catch {
      alert("Gagal membuat pembayaran");
    }

    setLoading(false);
  };

  // Drag & Drop Handlers
  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        setProofFile(file);
      } else {
        alert("Please upload an image file");
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProofFile(e.target.files[0]);
    }
  };

  const handleUploadProof = async () => {
    if (!proofFile || !paymentId) return;

    const formData = new FormData();
    formData.append("proof", proofFile);

    try {
      await axios.post(
        `https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/payment/${paymentId}/upload-proof`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        }
      );

      alert("Bukti pembayaran berhasil diupload!");
      router.push("/dashboard/user/histori-booking");
    } catch {
      alert("Gagal upload bukti pembayaran");
    }
  };

  return (
    <div className="min-h-screen font-sans bg-linear-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Pembayaran Booking
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Pilih metode pembayaran yang paling nyaman untuk Anda
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="p-8 bg-white border border-gray-200 shadow-sm rounded-2xl">
              {!showPaymentBox ? (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Pilih Metode Pembayaran
                  </h2>
                  
                  <div className="grid gap-6 sm:grid-cols-2">
                    <button
                      onClick={() => handlePayment("QRIS")}
                      disabled={loading}
                      className="p-6 transition-all duration-200 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 group"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 transition-colors bg-blue-100 rounded-full group-hover:bg-blue-200">
                          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                        <h3 className="mb-2 font-semibold text-gray-900">QRIS</h3>
                        <p className="text-sm text-gray-600">Bayar dengan scan QR code</p>
                      </div>
                    </button>

                    <button
                      onClick={() => handlePayment("BANK_TRANSFER")}
                      disabled={loading}
                      className="p-6 transition-all duration-200 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 group"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 transition-colors bg-green-100 rounded-full group-hover:bg-green-200">
                          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                        </div>
                        <h3 className="mb-2 font-semibold text-gray-900">Bank Transfer</h3>
                        <p className="text-sm text-gray-600">Transfer manual ke rekening bank</p>
                      </div>
                    </button>
                  </div>

                  {loading && (
                    <div className="flex items-center justify-center py-4">
                      <svg className="w-6 h-6 mr-3 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-gray-600">Mempersiapkan pembayaran...</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {responseData?.data.options === "QRIS" 
                        ? "Pembayaran QRIS" 
                        : "Pembayaran Bank Transfer"}
                    </h2>
                    <p className="mt-2 text-gray-600">
                      Selesaikan pembayaran dalam waktu yang ditentukan
                    </p>
                  </div>

                  <div className="p-4 border border-red-200 bg-red-50 rounded-xl">
                    <div className="flex items-center justify-center space-x-3">
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-lg font-semibold text-red-600">
                        Sisa waktu: {formatTime(countdown)}
                      </span>
                    </div>
                  </div>

                  {responseData?.data.options === "QRIS" && (
                    <div className="text-center">
                      <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-2xl">
                        <Image
                          src={"/image/QRIS.png"}
                          alt="QRIS Code"
                          width={300}
                          height={300}
                          className="w-64 h-64 mx-auto"
                        />
                      </div>
                      
                      <p className="mt-4 text-gray-600">
                        Scan QR code di atas menggunakan aplikasi e-wallet atau mobile banking Anda
                      </p>
                    </div>
                  )}

{responseData?.data.options === "BANK_TRANSFER" && (
  <div className="p-6 border border-blue-200 bg-blue-50 rounded-xl">

    {/* HEADER */}
    <h3 className="mb-4 text-lg font-semibold text-blue-900">
      Instruksi Pembayaran:
    </h3>

    {/* INFORMASI BANK */}
    <div className="flex items-center p-4 mb-6 bg-white border rounded-lg">
      <Image
        src={ "/image/bca.png"}
        alt="Bank Logo"
        width={50}
        height={50}
        className="object-contain mr-4"
      />

      <div>
        <p className="text-base font-semibold text-gray-900">
          bca
        </p>

        <p className="text-sm text-gray-700">
          <span className="font-medium">No Rekening: </span>1234567890
        
        </p>

        <p className="text-sm text-gray-700">
          <span className="font-medium">Atas Nama:</span> PT.fotograferin
        </p>
      </div>
    </div>

    
    <ol className="space-y-3 text-sm text-blue-800">
      <li className="flex items-start space-x-3">
        <span className="flex items-center justify-center w-6 h-6 font-semibold text-blue-800 bg-blue-200 rounded-full shrink-0">
          1
        </span>
        <span>Transfer ke rekening yang tertera di atas.</span>
      </li>

      <li className="flex items-start space-x-3">
        <span className="flex items-center justify-center w-6 h-6 font-semibold text-blue-800 bg-blue-200 rounded-full shrink-0">
          2
        </span>
        <span>Gunakan kode unik jika tersedia.</span>
      </li>

      <li className="flex items-start space-x-3">
        <span className="flex items-center justify-center w-6 h-6 font-semibold text-blue-800 bg-blue-200 rounded-full shrink-0">
          3
        </span>
        <span>Simpan bukti transfer untuk verifikasi pembayaran.</span>
      </li>
    </ol>
  </div>
)}


                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">
                      Upload Bukti Pembayaran
                    </h3>

                    <div
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${
                        dragActive 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="file"
                        id="proof-upload"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      
                      <svg className="w-12 h-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      
                      <p className="mt-4 text-gray-600">
                        <label htmlFor="proof-upload" className="font-semibold text-blue-600 cursor-pointer hover:text-blue-500">
                          Klik untuk upload
                        </label> atau drag and drop
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        PNG, JPG, JPEG (Max. 5MB)
                      </p>

                      {proofFile && (
                        <div className="p-3 mt-4 border border-green-200 rounded-lg bg-green-50">
                          <div className="flex items-center justify-center space-x-2">
                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="font-medium text-green-800">
                              File dipilih: {proofFile.name}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleUploadProof}
                      disabled={!proofFile || paymentStatus === "failed"}
                      className="w-full py-4 px-6 mt-6 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                    >
                      {paymentStatus === "failed" ? "Pembayaran Kadaluarsa" : "Upload Bukti Pembayaran"}
                    </button>

                    {paymentStatus === "failed" && (
                      <div className="p-4 mt-4 text-center border border-red-200 rounded-lg bg-red-50">
                        <p className="font-medium text-red-800">
                          Waktu pembayaran telah habis. Silakan buat booking baru.
                        </p>
                        <button
                          onClick={() => router.push("/booking")}
                          className="px-6 py-2 mt-3 text-white transition-colors bg-red-600 rounded-lg hover:bg-red-700"
                        >
                          Buat Booking Baru
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky p-6 bg-white border border-gray-200 shadow-sm rounded-2xl top-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Informasi Pembayaran
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-gray-900">Aman & Terjamin</p>
                    <p className="mt-1 text-gray-600">Pembayaran diproses dengan aman</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-gray-900">Cepat & Mudah</p>
                    <p className="mt-1 text-gray-600">Proses pembayaran instan</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-purple-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <div>
                    <p className="font-medium text-gray-900">Multi Metode</p>
                    <p className="mt-1 text-gray-600">Berbagai pilihan pembayaran</p>
                  </div>
                </div>
              </div>

              <div className="p-4 mt-6 border border-yellow-200 rounded-lg bg-yellow-50">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-sm text-yellow-800">
                    <p className="font-medium">Butuh Bantuan?</p>
                    <p className="mt-1">Hubungi customer service jika mengalami kendala</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
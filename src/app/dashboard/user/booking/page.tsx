"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

interface Addon {
  id: number;
  name: string;
  price: number;
}

interface BookingFormElements extends HTMLFormControlsCollection {
  user_phone: HTMLInputElement;
  date: HTMLInputElement;
  start_time: HTMLInputElement;
  end_time: HTMLInputElement;
  price_type: HTMLSelectElement;
  note: HTMLTextAreaElement;
}

interface BookingForm extends HTMLFormElement {
  elements: BookingFormElements;
}

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<
    { addon_id: number; quantity: number }[]
  >([]);
  const [formData, setFormData] = useState({
    date: "",
    start_time: "",
    end_time: "",
    price_type: "professional"
  });

  useEffect(() => {
    const fetchAddons = async () => {
      try {
        const token = Cookies.get("token");
        const res = await axios.get(
          "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/addons",
          {
            headers: {
              Accept: "application/json",
              "ngrok-skip-browser-warning": "1",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setAddons(res.data.data);
      } catch (error) {
        console.log("Error fetching addons:", error);
      }
    };
    fetchAddons();
  }, []);

  // Calculate duration in hours
  const calculateDuration = () => {
    if (!formData.start_time || !formData.end_time) return 0;
    
    const [startHour, startMinute] = formData.start_time.split(':').map(Number);
    const [endHour, endMinute] = formData.end_time.split(':').map(Number);
    
    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;
    
    let durationMinutes = endTotalMinutes - startTotalMinutes;
    
    // Handle overnight booking (if end time is earlier than start time, assume next day)
    if (durationMinutes < 0) {
      durationMinutes += 24 * 60; // Add 24 hours
    }
    
    return durationMinutes / 60; // Convert to hours
  };

  // Calculate base price based on duration and price type
  const calculateBasePrice = () => {
    const duration = calculateDuration();
    const hourlyRate = formData.price_type === "professional" ? 500000 : 250000;
    return duration * hourlyRate;
  };

  // Calculate total addons price
  const calculateTotalAddonsPrice = () => {
    return selectedAddons.reduce((total, selectedAddon) => {
      const addon = addons.find(a => a.id === selectedAddon.addon_id);
      return total + (addon ? addon.price * selectedAddon.quantity : 0);
    }, 0);
  };

  // Calculate total price
  const calculateTotalPrice = () => {
    return calculateBasePrice() + calculateTotalAddonsPrice();
  };

  const updateQuantity = (addon_id: number, quantity: number) => {
    setSelectedAddons((prev) => {
      if (quantity === 0) {
        return prev.filter((item) => item.addon_id !== addon_id);
      }
      const existing = prev.find((item) => item.addon_id === addon_id);
      if (existing) {
        return prev.map((item) =>
          item.addon_id === addon_id ? { ...item, quantity } : item
        );
      }
      return [...prev, { addon_id, quantity }];
    });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBooking = async (e: React.FormEvent<BookingForm>) => {
    e.preventDefault();
    setLoading(true);

    const token = Cookies.get("token");
    const form = e.currentTarget;

    const data = {
      user_phone: form.elements.user_phone.value,
      date: form.elements.date.value,
      start_time: form.elements.start_time.value,
      end_time: form.elements.end_time.value,
      price_type: form.elements.price_type.value,
      note: form.elements.note.value,
      addons: selectedAddons,
    };

    try {
      const res = await axios.post(
        "https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/bookings",
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "ngrok-skip-browser-warning": "1",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const bookingId = res.data.data.id;
      window.location.href = `booking/payment/${bookingId}`;
    } catch (err) {
      console.log("ERROR:", err);
      alert("Booking gagal. Coba lagi.");
    }
    setLoading(false);
  };

  const duration = calculateDuration();
  const basePrice = calculateBasePrice();
  const addonsPrice = calculateTotalAddonsPrice();
  const totalPrice = calculateTotalPrice();

  return (
    <div className="min-h-screen font-sans bg-linear-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Buat Booking
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Isi form berikut untuk melakukan reservasi
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="p-8 bg-white border border-gray-200 shadow-sm rounded-2xl">
              {success && (
                <div className="p-4 mb-6 border border-green-200 bg-green-50 rounded-xl">
                  <div className="flex items-center">
                    <div className="shrink-0">
                      <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-green-800">
                        Booking berhasil! Kami akan menghubungi Anda segera.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleBooking} className="space-y-6">
                {/* Contact & Date Section */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800">
                      Nomor Telepon
                    </label>
                    <input
                      name="user_phone"
                      required
                      className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="081234567890"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700">
                      Tanggal Booking
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleFormChange}
                      required
                      className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Time Section */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">
                      Jam Mulai
                    </label>
                    <input
                      type="time"
                      name="start_time"
                      value={formData.start_time}
                      onChange={handleFormChange}
                      required
                      className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700">
                      Jam Selesai
                    </label>
                    <input
                      type="time"
                      name="end_time"
                      value={formData.end_time}
                      onChange={handleFormChange}
                      required
                      className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Price Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Tipe Harga
                  </label>
                  <select
                    name="price_type"
                    value={formData.price_type}
                    onChange={handleFormChange}
                    required
                    className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="professional">Professional - Rp 500.000/jam</option>
                    <option value="normal">Normal - Rp 250.000/jam</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Catatan
                  </label>
                  <textarea
                    name="note"
                    rows={3}
                    className="w-full p-3 mt-2 text-gray-800 transition duration-200 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Tulis catatan khusus atau permintaan tambahan..."
                  ></textarea>
                </div>

                {/* Addons Section */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Layanan Tambahan
                  </h3>
                  
                  <div className="space-y-3">
                    {addons.map((addon) => {
                      const selected = selectedAddons.find(a => a.addon_id === addon.id);
                      const quantity = selected?.quantity || 0;

                      return (
                        <div
                          key={addon.id}
                          className="flex items-center justify-between p-4 transition duration-200 border border-gray-200 rounded-lg hover:border-blue-300"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900">
                                {addon.name}
                              </h4>
                              <p className="mt-1 text-sm text-gray-600">
                                Rp {addon.price.toLocaleString('id-ID')}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <button
                              type="button"
                              onClick={() => updateQuantity(addon.id, Math.max(0, quantity - 1))}
                              className="flex items-center justify-center w-8 h-8 transition duration-200 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                              <span className="text-gray-600">−</span>
                            </button>
                            
                            <span className="w-12 font-medium text-center text-gray-900">
                              {quantity}
                            </span>
                            
                            <button
                              type="button"
                              onClick={() => updateQuantity(addon.id, quantity + 1)}
                              className="flex items-center justify-center w-8 h-8 transition duration-200 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                              <span className="text-gray-600">+</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading || duration <= 0}
                    className="w-full py-4 px-6 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-3 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Memproses...
                      </div>
                    ) : (
                      "Lanjutkan ke Pembayaran"
                    )}
                  </button>
                  
                  {duration <= 0 && formData.start_time && formData.end_time && (
                    <p className="mt-2 text-sm text-center text-red-600">
                      Durasi booking tidak valid. Pastikan jam selesai setelah jam mulai.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky p-6 bg-white border border-gray-200 shadow-sm rounded-2xl top-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Ringkasan Booking
              </h3>
              
              <div className="space-y-3 text-sm">
                {/* Duration */}
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Durasi</span>
                  <span className="font-medium text-gray-900">
                    {duration > 0 ? `${duration.toFixed(1)} jam` : 'Belum diatur'}
                  </span>
                </div>

                {/* Price Type */}
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Tipe Harga</span>
                  <span className="font-medium text-gray-900">
                    {formData.price_type === 'professional' ? 'Professional' : 'Normal'}
                  </span>
                </div>

                {/* Base Price */}
                {duration > 0 && (
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Biaya Sewa</span>
                    <span className="font-medium text-gray-900">
                      Rp {basePrice.toLocaleString('id-ID')}
                    </span>
                  </div>
                )}

                {/* Price Breakdown */}
                {duration > 0 && (
                  <div className="pl-4 text-xs text-gray-500 border-l-2 border-gray-200">
                    <div className="flex justify-between">
                      <span>{formData.price_type === 'professional' ? 'Rp 500.000' : 'Rp 250.000'} × {duration.toFixed(1)} jam</span>
                      <span>Rp {basePrice.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                )}
                
                {/* Addons */}
                {selectedAddons.length > 0 && (
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between py-1">
                      <span className="text-gray-600">Layanan Tambahan</span>
                      <span className="font-medium text-gray-900">
                        Rp {addonsPrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                    
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-200">
                      {selectedAddons.map(selectedAddon => {
                        const addon = addons.find(a => a.id === selectedAddon.addon_id);
                        if (!addon) return null;
                        
                        return (
                          <div key={addon.id} className="flex justify-between text-xs text-gray-500">
                            <span>{addon.name} × {selectedAddon.quantity}</span>
                            <span>Rp {(addon.price * selectedAddon.quantity).toLocaleString('id-ID')}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {/* Total Price */}
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between py-2">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-blue-600">
                      {totalPrice > 0 ? 
                        `Rp ${totalPrice.toLocaleString('id-ID')}` : 
                        'Menunggu input'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="p-4 mt-6 border border-blue-200 rounded-lg bg-blue-50">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Informasi Harga</p>
                    <p className="mt-1">
                      <strong>Professional:</strong> Rp 500.000/jam<br/>
                      <strong>Normal:</strong> Rp 250.000/jam
                    </p>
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
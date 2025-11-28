"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import Image from "next/image";
import Cookies from "js-cookie";

interface City {
  id: number;
  province: string;
  name: string;
  created_at: string;
  updated_at: string;
}

interface Photographer {
  id: number;
  name: string;
  phone: string;
  email: string;
  bio: string;
  photo_url: string;
  category: string;
  status: string;
  price_type: string;
  city_name: string;
  price_per_hour: number;
  city: City;
}

export default function PhotographersPage() {
  const [photographers, setPhotographers] = useState<Photographer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    bio: "",
    city_id: "",
    category: "",
    price_type: "",
    price_per_hour: "",
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const [citySearch, setCitySearch] = useState("");
  const [cityResults, setCityResults] = useState<City[]>([]);
  const [cityLoading, setCityLoading] = useState(false);

  const token = Cookies.get("token");
  const BASE_URL = "https://unchangefully-unmusicianly-benson.ngrok-free.dev";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/photographers`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "1",
          },
        });

        const result = Array.isArray(res.data) ? res.data : res.data.data;
        setPhotographers(result || []);
      } catch {
        setError("Gagal mengambil data fotografer");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const fetchCities = async (keyword: string) => {
    if (!keyword) {
      setCityResults([]);
      return;
    }

    setCityLoading(true);

    try {
      const res = await axios.get(`${BASE_URL}/api/cities?search=${keyword}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "1",
        },
      });

      setCityResults(Array.isArray(res.data) ? res.data : res.data.data);
    } catch (err) {
      console.log("Error fetch cities:", err);
    } finally {
      setCityLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => fetchCities(citySearch), 400);
    return () => clearTimeout(delay);
  }, [citySearch]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!photoFile) {
      alert("Foto wajib diupload!");
      return;
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("phone", form.phone);
    fd.append("email", form.email);
    fd.append("bio", form.bio);
    fd.append("photo_url", photoFile);
    fd.append("city_id", form.city_id);
    fd.append("category", form.category);
    fd.append("price_type", form.price_type);
    fd.append("price_per_hour", form.price_per_hour);

    try {
      await axios.post(`${BASE_URL}/api/photographers`, fd, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Photographer berhasil ditambahkan");
      setShowModal(false);
      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Gagal menambah photographer");
    }
  };

  if (loading) return <p className="py-10 text-center">Loading...</p>;
  if (error) return <p className="py-10 text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 mx-auto max-w-7xl">

      {/* Title + Add Button */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Daftar Fotografer</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          + Add Photographer
        </button>
      </div>

      {/* TABLE */}
      <div className="w-full bg-[#1E1E1E] text-white rounded-xl overflow-hidden">
        <div className="grid grid-cols-6 py-4 px-6 bg-[#111] border-b border-gray-700 text-sm font-semibold">
          <p>User</p>
          <p>Category</p>
          <p>Status</p>
          <p>City</p>
          <p>Price / Hour</p>
          <p>Phone</p>
        </div>

        {photographers.map((p) => (
          <div
            key={p.id}
            className="grid grid-cols-6 items-center px-6 py-5 border-b border-gray-700 hover:bg-[#2a2a2a] transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 overflow-hidden rounded-full">
                <Image
                  src={`${BASE_URL}${p.photo_url}`}
                  width={40}
                  height={40}
                  alt={p.name}
                  className="object-cover"
                />
              </div>
              <span className="font-medium">{p.name}</span>
            </div>

            <p className="capitalize">{p.category}</p>

            <p>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  p.status === "available"
                    ? "bg-green-300 text-green-800"
                    : p.status === "busy"
                    ? "bg-red-300 text-red-800"
                    : "bg-gray-300 text-gray-800"
                }`}
              >
                {p.status}
              </span>
            </p>

            <p>{p.city_name}</p>

            <p>Rp {p.price_per_hour.toLocaleString("id-ID")}</p>

            <p>{p.phone}</p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 bg-black/70 backdrop-blur-sm">
          <div className="w-[500px] bg-white text-black p-6 rounded-xl shadow-xl">

            <h2 className="mb-4 text-xl font-bold">Tambah Photographer</h2>

            <form onSubmit={handleSubmit} className="space-y-3">

              <input type="text" name="name" placeholder="Name"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <input type="text" name="phone" placeholder="Phone"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <input type="email" name="email" placeholder="Email"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <textarea name="bio" placeholder="Bio"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <input type="file" accept="image/*"
                className="w-full p-2 border rounded" onChange={handleFile} />

              {/* City Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari kota..."
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  className="w-full p-2 border rounded"
                />

                {cityLoading && (
                  <p className="mt-1 text-sm text-gray-500">Loading...</p>
                )}

                {cityResults.length > 0 && (
                  <div className="absolute left-0 right-0 z-20 overflow-y-auto bg-white border rounded shadow max-h-60">
                    {cityResults.map((city) => (
                      <div
                        key={city.id}
                        className="p-2 cursor-pointer hover:bg-gray-200"
                        onClick={() => {
                          setForm({ ...form, city_id: city.id.toString() });
                          setCitySearch(city.name);
                          setCityResults([]);
                        }}
                      >
                        <p className="font-medium">{city.name}</p>
                        <p className="text-xs text-gray-500">{city.province}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <input type="text" name="category" placeholder="Category"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <input type="text" name="price_type" placeholder="Price Type"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <input type="number" name="price_per_hour" placeholder="Price per hour"
                className="w-full p-2 border rounded" onChange={handleChange} />

              <div className="flex justify-end gap-3 mt-4">
                <button type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-white bg-gray-400 rounded-lg">
                  Cancel
                </button>

                <button type="submit"
                  className="px-4 py-2 text-white bg-blue-600 rounded-lg">
                  Submit
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}

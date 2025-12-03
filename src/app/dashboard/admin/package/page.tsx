"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import Cookies from "js-cookie";

interface Package {
  id: number;
  name: string;
  description: string;
  price: number;
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const token = Cookies.get("token");
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL;

  // ===== GET DATA PACKAGES =====
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/packages`, {
          headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "1" },
        });
        setPackages(res.data.data || []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${BASE_URL}/packages`,
        { name: form.name, description: form.description, price: Number(form.price) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPackages([res.data.data, ...packages]);
      setShowForm(false);
      setForm({ name: "", description: "", price: "" });
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus paket ini?")) return;
    try {
      await axios.delete(`${BASE_URL}/packages/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPackages(packages.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // ===== PAGINATION =====
  const totalPages = Math.ceil(packages.length / itemsPerPage);
  const currentItems = packages.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (loading) return <p className="py-10 text-center text-gray-800">Loading...</p>;

  return (
    <div className="p-6 mx-auto space-y-6 text-gray-800 max-w-7xl">
      {/* HEADER & ADD BUTTON */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Packages</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 text-white bg-blue-500 rounded-lg shadow hover:bg-blue-600"
        >
          {showForm ? "Tutup Form" : "+ Tambah Package"}
        </button>
      </div>

      {/* ADD FORM */}
      {showForm && (
        <div className="p-4 bg-white border border-gray-200 shadow-sm rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-gray-600">Tambah Package Baru</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block mb-1 text-xs font-medium text-gray-600">Nama *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Nama package"
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-medium text-gray-600">Harga *</label>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block mb-1 text-xs font-medium text-gray-600">Deskripsi</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Deskripsi singkat..."
                  rows={2}
                  className="w-full p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => { setShowForm(false); setForm({ name: "", description: "", price: "" }); }}
                className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded hover:bg-gray-200"
              >
                Batal
              </button>
              <button type="submit" className="px-4 py-2 text-sm text-white bg-blue-500 rounded hover:bg-blue-600">
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TABLE */}
      <div className="overflow-x-auto border border-gray-300 shadow-sm rounded-xl">
        <table className="w-full text-sm text-gray-500">
          <thead className="bg-blue-50">
            <tr>
              <th className="p-4 text-left">Nama</th>
              <th className="p-4 text-left">Deskripsi</th>
              <th className="p-4 text-left">Harga</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {currentItems.map((p) => (
              <tr key={p.id} className="transition border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-medium">{p.name}</td>
                <td className="p-4">{p.description}</td>
                <td className="p-4">Rp {Number(p.price).toLocaleString("id-ID")}</td>
                <td className="p-4 space-x-1 text-center">
                  <button
                    onClick={() => alert(`Edit ${p.name}`)}
                    className="px-2 py-1 text-xs text-white bg-yellow-300 rounded hover:bg-yellow-400"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-2 py-1 text-xs text-white bg-red-300 rounded hover:bg-red-400"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            {currentItems.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-400">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-start gap-2 mt-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-2 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-2 py-1 text-sm rounded ${i + 1 === currentPage ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            {i + 1}
          </button>
        ))}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-2 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

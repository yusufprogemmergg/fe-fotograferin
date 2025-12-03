"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import axios from "axios";
import { Photographer, TypeFG, Package, City } from "@/src/types/fotografer";
import CitySearch from "./citysearch";

interface PhotographerFormProps {
  mode: 'add' | 'edit';
  initialData?: Photographer | null;
  types: TypeFG[];
  packages: Package[];
  token: string;
  BASE_URL: string;
  onSubmit: (formData: FormData) => Promise<void>;
  onCancel: () => void;
  onSuccess?: () => void;
}

export default function PhotographerForm({
  mode,
  initialData,
  types,
  packages,
  token,
  BASE_URL,
  onSubmit,
  onCancel,
  onSuccess
}: PhotographerFormProps) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    phone: initialData?.phone || "",
    email: initialData?.email || "",
    bio: initialData?.bio || "",
    city_id: initialData?.city?.id?.toString() || "",
    type_id: initialData?.type?.id?.toString() || "",
    package_id: initialData?.package?.id?.toString() || "",
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [qrisFile, setQrisFile] = useState<File | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(initialData?.city || null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhotoFile = (e: ChangeEvent<HTMLInputElement>) => 
    e.target.files && setPhotoFile(e.target.files[0]);

  const handleQrisFile = (e: ChangeEvent<HTMLInputElement>) => 
    e.target.files && setQrisFile(e.target.files[0]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("phone", form.phone);
    fd.append("email", form.email);
    fd.append("bio", form.bio);
    fd.append("city_id", selectedCity?.id.toString() || "");
    fd.append("type_id", form.type_id);
    fd.append("package_id", form.package_id);
    
    if (mode === 'add' && !photoFile) {
      alert("Foto profil wajib diupload!");
      setLoading(false);
      return;
    }
    
    if (mode === 'add' && !qrisFile) {
      alert("QRIS wajib diupload!");
      setLoading(false);
      return;
    }

    if (photoFile) fd.append("photo_url", photoFile);
    if (qrisFile) fd.append("qris", qrisFile);

    try {
      await onSubmit(fd);
      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      bio: "",
      city_id: "",
      type_id: "",
      package_id: "",
    });
    setPhotoFile(null);
    setQrisFile(null);
    setSelectedCity(null);
  };

  return (
    <div className="p-4 bg-white border border-gray-200 shadow-sm rounded-xl">
      <h2 className="mb-4 text-lg font-semibold text-gray-600">
        {mode === 'add' ? 'Tambah Fotografer Baru' : 'Edit Fotografer'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* FOTO */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">
              Foto Profil {mode === 'add' && '*'}
            </label>
            <label className="flex items-center justify-center w-full p-2 text-sm text-gray-500 border border-gray-300 rounded cursor-pointer hover:bg-blue-50">
              {photoFile ? photoFile.name : initialData?.photo_url ? "File sudah ada (opsional)" : "Pilih file"}
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoFile} 
                className="hidden" 
                required={mode === 'add'}
              />
            </label>
            {initialData?.photo_url && !photoFile && (
              <p className="mt-1 text-xs text-gray-500">Foto saat ini akan tetap digunakan</p>
            )}
          </div>

          {/* QRIS */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">
              QRIS {mode === 'add' && '*'}
            </label>
            <label className="flex items-center justify-center w-full p-2 text-sm text-gray-500 border border-gray-300 rounded cursor-pointer hover:bg-blue-50">
              {qrisFile ? qrisFile.name : initialData?.qris ? "File sudah ada (opsional)" : "Pilih file"}
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleQrisFile} 
                className="hidden" 
                required={mode === 'add'}
              />
            </label>
            {initialData?.qris && !qrisFile && (
              <p className="mt-1 text-xs text-gray-500">QRIS saat ini akan tetap digunakan</p>
            )}
          </div>

          {/* NAMA */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">Nama *</label>
            <input 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              placeholder="Nama lengkap" 
              className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
              required 
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">Email *</label>
            <input 
              name="email" 
              type="email" 
              value={form.email} 
              onChange={handleChange} 
              placeholder="email@example.com" 
              className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
              required 
            />
          </div>

          {/* TELEPON */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">Telepon</label>
            <input 
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              placeholder="0812-3456-7890" 
              className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
            />
          </div>

          {/* TIPE */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">Tipe *</label>
            <select 
              name="type_id" 
              value={form.type_id} 
              onChange={handleChange} 
              className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
              required
            >
              <option value="">Pilih Tipe</option>
              {types.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          {/* PAKET */}
          <div>
            <label className="block mb-1 text-xs font-medium text-gray-600">Paket *</label>
            <select 
              name="package_id" 
              value={form.package_id} 
              onChange={handleChange} 
              className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
              required
            >
              <option value="">Pilih Paket</option>
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} - Rp {p.price.toLocaleString("id-ID")}
                </option>
              ))}
            </select>
          </div>

          {/* CITY SEARCH COMPONENT */}
          <CitySearch 
            selectedCity={selectedCity}
            onCitySelect={setSelectedCity}
            token={token}
            BASE_URL={BASE_URL}
          />

          {/* BIO */}
          <div className="md:col-span-2">
            <label className="block mb-1 text-xs font-medium text-gray-600">Bio</label>
            <textarea 
              name="bio" 
              value={form.bio} 
              onChange={handleChange} 
              placeholder="Deskripsi singkat..." 
              rows={2} 
              className="w-full p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-1 focus:ring-blue-400" 
            />
          </div>
        </div>

        {/* BUTTON */}
        <div className="flex justify-end gap-2 pt-2">
          <button 
            type="button" 
            onClick={() => {
              onCancel();
              resetForm();
            }} 
            className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded hover:bg-gray-200"
            disabled={loading}
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="px-4 py-2 text-sm text-white bg-blue-500 rounded hover:bg-blue-600 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Memproses...' : mode === 'add' ? 'Simpan' : 'Update'}
          </button>
        </div>
      </form>
    </div>
  );
}
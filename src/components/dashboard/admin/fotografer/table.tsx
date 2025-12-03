"use client";

import { useState } from "react";
import Image from "next/image";
import { Photographer } from "@/src/types/fotografer";

interface PhotographersTableProps {
  photographers: Photographer[];
  onEdit: (photographer: Photographer) => void;
  onDelete: (photographer: Photographer) => void;
  BASE_URL: string;
  itemsPerPage?: number;
}

export default function PhotographersTable({
  photographers,
  onEdit,
  onDelete,
  BASE_URL,
  itemsPerPage = 10
}: PhotographersTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(photographers.length / itemsPerPage);
  const currentItems = photographers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-4">
      {/* TABLE */}
      <div className="overflow-x-auto border border-gray-300 shadow-sm rounded-xl">
        <table className="w-full text-sm text-gray-500">
          <thead className="bg-blue-50">
            <tr>
              <th className="p-4 text-left">Fotografer</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Kota</th>
              <th className="p-2 text-left">Package</th>
              <th className="p-2 text-left">Kontak</th>
              <th className="p-2 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {currentItems.map((p) => (
              <tr key={p.id} className="transition border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 overflow-hidden bg-gray-200 rounded-full">
                      <Image 
                        src={p.photo_url ? `${BASE_URL}${p.photo_url}` : "/noimg.png"} 
                        width={32} 
                        height={32} 
                        alt={p.name} 
                        className="object-cover w-full h-full" 
                      />
                    </div>
                    <p className="font-medium">{p.name}</p>
                  </div>
                </td>
                <td className="p-2">
                  <p className="text-xs text-gray-500">{p.email}</p>
                </td>
                <td className="p-2">
                  <span className="px-2 py-0.5 text-xs text-blue-500 bg-blue-100 rounded-full">
                    {p.type?.name || "-"}
                  </span>
                </td>
                <td className="p-2">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    p.status === "AVAILABLE" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-2">
                  <p className="font-medium">{p.city?.name || "-"}</p>
                </td>
                <td className="p-2">
                  <p className="font-medium">{p.package?.name || "-"}</p>
                </td>
                <td className="p-2">
                  <p className="text-xs">{p.phone || "-"}</p>
                </td>
                <td className="p-2 space-x-1 text-center">
                  <button 
                    onClick={() => onEdit(p)} 
                    className="px-2 py-1 text-xs text-white bg-yellow-500 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDelete(p)} 
                    className="px-2 py-1 text-xs text-white bg-red-500 rounded hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            {currentItems.length === 0 && (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-400">
                  Tidak ada data
                </td>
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
          className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrentPage(i + 1)} 
            className={`px-3 py-1 text-sm rounded ${
              i + 1 === currentPage 
                ? "bg-blue-500 text-white" 
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button 
          disabled={currentPage === totalPages} 
          onClick={() => setCurrentPage(currentPage + 1)} 
          className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}
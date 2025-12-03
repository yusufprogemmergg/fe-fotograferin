"use client";

import { Photographer } from "@/src/types/fotografer";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  photographer: Photographer | null;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteConfirmationModal({
  isOpen,
  photographer,
  onConfirm,
  onCancel,
  loading = false
}: DeleteConfirmationModalProps) {
  if (!isOpen || !photographer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* BACKDROP */}
      <div 
        className="fixed inset-0 w-full h-full bg-black/50" 
        onClick={onCancel}
      />

      {/* MODAL CONTENT */}
      <div className="relative z-50 p-6 bg-white rounded-lg shadow-xl w-96">
        <div className="mb-4">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-red-100 rounded-full">
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.98-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="mb-2 text-lg font-semibold text-center text-gray-700">Konfirmasi Hapus</h2>
          <p className="mb-4 text-sm text-center text-gray-600">
            Apakah kamu yakin ingin menghapus <span className="font-medium">{photographer.name}</span>?
            <br />
            <span className="text-xs text-gray-500">Data yang dihapus tidak dapat dikembalikan</span>
          </p>
        </div>
        <div className="flex justify-end gap-3">
          <button 
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-sm text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
          >
            Batal
          </button>
          <button 
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-sm text-white transition-colors bg-red-500 rounded-lg hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import CustomAlert from "@/src/components/ui/CustomAlert";
import useAlert from "@/src/hooks/useAlert";
import PhotographerForm from "@/src/components/dashboard/admin/fotografer/form-add";
import FilterSearchBar from "@/src/components/dashboard/admin/fotografer/search-filter";
import PhotographersTable from "@/src/components/dashboard/admin/fotografer/table";
import DeleteConfirmationModal from "@/src/components/dashboard/admin/fotografer/dellete";
import { Photographer, TypeFG, Package } from "@/src/types/fotografer";

export default function PhotographersPage() {
  const [photographers, setPhotographers] = useState<Photographer[]>([]);
  const [loading, setLoading] = useState(true);
  const { alert, showAlert, hideAlert } = useAlert();

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editingPhotographer, setEditingPhotographer] = useState<Photographer | null>(null);

  // Data states
  const [types, setTypes] = useState<TypeFG[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);

  // Filter states
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [packageFilter, setPackageFilter] = useState("");

  // Delete modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePhotographer, setDeletePhotographer] = useState<Photographer | null>(null);
  const [deleting, setDeleting] = useState(false);

  const token = Cookies.get("token");
  const BASE_URL = "https://unchangefully-unmusicianly-benson.ngrok-free.dev";

  // ===== INITIAL DATA FETCH =====
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [photographersRes, typesRes, packagesRes] = await Promise.all([
          axios.get(`${BASE_URL}/api/photographers`, {
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "1",
            },
          }),
          axios.get(`${BASE_URL}/api/photographer-types`, {
            headers: { 
              Authorization: `Bearer ${token}`, 
              "ngrok-skip-browser-warning": "1" 
            },
          }),
          axios.get(`${BASE_URL}/api/packages`, {
            headers: { 
              Authorization: `Bearer ${token}`, 
              "ngrok-skip-browser-warning": "1" 
            },
          })
        ]);

        setPhotographers(photographersRes.data.data);
        setTypes(typesRes.data.data);
        setPackages(packagesRes.data.data);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        showAlert("error", "Gagal mengambil data fotografer");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // ===== FILTER PHOTOGRAPHERS =====
  const filteredPhotographers = photographers.filter((p) => {
    return (
      (p.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        p.email.toLowerCase().includes(searchKeyword.toLowerCase())) &&
      (statusFilter ? p.status === statusFilter : true) &&
      (typeFilter ? p.type?.id.toString() === typeFilter : true) &&
      (packageFilter ? p.package?.id.toString() === packageFilter : true)
    );
  });

  // ===== FORM HANDLERS =====
  const handleAddSubmit = async (formData: FormData) => {
    try {
      const res = await axios.post(`${BASE_URL}/api/photographers`, formData, {
        headers: { 
          Authorization: `Bearer ${token}`, 
          "Content-Type": "multipart/form-data" 
        },
      });
      
      showAlert("success", `Berhasil menambah fotografer`);
      setPhotographers([res.data.data, ...photographers]);
      setShowForm(false);
      return res.data;
    } catch (error) {
      console.error("Gagal menambah fotografer:", error);
      showAlert("error", "Gagal menambah fotografer");
      throw error;
    }
  };

  const handleEditSubmit = async (formData: FormData) => {
    if (!editingPhotographer) return;

    try {
      const res = await axios.put(`${BASE_URL}/api/photographers/${editingPhotographer.id}`, formData, {
        headers: { 
          Authorization: `Bearer ${token}`, 
          "Content-Type": "multipart/form-data" 
        },
      });
      
      showAlert("success", `Berhasil update fotografer`);
      setPhotographers(prev =>
        prev.map(p => p.id === editingPhotographer.id ? res.data.data : p)
      );
      setEditingPhotographer(null);
      return res.data;
    } catch (error) {
      console.error("Gagal update fotografer:", error);
      showAlert("error", "Gagal update fotografer");
      throw error;
    }
  };

  const handleEdit = (photographer: Photographer) => {
    setEditingPhotographer(photographer);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingPhotographer(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingPhotographer(null);
  };

  // ===== DELETE HANDLER =====
  const handleDeleteClick = (photographer: Photographer) => {
    setDeletePhotographer(photographer);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletePhotographer || !token) return;

    setDeleting(true);
    try {
      await axios.delete(`${BASE_URL}/api/photographers/${deletePhotographer.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      showAlert("success", `Berhasil menghapus ${deletePhotographer.name}`);
      setPhotographers(prev => prev.filter(p => p.id !== deletePhotographer.id));
      setShowDeleteModal(false);
    } catch (error) {
      console.error("Gagal menghapus fotografer:", error);
      showAlert("error", "Gagal menghapus fotografer");
    } finally {
      setDeleting(false);
      setDeletePhotographer(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeletePhotographer(null);
  };

  if (loading) return <p className="py-10 text-center text-gray-800">Loading...</p>;

  return (
    <div className="p-6 mx-auto space-y-6 text-gray-800 max-w-7xl">
      {/* Custom Alert */}
      <CustomAlert
        type={alert.type}
        message={alert.message}
        show={alert.show}
        onClose={hideAlert}
        duration={3000}
      />

      {/* HEADER & ADD BUTTON */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Daftar Fotografer</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 text-white bg-blue-500 rounded-lg shadow hover:bg-blue-600"
        >
          + Tambah Fotografer
        </button>
      </div>

      {/* ADD FORM */}
      {showForm && !editingPhotographer && (
        <PhotographerForm
          mode="add"
          types={types}
          packages={packages}
          token={token || ""}
          BASE_URL={BASE_URL}
          onSubmit={handleAddSubmit}
          onCancel={handleCancelForm}
          onSuccess={handleFormSuccess}
        />
      )}

      {/* EDIT FORM */}
      {editingPhotographer && (
        <PhotographerForm
          mode="edit"
          initialData={editingPhotographer}
          types={types}
          packages={packages}
          token={token || ""}
          BASE_URL={BASE_URL}
          onSubmit={handleEditSubmit}
          onCancel={handleCancelForm}
          onSuccess={handleFormSuccess}
        />
      )}

      {/* DELETE MODAL */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        photographer={deletePhotographer}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        loading={deleting}
      />

      {/* SEARCH & FILTER */}
      <FilterSearchBar
        searchKeyword={searchKeyword}
        onSearchChange={setSearchKeyword}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        packageFilter={packageFilter}
        onPackageFilterChange={setPackageFilter}
        types={types}
        packages={packages}
      />

      {/* TABLE */}
      <PhotographersTable
        photographers={filteredPhotographers}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        BASE_URL={BASE_URL}
        itemsPerPage={10}
      />
    </div>
  );
}
"use client";

import { TypeFG, Package } from "@/src/types/fotografer";

interface FilterSearchBarProps {
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  typeFilter: string;
  onTypeFilterChange: (value: string) => void;
  packageFilter: string;
  onPackageFilterChange: (value: string) => void;
  types: TypeFG[];
  packages: Package[];
}

export default function FilterSearchBar({
  searchKeyword,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  packageFilter,
  onPackageFilterChange,
  types,
  packages
}: FilterSearchBarProps) {
  return (
    <div className="flex flex-col gap-2 mb-4 md:flex-row md:items-center md:justify-start">
      <input 
        type="text" 
        placeholder="Search by name/email..." 
        value={searchKeyword} 
        onChange={(e) => onSearchChange(e.target.value)} 
        className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
      />
      <select 
        value={statusFilter} 
        onChange={(e) => onStatusFilterChange(e.target.value)} 
        className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
      >
        <option value="">All Status</option>
        <option value="AVAILABLE">Available</option>
        <option value="UNAVAILABLE">Unavailable</option>
      </select>
      <select 
        value={typeFilter} 
        onChange={(e) => onTypeFilterChange(e.target.value)} 
        className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
      >
        <option value="">All Types</option>
        {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>
      <select 
        value={packageFilter} 
        onChange={(e) => onPackageFilterChange(e.target.value)} 
        className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
      >
        <option value="">All Packages</option>
        {packages.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
    </div>
  );
}
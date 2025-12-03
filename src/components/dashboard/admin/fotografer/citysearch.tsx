"use client";

import { useState, useEffect, ChangeEvent } from "react";
import axios from "axios";
import { City } from "@/src/types/fotografer";

interface CitySearchProps {
  selectedCity: City | null;
  onCitySelect: (city: City | null) => void;
  token: string;
  BASE_URL: string;
}

export default function CitySearch({ selectedCity, onCitySelect, token, BASE_URL }: CitySearchProps) {
  const [citySearch, setCitySearch] = useState(
    selectedCity ? `${selectedCity.name}, ${selectedCity.province}` : ""
  );
  const [cityResults, setCityResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCities = async (keyword: string) => {
    if (!keyword.trim()) {
      setCityResults([]);
      return;
    }
    
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/city?search=${keyword}`, {
        headers: { 
          Authorization: `Bearer ${token}`, 
          "ngrok-skip-browser-warning": "1" 
        },
      });
      setCityResults(res.data.data || []);
    } catch (error) {
      console.error("Gagal fetch city:", error);
      setCityResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      if (citySearch && !selectedCity) {
        fetchCities(citySearch);
      } else if (!citySearch) {
        setCityResults([]);
      }
    }, 400);
    
    return () => clearTimeout(delay);
  }, [citySearch]);

  const handleCitySelect = (city: City) => {
    onCitySelect(city);
    setCitySearch(`${city.name}, ${city.province}`);
    setCityResults([]);
  };

  const handleClearCity = () => {
    onCitySelect(null);
    setCitySearch("");
    setCityResults([]);
  };

  return (
    <div className="relative">
      <label className="block mb-1 text-xs font-medium text-gray-600">Kota</label>
      <div className="relative">
        <input 
          type="text" 
          value={citySearch} 
          onChange={(e) => {
            setCitySearch(e.target.value);
            if (!e.target.value) {
              onCitySelect(null);
            }
          }} 
          placeholder="Cari kota..." 
          className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400" 
        />
        {selectedCity && (
          <button
            type="button"
            onClick={handleClearCity}
            className="absolute text-gray-500 transform -translate-y-1/2 right-2 top-1/2 hover:text-gray-700"
          >
            ✕
          </button>
        )}
      </div>
      
      {loading && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow">
          <div className="p-2 text-xs text-gray-500">Loading...</div>
        </div>
      )}
      
      {!loading && cityResults.length > 0 && (
        <div className="absolute z-10 w-full mt-1 overflow-y-auto bg-white border border-gray-300 rounded shadow max-h-36">
          {cityResults.map((c) => (
            <div 
              key={c.id} 
              className="p-2 text-xs cursor-pointer hover:bg-blue-50"
              onClick={() => handleCitySelect(c)}
            >
              {c.name}, {c.province}
            </div>
          ))}
        </div>
      )}
      
      {selectedCity && (
        <p className="mt-1 text-xs text-blue-600">
          ✓ {selectedCity.name}, {selectedCity.province}
        </p>
      )}
    </div>
  );
}
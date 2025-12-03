// components/CustomAlert.tsx
"use client";

import { useEffect, useState } from "react";
import { AiOutlineCheckCircle, AiOutlineCloseCircle, AiOutlineInfoCircle, AiOutlineWarning } from "react-icons/ai";

export type AlertType = "success" | "error" | "info" | "warning";

interface CustomAlertProps {
  type: AlertType;
  message: string;
  duration?: number; // dalam milidetik
  onClose?: () => void;
  show?: boolean;
}

export default function CustomAlert({ 
  type, 
  message, 
  duration = 3000, 
  onClose, 
  show = true 
}: CustomAlertProps) {

  useEffect(() => {
    if (show && duration > 0) {
      const timer = setTimeout(() => {
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  const alertConfig = {
    success: { bgColor: "bg-green-50", borderColor: "border-green-200", textColor: "text-green-800", icon: <AiOutlineCheckCircle className="w-5 h-5 text-green-500" />, title: "Sukses" },
    error:   { bgColor: "bg-red-50", borderColor: "border-red-200", textColor: "text-red-800", icon: <AiOutlineCloseCircle className="w-5 h-5 text-red-500" />, title: "Error" },
    warning: { bgColor: "bg-yellow-50", borderColor: "border-yellow-200", textColor: "text-yellow-800", icon: <AiOutlineWarning className="w-5 h-5 text-yellow-500" />, title: "Peringatan" },
    info:    { bgColor: "bg-blue-50", borderColor: "border-blue-200", textColor: "text-blue-800", icon: <AiOutlineInfoCircle className="w-5 h-5 text-blue-500" />, title: "Info" },
  };

  const config = alertConfig[type];

  return (
    <div className="fixed inset-x-0 z-50 flex justify-center top-4">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${config.bgColor} border ${config.borderColor} max-w-md`}>
        {config.icon}
        <div>
          <p className={`font-medium ${config.textColor}`}>{config.title}</p>
          <p className={`text-sm ${config.textColor}`}>{message}</p>
        </div>
        <button
          onClick={onClose}
          className="ml-4 text-gray-400 hover:text-gray-600"
        >
          <AiOutlineCloseCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

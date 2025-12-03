// hooks/useAlert.ts
import { useState, useCallback } from "react";
import { AlertType } from "@/src/components/ui/CustomAlert";

interface AlertState {
  show: boolean;
  type: AlertType;
  message: string;
}

export default function useAlert() {
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    type: "info",
    message: "",
  });

  const showAlert = useCallback((type: AlertType, message: string) => {
    setAlert({ show: true, type, message });
  }, []);

  const hideAlert = useCallback(() => {
    setAlert(prev => ({ ...prev, show: false }));
  }, []);

  return {
    alert,
    showAlert,
    hideAlert,
  };
}
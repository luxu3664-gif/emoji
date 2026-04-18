"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/I18nProvider";

export default function ToastClient() {
  const { t } = useI18n();
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    let timer = null;

    const onToast = (event) => {
      const detail = event.detail ?? {};
      setToast({
        show: true,
        message: detail.message ?? t("toast.done"),
        type: detail.type ?? "success",
      });

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 1700);
    };

    window.addEventListener("emoji-toast", onToast);

    return () => {
      window.removeEventListener("emoji-toast", onToast);
      window.clearTimeout(timer);
    };
  }, [t]);

  return (
    <div className={`toast ${toast.show ? "show" : ""}`} data-type={toast.type} role="status" aria-live="polite">
      {toast.message}
    </div>
  );
}

"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      closeButton
      richColors
      expand
      toastOptions={{
        classNames: {
          toast: "!border-sky-400/30 !bg-slate-900/95 !text-slate-50",
          description: "!text-slate-200",
          actionButton: "!bg-sky-500 !text-white",
        },
      }}
    />
  );
}

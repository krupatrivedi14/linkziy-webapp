import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#15161f",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#f5f5f8",
          borderRadius: "0.875rem",
        },
        classNames: {
          success: "!border-accent/30",
          error: "!border-destructive/30",
        },
      }}
    />
  );
}

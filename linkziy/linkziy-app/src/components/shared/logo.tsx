import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-gradient-to-br from-[#8a6bff] to-[#36e2b4] shadow-[0_6px_20px_rgba(124,92,255,0.4)]",
        className
      )}
    >
      <Check className="h-4 w-4 text-[#0a0b10]" strokeWidth={3} />
    </span>
  );
}

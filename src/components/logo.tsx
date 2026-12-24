import { businessConfig } from "@/config/business";

/** Shopping bag whose handle ends in two connection points. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 13.5h21l1.6 15.2a2.6 2.6 0 0 1-2.6 2.8h-19a2.6 2.6 0 0 1-2.6-2.8z"
        stroke="#FFCC00"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 19v-6.5a6 6 0 0 1 12 0V19"
        stroke="#39FF14"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="20.5" r="2.6" fill="#39FF14" />
      <circle cx="24" cy="20.5" r="2.6" fill="#39FF14" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0 sm:size-9" />
      <span className="text-[1.0625rem] leading-[1.05] font-bold tracking-tight [font-stretch:88%] sm:text-lg sm:leading-none">
        {businessConfig.brandName}
      </span>
    </span>
  );
}

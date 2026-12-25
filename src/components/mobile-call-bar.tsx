import { Phone } from "lucide-react";
import { businessConfig, telHref } from "@/config/business";

export function MobileCallBar() {
  return (
    <aside
      aria-label="Call us"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-raised pt-2.5 pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))] pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <a
        href={telHref}
        className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-brand px-3 text-[0.9375rem] font-semibold text-canvas transition-transform active:scale-[0.98] active:bg-brand-hover"
      >
        <Phone aria-hidden="true" className="size-4 shrink-0" />
        Need Assistance? Call {businessConfig.phoneDisplay}
      </a>
    </aside>
  );
}

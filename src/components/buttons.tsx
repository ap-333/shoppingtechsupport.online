import type { ReactNode } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { businessConfig, telHref } from "@/config/business";

const base =
  "inline-flex items-center justify-center rounded-xl text-center leading-tight font-semibold transition-colors";
const regular = "min-h-12 gap-2.5 px-5 py-3";
const compactSize = "min-h-11 gap-2 px-3.5 py-2 whitespace-nowrap";

/** Every phone CTA on the site goes through this component. */
export function CallButton({
  children = `Call ${businessConfig.phoneDisplay}`,
  label,
  compact = false,
  onBrand = false,
  className = "",
}: {
  children?: ReactNode;
  /** Accessible name, needed only when the visible text omits the number. */
  label?: string;
  compact?: boolean;
  /** For use on a yellow background. */
  onBrand?: boolean;
  className?: string;
}) {
  return (
    <a
      href={telHref}
      aria-label={label}
      className={`${base} ${compact ? compactSize : regular} ${onBrand ? "bg-canvas text-brand hover:bg-elevated active:bg-elevated" : "bg-brand text-canvas hover:bg-brand-hover active:bg-brand-hover"} ${className}`}
    >
      <Phone aria-hidden="true" className="size-[1.125rem] shrink-0" />
      <span>{children}</span>
    </a>
  );
}

export function LinkButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${regular} border border-control text-ink hover:border-ink hover:bg-elevated active:bg-elevated ${className}`}
    >
      {children}
    </Link>
  );
}

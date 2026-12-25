"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { businessConfig } from "@/config/business";
import { mainNav } from "@/config/navigation";
import { CallButton } from "./buttons";
import { Logo } from "./logo";

export function SiteHeader() {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="shell flex min-h-[4.5rem] items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={`${businessConfig.brandName}, home`}
          className="shrink-0"
        >
          <Logo className="h-10 sm:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors ${
                      active
                        ? "text-ink after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallButton
            label={`Call now, ${businessConfig.phoneDisplay}`}
            compact
          >
            Call Now
            <span className="hidden sm:inline"> {businessConfig.phoneDisplay}</span>
          </CallButton>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-control lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-line bg-raised lg:hidden"
      >
        <ul className="shell py-3">
          {[
            ...mainNav.slice(0, 4),
            { href: "/technical-assistance", label: "Technical Assistance" },
            ...mainNav.slice(4),
          ].map(({ href, label }) => (
            <li key={href} className="border-b border-line last:border-0">
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className="flex min-h-13 items-center text-lg font-medium text-muted aria-[current=page]:text-ink"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

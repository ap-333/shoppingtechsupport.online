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
    // The page behind the menu shouldn't scroll or take focus.
    const root = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const desktop = window.matchMedia("(width >= 64rem)");
    const onDesktop = () => setOpen(false);
    root.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      behind.forEach((element) => (element.inert = false));
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas [@media(height<28rem)]:static">
      <div className="shell flex min-h-16 md:min-h-[4.5rem] items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={`${businessConfig.brandName}, home`}
          className="shrink-0"
        >
          <Logo className="h-11" />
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
            // Phones have the fixed call bar instead.
            className="max-md:hidden"
          >
            Call Now {businessConfig.phoneDisplay}
          </CallButton>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="flex h-12 shrink-0 items-center gap-2 rounded-xl border border-control px-3.5 font-semibold active:bg-elevated lg:hidden"
          >
            {open ? "Close" : "Menu"}
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="h-[calc(100dvh-8.5rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain border-t border-line bg-raised md:h-[calc(100dvh-4.5rem)] lg:hidden"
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
                className="flex min-h-14 items-center text-xl font-semibold text-muted active:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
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

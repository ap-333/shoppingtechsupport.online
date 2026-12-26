import Link from "next/link";
import { businessConfig, footerDisclosure, telHref } from "@/config/business";
import { footerNav } from "@/config/navigation";
import { CurrentYear } from "./current-year";
import { Logo } from "./logo";
import { MotionToggle } from "./motion-toggle";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-raised pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="shell grid gap-9 py-10 md:gap-12 md:py-14 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo className="h-14" />
          <p className="mt-6 text-muted">{businessConfig.tagline}</p>
          <p className="mt-5">
            <a
              href={telHref}
              aria-label={`Call ${businessConfig.brandName} at ${businessConfig.phoneDisplay}`}
              className="inline-flex min-h-11 items-center text-2xl font-bold hover:text-accent-hover"
            >
              {businessConfig.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-10">
          {footerNav.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="last:max-sm:col-span-2"
            >
              <h2 className="text-[1rem] font-semibold tracking-normal [font-stretch:100%]">
                {group.title}
              </h2>
              <ul className="mt-3">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex min-h-11 items-center py-1.5 text-[0.9375rem] leading-snug text-muted hover:text-ink active:text-ink md:min-h-0"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="shell border-t border-line py-8 text-[0.9375rem] leading-relaxed text-muted">
        <p className="max-w-[80ch]">{footerDisclosure}</p>
        <p className="mt-5">
          © <CurrentYear builtIn={new Date().getFullYear()} />{" "}
          {businessConfig.brandName}. Parent company:{" "}
          {businessConfig.parentCompany}.
        </p>
        <address className="mt-1 not-italic">{businessConfig.addressLine}</address>
        <div className="mt-6">
          <MotionToggle />
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { cacheLife } from "next/cache";
import { businessConfig, footerDisclosure, telHref } from "@/config/business";
import { footerNav } from "@/config/navigation";
import { Logo } from "./logo";
import { MotionToggle } from "./motion-toggle";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="border-t border-line bg-raised pb-24 md:pb-0">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr]">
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
        <div className="grid gap-10 sm:grid-cols-3">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-[1rem] font-semibold tracking-normal [font-stretch:100%]">
                {group.title}
              </h2>
              <ul className="mt-3">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="block py-1.5 text-[0.9375rem] leading-snug text-muted hover:text-ink"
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
          © {year} {businessConfig.brandName}. Parent company:{" "}
          {businessConfig.parentCompany}.
        </p>
        <div className="mt-6">
          <MotionToggle />
        </div>
      </div>
    </footer>
  );
}

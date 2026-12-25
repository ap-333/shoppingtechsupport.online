import type { ReactNode } from "react";
import Link from "next/link";
import type { PageInfo } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";
import { CallButton } from "./buttons";
import { JsonLd } from "./json-ld";
import { Scene, type SceneName } from "./scene";

export function PageHero({
  page,
  title,
  children,
  call = false,
  actions,
  scene,
}: {
  /** Adds the breadcrumb and the page's structured data. */
  page?: PageInfo;
  title: string;
  children: ReactNode;
  /** Adds the call button. Phones have the fixed call bar instead. */
  call?: boolean;
  actions?: ReactNode;
  scene?: SceneName;
}) {
  return (
    <section className="overflow-x-clip border-b border-line">
      <div className="shell flex flex-col gap-8 pt-4 pb-9 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          {page && (
            <>
              <nav aria-label="Breadcrumb" className="mb-2 text-[0.9375rem] md:mb-4">
                <ol className="flex flex-wrap items-center gap-x-2 text-muted">
                  <li>
                    <Link
                      href="/"
                      className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{page.crumb}</li>
                </ol>
              </nav>
              <JsonLd data={pageSchema(page)} />
            </>
          )}
          <h1 className="text-display max-w-[18ch]">{title}</h1>
          <div className="mt-4 max-w-[62ch] space-y-3 text-lg md:mt-6 md:space-y-4 text-muted">
            {children}
          </div>
          {(call || actions) && (
            <div
              className={`mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8 ${actions ? "" : "max-md:hidden"}`}
            >
              {call && <CallButton className="max-md:hidden" />}
              {actions}
            </div>
          )}
        </div>
        {scene && (
          <Scene
            name={scene}
            className="mx-auto aspect-[4/3] w-52 shrink-0 md:mx-0 md:w-72 lg:w-[26rem]"
          />
        )}
      </div>
    </section>
  );
}

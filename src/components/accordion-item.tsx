import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Native disclosure widget: keyboard and screen-reader support built in. */
export function AccordionItem({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className="group border-b border-line last:border-b-0">
      <summary className="flex min-h-16 items-center justify-between gap-5 px-5 py-4 font-semibold hover:bg-elevated active:bg-elevated sm:px-6">
        <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-normal">
          {title}
        </h3>
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="max-w-[72ch] px-5 pb-6 text-muted sm:px-6">{children}</div>
    </details>
  );
}

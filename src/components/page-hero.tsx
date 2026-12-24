import type { ReactNode } from "react";

export function PageHero({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className="shell py-14 md:py-20">
        <h1 className="text-display max-w-[18ch]">{title}</h1>
        <div className="mt-6 max-w-[62ch] space-y-4 text-lg text-muted">
          {children}
        </div>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { Scene, type SceneName } from "./scene";

export function PageHero({
  title,
  children,
  actions,
  scene,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  scene?: SceneName;
}) {
  return (
    <section className="overflow-x-clip border-b border-line">
      <div className="shell flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h1 className="text-display max-w-[18ch]">{title}</h1>
          <div className="mt-6 max-w-[62ch] space-y-4 text-lg text-muted">
            {children}
          </div>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {scene && (
          <Scene
            name={scene}
            className="mx-auto aspect-[4/3] w-60 shrink-0 md:mx-0 md:w-72 lg:w-[26rem]"
          />
        )}
      </div>
    </section>
  );
}

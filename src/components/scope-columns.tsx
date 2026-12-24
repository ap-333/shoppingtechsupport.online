import { Check, X } from "lucide-react";
import { canHelp, cannotDo } from "@/content/services";

export function ScopeColumns() {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
      <div className="bg-card p-6 sm:p-9">
        <h3 className="text-xl">We Can Help With</h3>
        <ul className="mt-6 space-y-4">
          {canHelp.map((item) => (
            <li key={item} className="flex gap-3.5 leading-snug">
              <Check aria-hidden="true" className="size-5 shrink-0 text-success" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line bg-canvas p-6 sm:p-9 md:border-t-0 md:border-l">
        <h3 className="text-xl">We Cannot Directly</h3>
        <ul className="mt-6 space-y-4">
          {cannotDo.map((item) => (
            <li key={item} className="flex gap-3.5 leading-snug text-muted">
              <X aria-hidden="true" className="size-5 shrink-0 text-muted" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

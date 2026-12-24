import { CallButton } from "./buttons";

export function CtaBand({
  title = "Need Guidance With an Online Shopping Question?",
  text = "Connect with our independent assistance team for general shopping navigation and technical guidance.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-line bg-raised">
      <div className="shell flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-title">{title}</h2>
          <p className="mt-4 text-lg text-muted">{text}</p>
        </div>
        <div className="max-w-sm shrink-0">
          <CallButton className="w-full px-7 text-lg sm:w-auto" />
          <p className="mt-4 text-[0.9375rem] leading-normal text-muted">
            Independent assistance service. Service scope and availability may
            vary.
          </p>
        </div>
      </div>
    </section>
  );
}

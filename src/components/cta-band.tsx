import { CallButton } from "./buttons";
import { Scene } from "./scene";

export function CtaBand({
  title = "Need Guidance With an Online Shopping Question?",
  text = "Connect with our independent assistance team for general shopping navigation and technical guidance.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-brand overflow-x-clip bg-brand text-canvas">
      <div className="shell flex flex-col gap-6 py-11 md:py-20 lg:grid lg:grid-cols-[1.4fr_auto_1fr] lg:items-center lg:gap-12">
        <div className="max-w-2xl">
          <h2 className="text-title">{title}</h2>
          <p className="mt-4 text-lg">{text}</p>
        </div>
        <div className="hidden rounded-3xl bg-canvas p-5 lg:block">
          <Scene name="phone" className="aspect-[4/3] w-60" />
        </div>
        <div className="max-w-sm">
          <CallButton onBrand className="w-full px-7 text-lg sm:w-auto" />
          <p className="mt-4 text-[0.9375rem] leading-normal">
            Independent assistance service. Service scope and availability may
            vary.
          </p>
        </div>
      </div>
    </section>
  );
}

import { Headset, Store, Unlink, UserRound } from "lucide-react";

/**
 * Shows who talks to whom. The point is the missing link: there is no
 * connection between this service and any shopping platform.
 */
export function RelationshipDiagram() {
  return (
    <figure className="rounded-2xl border border-line bg-raised p-4 sm:p-8">
      <div className="grid items-stretch md:grid-cols-[1fr_7.5rem_1fr_7.5rem_1fr]">
        <Node icon={<Headset strokeWidth={1.6} />} title="Shopping Tech Support">
          Explains where to look
        </Node>
        <Line label="Guidance" />
        <Node icon={<UserRound strokeWidth={1.6} />} title="You" primary>
          Stay in control of your account
        </Node>
        <Line label="Account actions" />
        <Node icon={<Store strokeWidth={1.6} />} title="Platform, seller or carrier">
          Handles orders, refunds and delivery
        </Node>
      </div>
      <figcaption className="mt-6 flex gap-3 border-t border-dashed border-control pt-5 text-[0.9375rem] leading-normal text-muted">
        <Unlink aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        There is no connection between us and the platform. We can&apos;t see
        your account or act on it.
      </figcaption>
    </figure>
  );
}

function Node({
  icon,
  title,
  children,
  primary = false,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-xl border p-4 md:block md:p-5 ${primary ? "border-brand bg-elevated" : "border-line bg-card"}`}
    >
      <span aria-hidden="true" className={`row-span-2 ${primary ? "text-brand" : "text-muted"}`}>
        {icon}
      </span>
      <p className="leading-tight font-semibold md:mt-3">{title}</p>
      <p className="mt-1 text-[0.9375rem] leading-snug text-muted md:mt-1.5">{children}</p>
    </div>
  );
}

function Line({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-1.5 pl-6 md:flex-col md:justify-center md:gap-2 md:p-0">
      <span
        aria-hidden="true"
        className="motion relative h-9 w-0.5 bg-accent/40 md:order-2 md:h-0.5 md:w-full"
      >
        <i className="m-line m-line-stacked absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </span>
      <span className="text-center text-sm leading-tight text-muted">{label}</span>
    </div>
  );
}

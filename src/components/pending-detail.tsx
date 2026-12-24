import { legalDetails, type LegalField } from "@/config/business";

/** Shows a confirmed detail, or a clearly marked gap when it's missing. */
export function PendingDetail({ field }: { field: LegalField }) {
  const { label, value } = legalDetails[field] as {
    label: string;
    value: string | null;
  };
  if (value) return <>{value}</>;
  return (
    <mark className="rounded bg-warn/15 box-decoration-clone px-1.5 py-0.5 text-warn">
      [To be confirmed before launch: {label.charAt(0).toLowerCase() + label.slice(1)}]
    </mark>
  );
}

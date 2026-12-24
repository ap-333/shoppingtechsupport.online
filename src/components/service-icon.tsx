import {
  LifeBuoy,
  ReceiptText,
  ShoppingCart,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import type { Service } from "@/content/services";

const icons = {
  account: UserRound,
  order: ReceiptText,
  delivery: Truck,
  technical: Wrench,
  purchase: ShoppingCart,
  helpdesk: LifeBuoy,
} satisfies Record<Service["icon"], typeof Truck>;

export function ServiceIcon({
  name,
  className = "size-7",
}: {
  name: Service["icon"];
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} className={className} />;
}

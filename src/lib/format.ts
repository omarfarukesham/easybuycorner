import { CURRENCY } from "@/lib/constants";

export function formatPrice(amount: number, currency: string = CURRENCY): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

import { formatMoney } from "@/lib/money";
import { useUiStore } from "@/store/uiStore";

/** Renders an amount in the active country's currency. */
export function Money({ amount, countryCode }: { amount: number; countryCode?: string }) {
  const active = useUiStore((s) => s.countryCode);
  return <span className="tabular">{formatMoney(amount, countryCode ?? active)}</span>;
}

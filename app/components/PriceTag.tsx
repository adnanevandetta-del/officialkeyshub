import { bfPrice, blackFridayActive } from "../lib/promo";

// One way to show a price everywhere: the price the buyer actually pays.
// While the sale runs, that's the sale price with the regular price struck
// through next to it (the same figures the product page and checkout use).
// Server- and client-safe: no hooks, no browser APIs.

const money = (p: string) => {
  const n = parseFloat(p.replace(/[^0-9.]/g, ""));
  return isFinite(n) ? "$" + n.toFixed(2) : p;
};

/** The price a buyer pays right now, as "$12.34". */
export function currentPrice(price: string): string {
  return money(blackFridayActive() ? bfPrice(price) : price);
}

export default function PriceTag({
  price,
  className = "text-2xl font-extrabold tabular-nums",
  wasClassName = "text-sm text-slate-400 line-through tabular-nums",
  showWas = true,
}: {
  price: string;
  className?: string;
  wasClassName?: string;
  showWas?: boolean;
}) {
  const onSale = blackFridayActive();
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5">
      <span className={className}>{currentPrice(price)}</span>
      {onSale && showWas && (
        <span className={wasClassName}>
          <span className="sr-only">Regular price </span>
          {money(price)}
        </span>
      )}
    </span>
  );
}

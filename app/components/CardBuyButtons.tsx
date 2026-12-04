"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { cartItemId } from "../lib/upsell";
import { getProductImage } from "../lib/productImage";
import { paypalPaymentUrl } from "../lib/payment";
import { recordQuickOrder } from "../lib/account";
import { bfPrice, blackFridayActive } from "../lib/promo";

// Product card buttons: a big blue Buy Now (same checkout as the product page)
// and a small square cart button that pops a "+1" when tapped.
export default function CardBuyButtons({
  name,
  price,
  originalPrice,
}: {
  name: string;
  price: string;
  originalPrice: string;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(0);
  // Same rule as the product page: during the sale, Buy Now charges the sale price.
  const pay = blackFridayActive() ? bfPrice(price) : price;

  return (
    <div className="mt-3 flex items-center gap-2.5">
      <a
        href={paypalPaymentUrl(name, pay)}
        onClick={() => recordQuickOrder(name, pay, "paypal")}
        target="_blank"
        rel="noopener noreferrer"
        className="press-3d flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 text-base font-extrabold text-white shadow-[0_10px_22px_-12px_rgba(29,78,216,0.9)] transition-colors hover:bg-blue-800"
      >
        <i className="fas fa-bolt text-sm" aria-hidden="true" /> Buy Now
      </a>
      <button
        type="button"
        onClick={() => {
          addToCart({ id: cartItemId(name), name, price, originalPrice, image: getProductImage(name) });
          setAdded((n) => n + 1);
        }}
        aria-label={`Add ${name} to cart`}
        title="Add to cart"
        className="group/cart relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-600 transition-all hover:-rotate-6 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-90"
      >
        <i className={`fas ${added ? "fa-cart-shopping" : "fa-cart-plus"} text-base transition-transform group-hover/cart:scale-110`} aria-hidden="true" />
        {added > 0 && (
          <span
            key={added}
            aria-hidden="true"
            className="okh-pop pointer-events-none absolute -right-1.5 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-black text-white ring-2 ring-white"
          >
            +1
          </span>
        )}
        <span className="sr-only" aria-live="polite">{added ? "Added to cart" : ""}</span>
      </button>
    </div>
  );
}

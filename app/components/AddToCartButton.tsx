"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { cartItemId } from "../lib/upsell";
import { getProductImage } from "../lib/productImage";

// Small client island so server-rendered cards can add to the cart.
// Same id scheme as the rest of the site, so repeat adds bump the quantity.
export default function AddToCartButton({
  name,
  price,
  originalPrice,
  className = "",
}: {
  name: string;
  price: string;
  originalPrice: string;
  className?: string;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        addToCart({ id: cartItemId(name), name, price, originalPrice, image: getProductImage(name) });
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-extrabold text-white transition-colors bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-[0_10px_22px_-12px_rgba(5,150,105,0.8)] ${className}`}
      aria-live="polite"
    >
      <i className={`fas ${added ? "fa-check" : "fa-cart-plus"} text-sm`} aria-hidden="true" />
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}

"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { getProductImage } from "../lib/productImage";
import { paypalPaymentUrl } from "../lib/payment";
import { recordQuickOrder, priceToNumber } from "../lib/account";
import UsdtPay from "./UsdtPay";
import PaymentIcons from "./PaymentIcons";
import { BF_CODE, bfPrice, blackFridayActive } from "../lib/promo";

export default function ProductBuySection({
  name,
  price,
  originalPrice,
}: {
  name: string;
  price: string;
  originalPrice: string;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [usdtOrderId, setUsdtOrderId] = useState<string | null>(null);
  // During the sale, Buy Now charges the sale price (BF20 can't be typed in on PayPal).
  const onSale = blackFridayActive();
  const pay = onSale ? bfPrice(price) : price;

  const add = () => {
    addToCart({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      price,
      originalPrice,
      image: getProductImage(name),
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
      <div className="flex items-baseline gap-3 mb-1">
        <span className="text-4xl font-black text-gray-900">{pay}</span>
        {onSale && <span className="text-xl text-gray-400 line-through">{price}</span>}
        {!onSale && originalPrice && <span className="text-xl text-gray-400" title="Official retail price (MSRP)"><span className="mr-1 text-[0.65em] font-semibold uppercase tracking-wide">MSRP</span><span className="line-through">{originalPrice}</span></span>}
      </div>
      {onSale && <p className="text-sm font-bold text-emerald-700">Black Friday price · {BF_CODE} applied, no code needed</p>}

      {/* Reassurance */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm text-gray-600 mt-4 mb-5 rounded-xl bg-slate-50 py-2.5 px-3">
        <span className="flex items-center gap-1.5"><i className="fas fa-envelope text-blue-600"></i> Emailed in minutes</span>
        <span className="flex items-center gap-1.5"><i className="fas fa-shield-halved text-blue-600"></i> Genuine license</span>
        <span className="flex items-center gap-1.5"><i className="fas fa-rotate-left text-blue-600"></i> 30-day money back</span>
      </div>

      <div className="w-full space-y-3">
        <a
          href={paypalPaymentUrl(name, pay)}
          onClick={() => recordQuickOrder(name, pay, "paypal")}
          target="_blank"
          rel="noopener noreferrer"
          className="press-3d w-full h-12 rounded-xl font-black text-white text-base transition-all shadow-lg inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800"
        >
          <i className="fas fa-credit-card"></i> Buy Now — {pay}
        </a>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setUsdtOrderId(recordQuickOrder(name, pay, "usdt").id)}
            className="press-3d h-11 rounded-xl font-bold text-white text-sm transition-all shadow-md inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[11px] font-black">₮</span> Pay with USDT
          </button>
          <button
            type="button"
            onClick={add}
            className="press-3d h-11 rounded-xl font-bold text-gray-800 text-sm transition-all inline-flex items-center justify-center gap-2 bg-gray-100 border border-gray-300 hover:bg-gray-200"
          >
            <i className={`fas ${added ? "fa-check" : "fa-cart-plus"} text-gray-600`}></i>
            {added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>

      {usdtOrderId && (
        <div className="mt-4">
          <UsdtPay orderId={usdtOrderId} amount={priceToNumber(pay)} itemName={name} />
        </div>
      )}

      {/* Accepted payments */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5 pt-4 border-t border-gray-200">
        <span className="text-gray-400 text-[11px] font-medium">Secure payments</span>
        <PaymentIcons />
      </div>
    </div>
  );
}

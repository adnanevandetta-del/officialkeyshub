import "server-only";
import type { Lead } from "./leads";

// Sends the store owner a Telegram message when a customer starts a checkout,
// so they can watch for the payment and send the key by hand.
//
// Setup (in Vercel → Project → Settings → Environment Variables):
//   TELEGRAM_BOT_TOKEN  the token @BotFather gives you for your bot
//   TELEGRAM_CHAT_ID    your own chat id (send your bot a message, then open
//                       https://api.telegram.org/bot<TOKEN>/getUpdates)
// If either is missing, this does nothing.
//
// A started checkout is NOT a confirmed payment: only send a key after the
// PayPal "payment received" email, or after checking a USDT payment.

export function notifyConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

const METHOD_LABEL: Record<string, string> = {
  paypal: "PayPal",
  usdt: "USDT",
  whatsapp: "WhatsApp",
};

export function checkoutMessage(lead: Lead): string {
  const items = (lead.items ?? [])
    .map((i) => `• ${i.name}${i.quantity > 1 ? ` ×${i.quantity}` : ""} (${i.price})`)
    .join("\n");
  const total = typeof lead.total === "number" ? `$${lead.total.toFixed(2)}` : "?";
  const method = lead.method ? METHOD_LABEL[lead.method] ?? lead.method : "?";
  const lines = [
    "🛒 New checkout on Official Keys Hub",
    "",
    items,
    "",
    `Total: ${total}`,
    `Payment: ${method}`,
    lead.promoCode ? `Code: ${lead.promoCode}` : null,
    `Email: ${lead.email}`,
    lead.orderId ? `Order: ${lead.orderId}` : null,
    "",
    "⚠️ Not paid yet. Send the key only after the payment arrives.",
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export async function notifyCheckout(lead: Lead): Promise<boolean> {
  if (!notifyConfigured()) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: checkoutMessage(lead),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false; // never let a notification problem affect the customer
  }
}

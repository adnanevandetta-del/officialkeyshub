"use client";

import { TRUSTPILOT_PROFILE_URL, TRUSTPILOT_REVIEW_URL } from "../lib/reviews";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { addReview, useAccountData } from "../lib/account";

const promises = [
  {
    icon: "fas fa-shield-alt",
    color: "bg-emerald-600",
    title: "30-Day Money-Back Guarantee",
    text: "If your key doesn't activate and we can't fix it, you get your money back.",
  },
  {
    icon: "fab fa-windows",
    color: "bg-blue-600",
    title: "Activates on Microsoft's Servers",
    text: "Every key is genuine and activates directly with Microsoft.",
  },
  {
    icon: "fas fa-headset",
    color: "bg-orange-600",
    title: "Help When You Need It",
    text: "Step-by-step activation guides, plus support by email.",
  },
  {
    icon: "fas fa-envelope-open-text",
    color: "bg-purple-600",
    title: "Simple Delivery",
    text: "Your key and instructions are sent to your email after payment is confirmed.",
  },
];

// Real customer reviews the store has received and verified go here as they
// come in. We only ever publish genuine reviews from real orders — no invented
// testimonials — so this starts empty for a newly launched store.
interface Review {
  name: string;
  rating: number;
  date: string;
  product: string;
  text: string;
}
const published: Review[] = [];

const avgRating = published.length
  ? published.reduce((s, r) => s + r.rating, 0) / published.length
  : 0;
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export default function ReviewsPage() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const { account } = useAccountData();

  const submit = () => {
    addReview({ name: name || undefined, rating: rating || 5, text });
    setSent(true);
    const stars = "★".repeat(rating || 5);
    const msg =
      `New review for Official Keys Hub\n` +
      `Name: ${name || "Anonymous"}\n` +
      `Rating: ${stars} (${rating || 5}/5)\n` +
      `Review: ${text}`;
    window.location.href = `mailto:officialkeyshub@gmail.com?subject=${encodeURIComponent("New review")}&body=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
              Customer <span className="gradient-text">Reviews</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Bought from us? Tell us how it went &mdash; we read every review and stand behind every order.
            </p>
          </div>

          {/* What you can count on */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
              What you can <span className="gradient-text">count on</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              These are the promises we hold ourselves to on every order.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {promises.map((p) => (
              <div key={p.title} className="glass glow-hover rounded-2xl p-6 transition-all duration-300">
                <div className={`w-12 h-12 ${p.color} rounded-xl flex items-center justify-center text-white text-xl shadow-md mb-4`}>
                  <i className={p.icon}></i>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          {/* What customers are saying */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
              What customers are <span className="gradient-text">saying</span>
            </h2>
            {published.length > 0 && (
              <div className="inline-flex items-center gap-3 glass px-5 py-2.5 rounded-full">
                <span className="flex items-center gap-1 text-yellow-400" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <i key={i} className={`fas fa-star ${avgRating >= i - 0.25 ? "text-yellow-400" : "text-slate-600"}`}></i>
                  ))}
                </span>
                <span className="text-white font-bold">{avgRating.toFixed(1)}</span>
                <span className="text-slate-400 text-sm">from {published.length} verified {published.length === 1 ? "review" : "reviews"}</span>
              </div>
            )}
          </div>
          {published.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {published.map((r) => (
                <div key={r.name + r.date} className="glass rounded-2xl p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm bg-blue-600">
                        {r.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm leading-tight">{r.name}</p>
                        <p className="text-slate-500 text-xs">{formatDate(r.date)}</p>
                      </div>
                    </div>
                    <span className="text-emerald-400 text-xs font-semibold inline-flex items-center gap-1">
                      <i className="fas fa-circle-check"></i> Verified
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 text-yellow-400 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <i key={i} className={`fas fa-star text-sm ${r.rating >= i ? "text-yellow-400" : "text-slate-600"}`}></i>
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed flex-1">{r.text}</p>
                  <p className="text-slate-500 text-xs mt-4 pt-3 border-t border-white/5">
                    <i className="fas fa-tag mr-1.5"></i>
                    {r.product}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto glass rounded-2xl p-10 text-center mb-16">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center">
                <i className="fas fa-comment-dots text-sky-400 text-2xl"></i>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">No reviews yet — be the first</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                We&rsquo;re a newly launched store, so we&rsquo;re just starting to collect reviews.
                Bought from us? Share your experience below — we publish every genuine review from a real order.
              </p>
            </div>
          )}

          {/* Trustpilot: independent, public reviews */}
          <div className="max-w-2xl mx-auto mb-8 rounded-2xl border border-[#00b67a]/40 bg-[#00b67a]/10 p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[#00b67a]">Independent reviews</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-black text-white">Review us on Trustpilot</h2>
            <p className="mt-2 text-slate-300 text-sm">
              Trustpilot reviews are public and we can&apos;t edit or remove them, so other buyers can trust what they read.
              Good or bad, every honest review helps.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={TRUSTPILOT_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#00b67a] hover:brightness-95 transition">
                <i className="fas fa-star"></i> Write a review on Trustpilot
              </a>
              <a href={TRUSTPILOT_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white border border-white/20 hover:bg-white/10 transition">
                Read our Trustpilot reviews
              </a>
            </div>
          </div>

          {/* Leave a review */}
          <div className="max-w-2xl mx-auto glass-strong rounded-2xl p-8">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2 text-center">
              Or send it to <span className="gradient-text">us</span>
            </h2>
            <p className="text-slate-400 text-center mb-6 text-sm">
              Prefer not to use Trustpilot? Send your review by email and we&apos;ll publish it here after checking your order.
            </p>

            <label className="block text-slate-300 text-sm font-semibold mb-1">Your name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex M."
              className="w-full mb-4 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />

            <label className="block text-slate-300 text-sm font-semibold mb-1">Your rating</label>
            <div className="flex gap-1.5 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(0)}
                  aria-label={`${i} star${i > 1 ? "s" : ""}`}
                  className="text-2xl focus:outline-none"
                >
                  <i className={`fas fa-star ${(hover || rating) >= i ? "text-yellow-400" : "text-slate-600"} transition-colors`}></i>
                </button>
              ))}
            </div>

            <label className="block text-slate-300 text-sm font-semibold mb-1">Your review</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="How was your experience?"
              className="w-full mb-5 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 resize-none"
            />

            <button
              onClick={submit}
              disabled={!text.trim()}
              className="w-full py-3 rounded-lg font-bold text-white transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700"
            >
              <i className="fas fa-envelope text-lg"></i>
              Submit Review
            </button>
            <p className="text-slate-500 text-xs text-center mt-3">
              Your review opens in your email app so we can verify and publish it.
            </p>
            {sent && (
              <div className="mt-4 rounded-lg bg-emerald-500/10 border border-emerald-400/40 p-3 text-sm text-emerald-200 text-center">
                <i className="fas fa-check-circle mr-2"></i>
                Thank you! Your review is saved on your profile.{" "}
                <Link href="/profile#reviews" className="font-bold underline">
                  View my reviews
                </Link>
              </div>
            )}
            {!account && !sent && (
              <p className="text-slate-500 text-xs text-center mt-2">
                <Link href="/login" className="text-sky-400 underline">Sign in</Link> first if you want your reviews saved under your account.
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

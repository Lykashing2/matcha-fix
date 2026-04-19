"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type State = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setState("success");
        setEmail("");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section className="py-28 bg-[#1F2419]">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Accent */}
          <p className="font-[family-name:var(--font-caveat)] text-[#7A8F5E] text-xl mb-4">
            抹茶 is for everyone.
          </p>

          <h2
            className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 7vw, 3.5rem)" }}
          >
            Be the first to know.
          </h2>

          <p className="text-[#c8d4b8] text-sm leading-relaxed mb-10 max-w-sm mx-auto">
            New drinks, events, and limited runs — straight to your inbox.
            No spam. Unsubscribe anytime.
          </p>

          {state === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#2d3827] rounded-2xl px-8 py-6 inline-block"
            >
              <p className="text-[#D4A574] text-2xl mb-1">🍵</p>
              <p className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] text-xl mb-1">
                You&apos;re in.
              </p>
              <p className="text-[#7A8F5E] text-sm">Check your inbox for a welcome email.</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={state === "loading"}
                className="flex-1 bg-[#2d3827] text-[#F7F3E9] placeholder-[#4A5D3A] rounded-full px-5 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#D4A574] transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={state === "loading"}
                className="bg-[#D4A574] text-[#1F2419] font-bold text-sm px-7 py-3.5 rounded-full hover:bg-[#c4955e] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 whitespace-nowrap"
              >
                {state === "loading" ? "Joining…" : "Join the list →"}
              </button>
            </form>
          )}

          {state === "error" && (
            <p className="text-red-400 text-xs mt-3">
              Something went wrong — try again or DM us on Instagram.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

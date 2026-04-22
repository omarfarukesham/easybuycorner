"use client";

import Button from "@/components/ui/Button";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-primary-hover p-8 text-white sm:p-12">
      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Stay in the loop</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Get 10% off your first order</h2>
        <p className="mt-3 text-white/90">
          Join our newsletter for early access to new drops, restock alerts, and exclusive offers.
        </p>
        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            className="flex-1 rounded-full bg-white/95 px-5 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-hover">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Easy Buy Corner team.",
};

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Get in touch</h1>
        <p className="mt-3 text-slate-700">
          Questions about an order or a product? We usually reply within one business day.
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="text-sm font-semibold text-slate-900">Email</dt>
            <dd className="mt-1 text-sm text-slate-600">
              <a href="mailto:support@easybuycorner.com" className="hover:text-primary">
                support@easybuycorner.com
              </a>
            </dd>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="text-sm font-semibold text-slate-900">Hours</dt>
            <dd className="mt-1 text-sm text-slate-600">Mon–Fri · 9am–5pm (ET)</dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}

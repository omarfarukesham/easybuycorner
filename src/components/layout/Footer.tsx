import Link from "next/link";
import Container from "@/components/ui/Container";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-bold">
                E
              </span>
              <span className="text-lg font-bold text-slate-900">
                {APP_NAME}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-slate-600">
              {APP_TAGLINE} Everyday electronics and skincare essentials,
              curated for quality and delivered fast.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Shop</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/products" className="hover:text-slate-900">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/electronics"
                  className="hover:text-slate-900"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/skincare"
                  className="hover:text-slate-900"
                >
                  Skin Care
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-900">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@easybuycorner.com"
                  className="hover:text-slate-900"
                >
                  support@easybuycorner.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-slate-200 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p>Secure checkout · Free shipping over TK.2K</p>
        </div>
      </Container>
    </footer>
  );
}

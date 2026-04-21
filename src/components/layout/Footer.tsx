import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t py-6 text-sm text-slate-600">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p>(c) {new Date().getFullYear()} Easy Buy Corner. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
          <Link href="/contact" className="hover:text-slate-900">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

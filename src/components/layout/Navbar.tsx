import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Easy Buy Corner
        </Link>

        <ul className="flex items-center gap-5 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-slate-700 transition hover:text-slate-950">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

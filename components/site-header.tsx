import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";

const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <Image
            src="/logo.png"
            alt="LinkToPrompt"
            width={36}
            height={36}
            className="h-9 w-9"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-navy">
            LinkToPrompt
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-navy/75 transition hover:bg-blue-50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#tool"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[linear-gradient(135deg,#1D1A49_0%,#3880F4_100%)] px-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <Sparkles className="h-4 w-4" aria-hidden />
          Try it free
        </Link>
      </div>
    </header>
  );
}

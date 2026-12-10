import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#tool", label: "Try the tool" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/blog", label: "Blog" },
      {
        href: "/blog/full-page-website-screenshot-free",
        label: "Free full-page screenshot",
      },
      {
        href: "/blog/web-app-clone-prompt-template",
        label: "Web app clone prompt template",
      },
      {
        href: "/blog/prompt-engineering-ai-coding-tools",
        label: "Prompt engineering",
      },
      {
        href: "/blog/clone-website-with-claude-code",
        label: "Clone a site with Claude Code",
      },
      {
        href: "/blog/clone-website-with-windsurf-replit-agent",
        label: "Clone with Windsurf or Replit",
      },
      {
        href: "/blog/clone-website-with-github-copilot",
        label: "Clone with GitHub Copilot",
      },
      {
        href: "/blog/clone-website-with-cursor",
        label: "Clone a site with Cursor",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8" />
            <span className="text-lg font-bold">LinkToPrompt</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/80">
            Turn any public URL into an AI-ready text prompt and an optional
            full-page screenshot for ChatGPT, Claude, Cursor, Copilot, v0,
            Lovable, Bolt, and more.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold text-white">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-100/75 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 LinkToPrompt. All rights reserved.</p>
          <p>Reads public HTML only. No accounts. No stored URLs or results.</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="border-b border-black/5 bg-[#fbfaf7]/90 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-serif text-xl tracking-tight text-ink">
          Green Lotus <span className="text-teal">Ventures</span>
        </Link>
        <nav className="flex items-center gap-8">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/70 transition hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-teal px-5 py-2 text-sm font-medium text-white transition hover:bg-teal-dark"
          >
            Book a call
          </Link>
        </nav>
      </div>
    </header>
  );
}

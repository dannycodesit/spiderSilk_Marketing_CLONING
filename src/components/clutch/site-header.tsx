import Image from "next/image";
import { asset } from "@/lib/clutch-assets";

const navItems = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "#" },
  { label: "Use Cases", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Company", href: "#" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/" className="flex items-center">
          <Image src={asset.logo} alt="Clutch Security" width={132} height={28} priority />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-clutch-ink/80 transition-colors hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="/book-demo"
          className="rounded-full bg-clutch-blue px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Book a demo
        </a>
      </div>
    </header>
  );
}

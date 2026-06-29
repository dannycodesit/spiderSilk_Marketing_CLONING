import Image from "next/image";
import { asset, certs } from "@/lib/clutch-assets";

const columns: { title: string; links: string[] }[] = [
  {
    title: "Solutions",
    links: ["Non-Human Identities", "AI Agents", "Secrets", "Use Cases"],
  },
  {
    title: "Platform",
    links: ["Identity Lineage®", "Zero Trust Protection", "Integrations"],
  },
  {
    title: "Resources",
    links: ["Blog", "Knowledge Hub", "Research & Reports", "NHI Masterclass"],
  },
  {
    title: "Company",
    links: ["About Us", "Join the Team", "News & Press", "Trust Center", "Contact Us"],
  },
  {
    title: "Legal",
    links: ["Terms of Use", "Privacy Policy", "Cookie Notice"],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white">
      {/* Newsletter */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Image src={asset.logo} alt="Clutch Security" width={150} height={32} />
            <p className="mt-4 max-w-sm text-sm text-clutch-gray">
              Securing everything that isn&apos;t a person, across cloud, code, and AI.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-11 flex-1 rounded-full border border-black/15 px-5 text-sm outline-none focus:border-clutch-blue"
            />
            <button
              type="submit"
              className="h-11 rounded-full bg-black px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Sign up
            </button>
          </form>
        </div>

        {/* Link columns */}
        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-clutch-gray">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-clutch-ink/80 hover:text-black">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-black/10 pt-8 sm:flex-row">
          <p className="text-xs text-clutch-gray">
            © {new Date().getFullYear()} Clutch Security. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {certs.map((c) => (
              <Image key={c.alt} src={c.src} alt={c.alt} width={56} height={56} className="h-12 w-auto" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

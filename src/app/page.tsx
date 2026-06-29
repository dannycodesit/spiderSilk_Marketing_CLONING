import Image from "next/image";
import { SiteHeader } from "@/components/clutch/site-header";
import { SiteFooter } from "@/components/clutch/site-footer";
import { Reveal, RevealStagger } from "@/components/clutch/reveal";
import {
  asset,
  heroLogos,
  integrationLogos,
  awards,
  customers,
} from "@/lib/clutch-assets";

const cardBase =
  "transition duration-300 hover:-translate-y-1 motion-reduce:transform-none";
const ctaPrimary =
  "rounded-full bg-clutch-blue px-7 py-3 text-sm font-semibold text-white transition active:translate-y-px hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clutch-blue/40 focus-visible:ring-offset-2";

function Marquee() {
  const row = [...heroLogos, ...heroLogos];
  return (
    <div className="clutch-marquee-mask overflow-hidden py-8">
      <div className="clutch-marquee-track gap-12">
        {row.map((logo, i) => (
          <div key={`${logo.alt}-${i}`} className="flex h-8 w-24 shrink-0 items-center justify-center">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={96}
              height={32}
              className="h-7 w-auto opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-clutch-blue">
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <Image
        src={asset.bannerBg}
        alt=""
        fill
        priority
        className="pointer-events-none absolute inset-0 -z-10 object-cover opacity-60"
      />
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-10 text-center">
        <Reveal>
          <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[1.03] -tracking-[0.02em] text-black sm:text-6xl md:text-7xl">
            Every Identity. Every Agent. Every Secret.
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-clutch-ink/70">
            Discover, Govern, and Secure Your Entire Non-Human Attack Surface.
            Cloud to code to AI.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href="/book-demo" className={ctaPrimary}>
              Clutch in Action →
            </a>
            <a
              href="/platform"
              className="rounded-full border border-black/15 px-7 py-3 text-sm font-semibold text-black transition active:translate-y-px hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:ring-offset-2"
            >
              Learn more →
            </a>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Marquee />
      </div>
    </section>
  );
}

function Problem() {
  const cards = [
    { tag: "Human Identities", note: "MANAGED", img: asset.existImage1 },
    { tag: "AI Agents", note: "multiplying", img: asset.existImage2 },
    { tag: "Non-Human Identities", note: "100x more than humans", img: asset.existImage3 },
  ];
  return (
    <section className="bg-black py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-balance text-center text-4xl font-semibold -tracking-[0.02em] sm:text-5xl">
            They Exist Everywhere. They&apos;re Managed Nowhere.
          </h2>
        </Reveal>
        <RevealStagger className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.tag}
              className={`${cardBase} h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left hover:border-white/20`}
            >
              <Image src={c.img} alt={c.tag} width={420} height={240} className="h-40 w-full rounded-lg object-cover" />
              <p className="mt-6 text-xl font-medium">{c.tag}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-clutch-orange">{c.note}</p>
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function IntroducingClutch() {
  return (
    <section className="bg-clutch-mist py-28">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <Eyebrow>Introducing Clutch</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-semibold -tracking-[0.02em] text-black sm:text-5xl">
            The Identity Security Platform for the AI Era.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-clutch-ink/70">
            Powered by <strong className="font-semibold text-black">Identity Lineage®</strong> Graph,
            which connects every entity to its origin, the people behind it, where it&apos;s stored,
            what consumes it, and the resources it reaches. One platform. Complete context.
            Across every environment.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <Image src={asset.cubes} alt="Identity Lineage Graph" width={900} height={420} className="mx-auto h-auto w-full max-w-3xl" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const secures = [
  {
    cat: "Identities",
    items: [
      "Automatically and continuously discover and correlate all Non-Human Identities across Cloud, SaaS, and On-Prem with a contextualized inventory.",
      "Lifecycle Management",
      "Posture & Risk Management",
      "Threat Detection & Response",
    ],
  },
  {
    cat: "AI Agents",
    items: [
      "Find every AI Agent and map what each one can access",
      "Set boundaries for agent permissions, tools, and credentials",
      "Assess agent risks based on tools, credentials, and what they reach",
      "Detect credential theft, manipulation, and exfiltration by agents",
    ],
  },
  {
    cat: "Secrets",
    items: [
      "Manage secret lifecycle, ownership, and hygiene across environments",
      "Find leaked secrets with full blast radius and remediation context",
      "See what's missing from your vault and what got copied out",
    ],
  },
];

function WhatClutchSecures() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center text-4xl font-semibold -tracking-[0.02em] text-black sm:text-5xl">
            What Clutch Secures
          </h2>
        </Reveal>
        <RevealStagger className="mt-16 grid gap-6 lg:grid-cols-3">
          {secures.map((col) => (
            <div
              key={col.cat}
              className={`${cardBase} h-full rounded-2xl border border-black/10 bg-clutch-mist/60 p-8 hover:border-clutch-blue/30 hover:shadow-lg`}
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-clutch-blue">
                {col.cat}
              </h3>
              <ul className="mt-6 space-y-4">
                {col.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-clutch-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clutch-orange" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

const approach = [
  {
    title: "Complete Context",
    body: "Identity Lineage® maps every identity, agent, and secret to its origin, owners, storage, consumers, and resources. One connected graph. No manual correlation.",
  },
  {
    title: "Automated Action",
    body: "Workflows handle remediation, rotation, certification, and policy enforcement. From detection to resolution without waiting on engineering.",
  },
  {
    title: "Zero Trust Enforcement",
    body: "Progressive identity security model: Establish behavioral baselines on auto-pilot, apply ACL enforcement, and transition to ephemeral credentials.",
  },
];

function Approach() {
  return (
    <section className="bg-clutch-mist py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Built for the Enterprise</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold -tracking-[0.02em] text-black sm:text-5xl">
              Secure Identities. Agents. Secrets.
            </h2>
          </div>
        </Reveal>
        <RevealStagger className="mt-16 grid gap-6 md:grid-cols-3">
          {approach.map((a) => (
            <div key={a.title} className={`${cardBase} h-full rounded-2xl bg-white p-8 shadow-sm hover:shadow-xl`}>
              <h3 className="text-xl font-semibold text-black">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-clutch-ink/70">{a.body}</p>
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <Reveal>
          <h2 className="text-4xl font-semibold -tracking-[0.02em] text-black sm:text-5xl">
            100+ Integrations. Agentless. API-based.
          </h2>
        </Reveal>
        <RevealStagger className="mt-14 flex flex-wrap items-center justify-center gap-8" stagger={0.05}>
          {integrationLogos.map((logo) => (
            <div
              key={logo.alt}
              className={`${cardBase} flex h-16 w-28 items-center justify-center rounded-xl border border-black/5 bg-clutch-mist/50 hover:border-clutch-blue/30 hover:bg-white hover:shadow-md`}
            >
              <Image src={logo.src} alt={logo.alt} width={80} height={32} className="h-8 w-auto" />
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

const values = [
  {
    title: "One-Click Deployment",
    body: "Connect to any cloud provider, SaaS app, vault, code repo, or endpoint in minutes. 100+ integrations, API-based, agentless. No infrastructure changes required.",
  },
  {
    title: "Instant Time to Value",
    body: "Full inventory of your identities, agents, and secrets from day one. Contextualized findings, risk scoring, and actionable recommendations within minutes.",
  },
  {
    title: "Your Data Stays Yours",
    body: "Zero Knowledge Architecture keeps all data within your network. No credentials are ever stored or transmitted. Enterprise-grade security by design.",
  },
];

function ValueProps() {
  return (
    <section className="bg-black py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <RevealStagger className="grid gap-10 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t border-white/15 pt-6">
              <h3 className="text-2xl font-semibold">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{v.body}</p>
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function Customers() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealStagger className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8" stagger={0.06}>
          {customers.map((c) => (
            <Image
              key={c.alt}
              src={c.src}
              alt={c.alt}
              width={130}
              height={36}
              className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            />
          ))}
        </RevealStagger>
        <Reveal>
          <blockquote className="mx-auto mt-20 max-w-4xl text-center">
            <p className="text-balance text-2xl font-medium leading-relaxed text-black sm:text-3xl">
              &ldquo;In today&apos;s threat landscape, having a holistic NHI security solution is
              essential. Clutch&apos;s platform offers a holistic coverage across all organizational
              environments and landscapes.&rdquo;
            </p>
            <footer className="mt-8 flex items-center justify-center gap-4">
              <Image src={asset.nuno} alt="Nuno Teodoro" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <div className="text-left">
                <p className="text-sm font-semibold text-black">Nuno Teodoro</p>
                <p className="text-sm text-clutch-gray">VP Group Cybersecurity</p>
              </div>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section className="bg-clutch-mist py-20">
      <div className="mx-auto max-w-7xl px-6">
        <RevealStagger className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8" stagger={0.05}>
          {awards.map((a) => (
            <Image
              key={a.alt}
              src={a.src}
              alt={a.alt}
              width={90}
              height={90}
              className="h-16 w-auto opacity-70 transition hover:opacity-100"
            />
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-clutch-blue py-32 text-center text-white">
      <Image src={asset.fade} alt="" fill className="pointer-events-none absolute inset-0 object-cover opacity-30" />
      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal>
          <h2 className="text-balance text-4xl font-semibold -tracking-[0.02em] sm:text-6xl">
            Securing Everything That Isn&apos;t a Person
          </h2>
          <a
            href="/book-demo"
            className="mt-10 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-clutch-blue transition active:translate-y-px hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-clutch-blue"
          >
            See Clutch in Action →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <IntroducingClutch />
        <WhatClutchSecures />
        <Approach />
        <Integrations />
        <ValueProps />
        <Customers />
        <Awards />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

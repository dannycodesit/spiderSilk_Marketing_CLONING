// Central registry of locally-downloaded clutch.security assets.
// All files live under /public/images/clutch/ (downloaded from the live site).
const base = "/images/clutch";

export const asset = {
  logo: `${base}/logo-full-black.f177f8fc.svg`,
  shield: `${base}/shield.e98ec6a6.webp`,
  bannerBg: `${base}/banner-bg.d12f8bac.webp`,
  fade: `${base}/fade.f9db1369.webp`,
  cubes: `${base}/cubes.72c36c8a.svg`,
  coinEmpty: `${base}/coin-empty.2f1fc6a5.svg`,
  arrow: `${base}/arrow.bdf1b298.svg`,
  arrowForward: `${base}/arrow-forward.a0978ba3.svg`,
  vectorArrowRight: `${base}/vector-arrow-right.638b6790.svg`,
  existImage1: `${base}/exist-image-1.543ab750.png`,
  existImage2: `${base}/exist-image-2.46439d65.png`,
  existImage3: `${base}/exist-image-3.64cdaa40.png`,
  nuno: `${base}/nuno-teodoro.c0cc5cea.png`,
} as const;

// Logos that scroll in the hero integration marquee.
export const heroLogos: { src: string; alt: string }[] = [
  { src: `${base}/githubcopilot.cdbda99f.svg`, alt: "GitHub Copilot" },
  { src: `${base}/aws.c7dc1041.svg`, alt: "AWS" },
  { src: `${base}/cyberark.fa343690.svg`, alt: "CyberArk" },
  { src: `${base}/langchain.2a8b29da.svg`, alt: "LangChain" },
  { src: `${base}/azure.897ace6c.svg`, alt: "Azure" },
  { src: `${base}/hashicorp.d07d7287.svg`, alt: "HashiCorp" },
  { src: `${base}/github.cada212d.svg`, alt: "GitHub" },
  { src: `${base}/okta.a4deba95.svg`, alt: "Okta" },
  { src: `${base}/gitlab.e3850ea7.svg`, alt: "GitLab" },
  { src: `${base}/openai.9e605be8.svg`, alt: "OpenAI" },
  { src: `${base}/gcp.77b6ea31.svg`, alt: "GCP" },
  { src: `${base}/claude.e01a9f6d.svg`, alt: "Anthropic" },
  { src: `${base}/1password.f643446a.svg`, alt: "1Password" },
  { src: `${base}/mcp.a3830281.svg`, alt: "MCP" },
  { src: `${base}/crewai.6b2839c8.svg`, alt: "CrewAI" },
  { src: `${base}/cursor.32b81948.svg`, alt: "Cursor" },
  { src: `${base}/google.a02a6f13.svg`, alt: "Google" },
];

// Logos shown in the "100+ integrations" wheel/grid.
export const integrationLogos: { src: string; alt: string }[] = [
  { src: `${base}/aws.50efc2e3.svg`, alt: "AWS" },
  { src: `${base}/azure.79941754.svg`, alt: "Azure" },
  { src: `${base}/gcp.77b6ea31.svg`, alt: "Google Cloud" },
  { src: `${base}/github.1a1bd0e1.svg`, alt: "GitHub" },
  { src: `${base}/gitlab.a025e65a.svg`, alt: "GitLab" },
  { src: `${base}/okta.9142746d.svg`, alt: "Okta" },
  { src: `${base}/hashicorp.92e22d01.svg`, alt: "HashiCorp" },
  { src: `${base}/cyberark.dbb777b1.svg`, alt: "CyberArk" },
  { src: `${base}/1password.c31168bc.svg`, alt: "1Password" },
];

// Award badges.
export const awards = Array.from({ length: 7 }, (_, i) => i + 1).map((n) => {
  const hashes: Record<number, string> = {
    1: "7859f2b9",
    2: "60feaf03",
    3: "f71e7be1",
    4: "8e1a8a69",
    5: "031c4cc8",
    6: "435339dc",
    7: "0920662c",
  };
  const names: Record<number, string> = {
    1: "Fortune Cyber60",
    2: "Globee Awards",
    3: "INFOSEC Awards",
    4: "Cyber Security Excellence Awards",
    5: "IT-Harvest CYBER 150",
    6: "CRN Stellar Startups",
    7: "Gartner",
  };
  return { src: `${base}/home-award-${n}.${hashes[n]}.svg`, alt: names[n] };
});

export const certs = [
  { src: `${base}/aicpa_soc.7e053928.svg`, alt: "AICPA SOC" },
  { src: `${base}/iso.cb09c112.svg`, alt: "ISO 27001" },
  { src: `${base}/linux-foundation.93217594.svg`, alt: "Linux Foundation" },
];

export const customers = [
  { src: `${base}/solaris.c86762db.svg`, alt: "Solaris" },
  { src: `${base}/bank-united.e0d7661f.svg`, alt: "Bank United" },
  { src: `${base}/dexcom.6a35fb82.svg`, alt: "Dexcom" },
  { src: `${base}/fluidra.bbb45455.svg`, alt: "Fluidra" },
];

// Source of truth for the homepage Primary Care FAQ.
// Used by the FAQ component AND the JSON-LD on the homepage,
// so structured data and visible content cannot drift apart.

export interface FaqEntry {
  q: string;
  a: string;
}

export const PRIMARY_CARE_FAQ: FaqEntry[] = [
  {
    q: "What does HealthDrive do?",
    a: "HealthDrive gives primary care guidance on any basic phone. A person dials a short code, answers a few short menus and gets guidance. Community health workers follow up with patients who need a person.",
  },
  {
    q: "What has HealthDrive achieved so far?",
    a: "Our pilot enrolled 50 patients and 12 community health workers and recorded 1,247 sessions. After 90 days, 78% of patients were still using the service. The study was published in 2026, and the HealthDrive Family Planning Navigator won First Prize at the Africa Young Innovators for Health Award in December 2026.",
  },
  {
    q: "Do I need a smartphone or internet to use HealthDrive?",
    a: "No. HealthDrive is designed for any basic phone, with no mobile data and no app to download.",
  },
  {
    q: "Can I dial HealthDrive today?",
    a: "Not yet. A working test build is running, and the short codes will open to the public when we connect the service to a mobile network, which we are preparing for 2027. In an emergency, call your local emergency number or go to the nearest health facility.",
  },
  {
    q: "How much does it cost?",
    a: "The pilot was free for patients. We have not opened a public or paid service yet.",
  },
  {
    q: "Where is HealthDrive based?",
    a: "HealthDrive Technologies LTD is registered in Rwanda (Company Code / TIN 156795747, 10 August 2026) and based in Kigali. Our pilot ran in Bugesera and Kayonza districts, Rwanda. In the first half of 2027, we will pilot the Family Planning Navigator with at least 100 women in Nigeria.",
  },
  {
    q: "How can my organisation work with HealthDrive?",
    a: "We welcome ministries of health, community health worker programmes, mobile networks, researchers and funders. Email healthdrive.ltd@gmail.com and tell us what you would like to do together.",
  },
];

export function buildFaqJsonLd(entries: FaqEntry[] = PRIMARY_CARE_FAQ) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

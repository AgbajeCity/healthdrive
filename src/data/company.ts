// Company facts shown on the public site. Every line must be backed by a
// document, a public page or the published study. Do not add estimates.

export const COMPANY_NAME = "HealthDrive Technologies LTD";
export const CONTACT_EMAIL = "healthdrive.ltd@gmail.com";
export const CONTACT_PHONE = "+250 793 245 004";
export const ADDRESS = "KN 78 Street, Kiyovu, Nyarugenge, Kigali, Rwanda";
export const LINKEDIN_URL = "https://www.linkedin.com/company/healthdrive/";
export const DEMO_URL = "https://agbajecity.github.io/healthdrive-demo/";
export const MODEL_URL = "https://github.com/AgbajeCity/HealthDrive-Triage-Chatbot";
export const AWARD_URL =
  "https://www.speakupafrica.org/innovators-from-across-africa-win-50000-africa-young-innovators-for-health-award-to-scale-ai-family-planning-solutions/";

export const COMPANY_FACTS = [
  { stat: "Registered", label: "in Rwanda, company code 156795747" },
  { stat: "2 awards", label: "won in 2026, in Kenya and Guinea" },
  { stat: "US$25,000", label: "in award funding won in 2026, all without giving up equity" },
  { stat: "1 study", label: "published, from a 19-month pilot" },
];

export const MILESTONES = [
  { date: "December 2023", title: "HealthDrive begins", text: "We start building health guidance for the phone people already own." },
  { date: "August 2024", title: "Pilot opens", text: "Patients and community health workers begin using the service in Bugesera and Kayonza districts, Rwanda." },
  { date: "March 2026", title: "Most Entrepreneurial Research Award", text: "We present the pilot at the 2nd Primary Health Care Congress for Africa at Amref International University in Ruiru, Kenya, and win this award." },
  { date: "April 2026", title: "ALU Ventures Lab", text: "The African Leadership University (ALU) Ventures Lab selects HealthDrive for its 12-week venture programme." },
  { date: "May 2026", title: "Pilot study published", text: "The International Journal of Innovative Science and Research Technology (IJISRT) publishes our results." },
  { date: "June 2026", title: "Health Innovation Hub (H2i)", text: "We join H2i at the University of Toronto through its Health Entrepreneurship programme." },
  { date: "August 2026", title: "Company registered", text: "HealthDrive Technologies LTD is registered in Rwanda on 10 August 2026." },
  { date: "December 2026", title: "First Prize in Conakry", text: "The HealthDrive Family Planning Navigator wins First Prize (US$15,000) at the Africa Young Innovators for Health Award in Guinea." },
];

export const NEXT_STEPS = [
  { date: "First half of 2027", title: "Navigator pilot in Nigeria", text: "We will pilot the Family Planning Navigator with at least 100 women." },
  { date: "2027", title: "First live service", text: "We are preparing to connect HealthDrive to a mobile network so people can dial it directly." },
  { date: "After launch", title: "Clinics and Health Hubs", text: "We plan to add mobile clinics and community Health Hubs, starting in Rwanda." },
];

export const PROGRAMMES = [
  "Speak Up Africa",
  "Ouagadougou Partnership",
  "ALU Ventures Lab",
  "Health Innovation Hub (H2i), University of Toronto",
];

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HealthDrive",
  legalName: COMPANY_NAME,
  url: "https://healthdrive.lovable.app/",
  email: CONTACT_EMAIL,
  taxID: "156795747",
  address: { "@type": "PostalAddress", streetAddress: "KN 78 Street, Kiyovu, Nyarugenge", addressLocality: "Kigali", addressCountry: "RW" },
  award: [
    "First Prize, Africa Young Innovators for Health Award 2026",
    "Most Entrepreneurial Research Award, 2nd Primary Health Care Congress for Africa, 2026",
  ],
  sameAs: [LINKEDIN_URL],
};

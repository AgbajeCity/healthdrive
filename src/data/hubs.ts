// Health Hubs listed on the public site.
// IMPORTANT: none of these hubs is operating. They are planned locations only.
// Do not add community health volunteer names or phone numbers here.

export const HUBS_NOTICE = "No Health Hub is open yet. These are the locations in our plan, starting in Rwanda.";

export interface Hub {
  slug: string;
  name: string;
  country: "Rwanda" | "Nigeria";
  district: string;
  type: "Refugee settlement" | "Rural community";
  /** Planned services, not currently available. */
  services: string[];
  /** Approximate map coordinates [lat, lng] */
  coords: [number, number];
  description: string;
}

export const hubs: Hub[] = [
  {
    slug: "mahama",
    name: "Mahama Refugee Camp",
    country: "Rwanda",
    district: "Kirehe District",
    type: "Refugee settlement",
    services: ["Long-term condition follow-up", "Maternal health", "Phone triage support"],
    coords: [-2.2167, 30.7833],
    description:
      "A planned Health Hub for Mahama Refugee Camp in Kirehe District, Rwanda. This is the first location in our plan. It is not open yet.",
  },
  {
    slug: "ado-ekiti",
    name: "Ado-Ekiti",
    country: "Nigeria",
    district: "Ekiti State",
    type: "Rural community",
    services: ["Cardiovascular screening", "Health education", "Emergency referral"],
    coords: [7.6, 5.2],
    description:
      "A planned Health Hub for rural communities around Ado-Ekiti in Ekiti State, Nigeria. It is not open yet.",
  },
  {
    slug: "ogoja",
    name: "Ogoja",
    country: "Nigeria",
    district: "Cross River",
    type: "Refugee settlement",
    services: ["Primary care", "Supply chain coordination", "Community health worker visits"],
    coords: [6.6553, 8.7969],
    description:
      "A planned Health Hub for the Ogoja settlement in Cross River State, Nigeria. It is not open yet.",
  },
];

export const getHub = (slug: string) => hubs.find((h) => h.slug === slug);

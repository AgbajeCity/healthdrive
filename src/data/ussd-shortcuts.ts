// Source of truth for the four USSD short codes in the service design.
// None of these codes is live and no telecom operator agreement exists.
// Every page that shows them must say they are not open to the public yet.

export type UssdService = "emergency" | "clinics" | "health-info" | "community";

export interface UssdShortcut {
  code: string;
  service: UssdService;
  /** Short label users see in the at-a-glance grid. */
  label: string;
  /** One-line description of the planned service. */
  description: string;
}

export const USSD_SHORTCUTS: UssdShortcut[] = [
  {
    code: "*911#",
    service: "emergency",
    label: "Emergency triage",
    description: "Urgent care triage.",
  },
  {
    code: "*123#",
    service: "clinics",
    label: "Find a clinic",
    description: "Help finding the nearest health facility.",
  },
  {
    code: "*456#",
    service: "health-info",
    label: "AI symptom guidance",
    description: "AI-assisted symptom guidance.",
  },
  {
    code: "*789#",
    service: "community",
    label: "Community health worker",
    description: "Contact with a community health worker.",
  },
];

export const ussdServiceMap: Record<string, UssdService> = Object.fromEntries(
  USSD_SHORTCUTS.map((s) => [s.code, s.service]),
);

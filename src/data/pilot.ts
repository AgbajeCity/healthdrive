// Pilot figures shown on the public site. Author-reported results from the
// published study. Always show them with PILOT_LABEL and PILOT_SOURCE.

export const PILOT_LABEL = "Pilot results, published in 2026";

export const STUDY_DOI = "10.38124/ijisrt/26apr2523";
export const STUDY_URL = `https://doi.org/${STUDY_DOI}`;

export const PILOT_SOURCE =
  "Author-reported results. Bugesera and Kayonza districts, Rwanda, August 2024 to March 2026. 50 patients enrolled from 71 approached, with 12 community health workers. Published in the International Journal of Innovative Science and Research Technology (IJISRT), Vol. 11(4).";

export const PILOT_RESULTS = [
  { stat: "78%", label: "of patients still using it after 90 days" },
  { stat: "1,247", label: "sessions recorded" },
  { stat: "89%", label: "retention among patients aged 55 and over" },
  { stat: "92%", label: "of community health workers used it (11 of 12)" },
  { stat: "511", label: "sessions on the AI-assisted symptom check, the most used feature" },
  { stat: "US$2,580", label: "cash cost of the whole 19-month pilot" },
];

export const PILOT_COMPARISON =
  "The study compares its 78% retention with 45% to 65% for similar programmes in Sub-Saharan Africa. The pilot was free for patients.";

// Shown once on every page that describes the service. Keep it true and plain.
export const STATUS_NOTICE =
  "Where we are today: our pilot is complete, a working test build is running, and we are preparing our first live service on a mobile network for 2027. The service is not open to the public yet.";

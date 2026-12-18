# HealthDrive

Primary healthcare for rural and refugee communities in Africa, reached from any basic phone.

HealthDrive Technologies LTD is registered with the Rwanda Development Board in Kigali. A patient dials a short code over Unstructured Supplementary Service Data (USSD), with no internet or app, to check symptoms, reach emergency triage and book a visit. Community health workers then follow up at home from a shared dashboard. Patients pay nothing, because clinics, aid organisations and insurers pay for the service.

This repository holds the HealthDrive web platform: the public site, patient onboarding and consultation booking, the community health hub directory and map, referral tracking, the health worker dashboard and schedule, and the USSD menu demo.

## Evidence

- A 19-month pilot (August 2024 to March 2026) in two rural communities enrolled 50 patients and 12 community health workers and logged 1,247 sessions. After 90 days, 78% of patients were still enrolled, against 45% to 65% for similar programmes in sub-Saharan Africa. The results are published in the International Journal of Innovative Science and Research Technology (IJISRT): https://doi.org/10.38124/ijisrt/26apr2523
- HealthDrive's Family Planning Navigator won First Prize at the Africa Young Innovators for Health Award 2026, presented by Speak Up Africa and the Ouagadougou Partnership in Conakry, Guinea.

## Related

- Live site: https://healthdrive.lovable.app/
- Triage model (fine-tuned Llama-3-8B): https://github.com/AgbajeCity/HealthDrive-Triage-Chatbot
- Company page: https://www.linkedin.com/company/healthdrive/

## Built with

Vite, TypeScript, React, shadcn/ui, Tailwind CSS and Supabase.

## Run locally

```sh
npm install
npm run dev
```

## Team

Ayomide Agbaje, Chief Executive Officer · Florence Kabeya, Chief Technology Officer · Nadia Gikundiro, Chief Clinical Officer. Clinical partner: Amref Health Africa.

## Licence

See [LICENSE](LICENSE).

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PilotResults from "@/components/PilotResults";
import { Button } from "@/components/ui/button";
import { STUDY_URL } from "@/data/pilot";
import { MODEL_URL } from "@/data/company";
import researchAward from "@/assets/research-award-2026.jpg";

const USE = [
  { label: "Symptom check", sessions: 511, share: "41%" },
  { label: "Emergency triage", sessions: 349, share: "28%" },
  { label: "Community health worker", sessions: 237, share: "19%" },
  { label: "Finding a clinic", sessions: 150, share: "12%" },
];

const Results = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Results" description="HealthDrive's published 19-month pilot: 50 patients, 12 community health workers, 1,247 sessions and 78% of patients still using the service after 90 days." path="/results" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-14 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground max-w-3xl">We tested it with patients and published what we found.</h1>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl">Our 19-month pilot in Rwanda shows that people keep using health guidance on a basic phone, including patients aged 55 and over.</p>
          <Button asChild size="lg" className="mt-7"><a href={STUDY_URL} target="_blank" rel="noopener noreferrer">Read the published study</a></Button>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl"><PilotResults /></div>
      </section>

      <section className="py-16 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <h2 className="text-3xl font-bold text-foreground">What patients used it for</h2>
            <p className="text-muted-foreground mt-3">Share of all 1,247 pilot sessions. In interviews, 14 of 15 people said they spent less on transport.</p>
          </div>
          <ul className="space-y-5">
            {USE.map((u) => (
              <li key={u.label}>
                <div className="flex justify-between gap-4 text-foreground"><span>{u.label}</span><span className="text-muted-foreground">{u.share} ({u.sessions})</span></div>
                <div className="h-2 rounded-full bg-muted mt-2" aria-hidden="true"><div className="h-2 rounded-full bg-primary" style={{ width: u.share }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <img src={researchAward} alt="Most Entrepreneurial Research Award certificate presented to Ayomide Agbaje" loading="lazy" decoding="async" className="rounded-2xl w-full aspect-[3/2] object-cover" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Presented to health professionals</h2>
            <p className="text-muted-foreground mt-4">We presented the study at the 2nd Primary Health Care Congress for Africa at Amref International University in Ruiru, Kenya, from 4 to 6 March 2026. It won the Most Entrepreneurial Research Award.</p>
            <h3 className="text-xl font-semibold text-foreground mt-8">Our AI research</h3>
            <p className="text-muted-foreground mt-3">We fine-tuned an open-source language model, Llama-3-8B, to answer medical questions in English. Its score on a standard text-matching test, called BLEU, rose from 16.30 to 40.59 on 200 test questions. It is a research model and we do not use it for patient care.</p>
            <a href={MODEL_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary underline underline-offset-4 hover:no-underline">See the code and results</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Results;

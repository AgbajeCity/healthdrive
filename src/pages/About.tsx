import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { ADDRESS, AWARD_URL, COMPANY_FACTS, COMPANY_NAME, MILESTONES, PROGRAMMES } from "@/data/company";
import portrait from "@/assets/first-prize-portrait-2026.jpg";

const details = [
  ["Legal name", COMPANY_NAME],
  ["Company Code / TIN", "156795747"],
  ["Registered", "10 August 2026, Rwanda"],
  ["Office", ADDRESS],
  ["Leadership", "Three co-founders, two of them women"],
  ["2026 award funding", "US$25,000: the US$15,000 First Prize and a US$10,000 award approved by the ALU Ventures Lab"],
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Company" description="HealthDrive Technologies LTD is a health technology company registered in Rwanda. Our story, milestones, awards and company details." path="/about" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Health guidance for the phone people already own.</h1>
            <p className="text-lg text-muted-foreground mt-5">In March 2020, our co-founder Ayomide Agbaje waited five hours at a hospital before anyone treated him. Many people around him carried a phone and still had no way to get health advice before they reached a clinic.</p>
            <p className="text-lg text-muted-foreground mt-4">He began HealthDrive in December 2023 to change that. Today we are a registered company with a published pilot and two awards for the work.</p>
          </div>
          <figure>
            <img src={portrait} alt="Ayomide Agbaje smiling with the First Prize cheque in Conakry, Guinea" width={900} height={600} decoding="async" className="rounded-2xl shadow-2xl w-full aspect-[3/2] object-cover" />
            <figcaption className="text-sm text-muted-foreground mt-3">Ayomide Agbaje in Conakry, December 2026.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Company facts" className="border-y border-border bg-card/40">
        <dl className="container mx-auto px-4 max-w-6xl py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY_FACTS.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-muted-foreground mt-1">{f.label}</dt>
              <dd className="text-2xl md:text-3xl font-bold text-foreground">{f.stat}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">Our record</h2>
          <ol className="border-l border-border ml-2 space-y-9">
            {MILESTONES.map((m) => (
              <li key={m.title} className="relative pl-8">
                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-primary" aria-hidden="true" />
                <p className="text-sm text-primary font-medium">{m.date}</p>
                <h3 className="text-lg font-semibold text-foreground mt-1">{m.title}</h3>
                <p className="text-muted-foreground mt-1 max-w-2xl">{m.text}</p>
              </li>
            ))}
          </ol>
          <a href={AWARD_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-8 text-primary underline underline-offset-4 hover:no-underline">Read the First Prize announcement</a>
        </div>
      </section>

      <section className="py-16 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Company details</h2>
            <dl className="divide-y divide-border">
              {details.map(([k, v]) => (
                <div key={k} className="py-4 grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-6"><dt className="text-muted-foreground">{k}</dt><dd className="text-foreground">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Awards and programmes</h2>
            <p className="text-muted-foreground mb-5">Organisations that have presented us with an award or selected us for a programme.</p>
            <ul className="divide-y divide-border border-y border-border">
              {PROGRAMMES.map((p) => <li key={p} className="py-4 text-lg font-medium text-foreground">{p}</li>)}
            </ul>
            <div className="flex flex-wrap gap-3 mt-8">
              <Button asChild><Link to="/team">Meet the team</Link></Button>
              <Button asChild variant="outline"><Link to="/contact">Contact us</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;

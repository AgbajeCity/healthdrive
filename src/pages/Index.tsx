import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, Phone, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PilotResults from "@/components/PilotResults";
import PhoneScreen from "@/components/PhoneScreen";
import PrimaryCareFAQ from "@/components/PrimaryCareFAQ";
import StatusLine from "@/components/StatusLine";
import firstPrize from "@/assets/first-prize-conakry-2026.jpg";
import prizePortrait from "@/assets/first-prize-portrait-2026.jpg";
import researchAward from "@/assets/research-award-2026.jpg";
import { buildFaqJsonLd } from "@/data/faq";
import { AWARD_URL, COMPANY_FACTS, DEMO_URL, NEXT_STEPS, ORGANIZATION_JSON_LD } from "@/data/company";

const steps = [
  { icon: Phone, title: "Dial a short code", text: "It is built for any basic phone, with no app and no internet." },
  { icon: MessageSquare, title: "Get guidance", text: "Short menus cover symptoms, clinics and family planning." },
  { icon: Users, title: "A health worker follows up", text: "Community health workers stay in touch with patients who need a person." },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo
      title="HealthDrive | Primary care guidance on any basic phone"
      description="HealthDrive gives primary care guidance on any basic phone, with no internet. Published pilot with 78% retention at 90 days. First Prize, Africa Young Innovators for Health Award 2026."
      path="/"
      jsonLd={[buildFaqJsonLd(), ORGANIZATION_JSON_LD]}
    />
    <main id="main" tabIndex={-1} className="outline-none">
      {/* Hero */}
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
              Primary care guidance on <span className="text-primary">any basic phone</span>.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              HealthDrive is a health technology company in Kigali, Rwanda. We help people in rural and refugee communities get health guidance by dialling a short code, with community health workers to follow up. In our published pilot, 78% of patients were still using it after 90 days.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild><Link to="/results">See our results</Link></Button>
              <Button size="lg" variant="outline" asChild><a href={DEMO_URL} target="_blank" rel="noopener noreferrer">Watch the demo</a></Button>
            </div>
          </div>
          <figure>
            <img src={firstPrize} alt="Ayomide Agbaje, Chief Executive Officer of HealthDrive, holding the First Prize cheque and trophy on stage in Conakry, Guinea" width={1600} height={900} decoding="async" className="rounded-2xl shadow-2xl object-cover w-full aspect-[16/10]" />
            <figcaption className="text-sm text-muted-foreground mt-3">
              First Prize, Africa Young Innovators for Health Award. Conakry, Guinea, 3 December 2026.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Company facts */}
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

      {/* Pilot */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <PilotResults />
          <div className="mt-8"><StatusLine /></div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">How it works</h2>
            <ol className="space-y-7">
              {steps.map((s) => (
                <li key={s.title} className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-full flex items-center justify-center"><s.icon className="w-6 h-6 text-primary" aria-hidden="true" /></div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                    <p className="text-muted-foreground mt-1 max-w-lg">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button asChild variant="outline" className="mt-9"><Link to="/services">Explore our services <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" /></Link></Button>
          </div>
          <div className="lg:w-[320px]"><PhoneScreen /></div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Recognition</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card/90 border-border/50 overflow-hidden">
              <img src={prizePortrait} alt="Ayomide Agbaje with the First Prize cheque in Conakry" loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover" />
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground">First Prize, Africa Young Innovators for Health Award 2026</h3>
                <p className="text-muted-foreground mt-3">The HealthDrive Family Planning Navigator won one of two first prizes, from 94 applications across 25 African countries. Speak Up Africa and the Ouagadougou Partnership presented the award.</p>
                <a href={AWARD_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary underline underline-offset-4 hover:no-underline">Read the announcement</a>
              </CardContent>
            </Card>
            <Card className="bg-card/90 border-border/50 overflow-hidden">
              <img src={researchAward} alt="Most Entrepreneurial Research Award certificate presented to Ayomide Agbaje" loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover" />
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground">Most Entrepreneurial Research Award, March 2026</h3>
                <p className="text-muted-foreground mt-3">Won at the 2nd Primary Health Care Congress for Africa, at Amref International University in Ruiru, Kenya, where we presented the pilot study.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="py-16 md:py-20 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">What comes next</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {NEXT_STEPS.map((n) => (
              <div key={n.title} className="border-t-2 border-primary pt-5">
                <p className="text-sm text-primary font-medium">{n.date}</p>
                <h3 className="text-lg font-semibold text-foreground mt-1">{n.title}</h3>
                <p className="text-muted-foreground mt-2">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PrimaryCareFAQ />

      {/* Contact */}
      <section className="py-16 bg-gradient-hero border-t border-border">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Work with HealthDrive</h2>
            <p className="text-muted-foreground mt-2 max-w-xl">We welcome ministries of health, community health worker programmes, mobile networks, researchers and funders.</p>
          </div>
          <Button size="lg" asChild className="self-start md:self-auto"><Link to="/contact">Contact us</Link></Button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Index;

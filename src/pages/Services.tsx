import { Link } from "react-router-dom";
import { Activity, HeartPulse, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PhoneScreen from "@/components/PhoneScreen";
import StatusLine from "@/components/StatusLine";
import { Button } from "@/components/ui/button";
import { AWARD_URL, DEMO_URL } from "@/data/company";

const linkClass = "text-primary underline underline-offset-4 hover:no-underline";

const Services = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Services" description="HealthDrive's basic-phone health guidance, community health worker follow-up and Family Planning Navigator, and what we plan to add next." path="/services" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl">Health guidance that needs no internet.</h1>
            <p className="text-lg text-muted-foreground mt-5 max-w-xl">HealthDrive uses Unstructured Supplementary Service Data (USSD), the short menus a person opens by dialling a code. It is built for any basic phone.</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Button size="lg" asChild><a href={DEMO_URL} target="_blank" rel="noopener noreferrer">Watch the demo</a></Button>
              <Button size="lg" variant="outline" asChild><Link to="/results">See our results</Link></Button>
            </div>
            <div className="mt-9"><StatusLine /></div>
          </div>
          <div className="lg:w-[300px]"><PhoneScreen /></div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl space-y-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What we have built</h2>
          <article className="grid md:grid-cols-[72px_1fr] gap-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center"><Activity className="w-7 h-7 text-primary" aria-hidden="true" /></div>
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-foreground">Primary care guidance by short code</h3>
              <p className="text-muted-foreground mt-3">Short menus for symptom guidance, emergency triage and finding a clinic. Patients in our pilot used the AI-assisted symptom check more than any other feature, with 511 of 1,247 sessions.</p>
              <Link to="/ussd" className={`${linkClass} inline-block mt-4`}>See how the short codes work</Link>
            </div>
          </article>
          <article className="grid md:grid-cols-[72px_1fr] gap-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center"><Users className="w-7 h-7 text-primary" aria-hidden="true" /></div>
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-foreground">Community health worker follow-up</h3>
              <p className="text-muted-foreground mt-3">The phone gives guidance, and a trained person follows up when a patient needs one. Eleven of the 12 community health workers in our pilot used the platform.</p>
            </div>
          </article>
          <article className="grid md:grid-cols-[72px_1fr] gap-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center"><HeartPulse className="w-7 h-7 text-primary" aria-hidden="true" /></div>
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-foreground">Family Planning Navigator</h3>
              <p className="text-muted-foreground mt-3">A woman answers a few private questions on a basic phone and gets an answer suited to her health situation, checked against World Health Organization (WHO) guidance. When something looks urgent, it alerts a community health worker. This prototype won First Prize at the Africa Young Innovators for Health Award 2026.</p>
              <a href={AWARD_URL} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-block mt-4`}>Read the award announcement</a>
            </div>
          </article>
        </div>
      </section>

      <section className="py-16 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What we plan to add</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl">These are future services. We will add them after the first live service on a mobile network.</p>
          <div className="grid md:grid-cols-2 gap-8 mt-9">
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-semibold text-foreground">Mobile clinics</h3>
              <p className="text-muted-foreground mt-2">Solar-powered vans that bring screening and treatment to places where clinics are scarce.</p>
              <Link to="/schedule" className={`${linkClass} inline-block mt-4`}>About our mobile clinic plan</Link>
            </div>
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-semibold text-foreground">Community Health Hubs</h3>
              <p className="text-muted-foreground mt-2">Local places where health workers keep up with patients between visits.</p>
              <Link to="/health-hubs" className={`${linkClass} inline-block mt-4`}>About our Health Hub plan</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Services;

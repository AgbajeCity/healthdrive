import { Mail, MapPin, Phone, Linkedin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { ADDRESS, COMPANY_NAME, CONTACT_EMAIL, CONTACT_PHONE, LINKEDIN_URL } from "@/data/company";

const reasons = [
  { title: "Health programmes and ministries", text: "Bring basic-phone guidance to community health worker programmes." },
  { title: "Mobile networks", text: "Work with us on short codes for the first live service." },
  { title: "Researchers", text: "Build on our published pilot or plan a larger study with us." },
  { title: "Funders and press", text: "Ask for our company documents, data or an interview." },
];

const Contact = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Contact" description="Contact HealthDrive Technologies LTD in Kigali, Rwanda, about partnerships, research, funding and press." path="/contact" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Talk to our team</h1>
            <p className="text-lg text-muted-foreground mt-5 max-w-xl">Tell us who you are and what you would like to do with HealthDrive.</p>
            <Button size="lg" asChild className="mt-7"><a href={`mailto:${CONTACT_EMAIL}`}>Email HealthDrive</a></Button>
          </div>
          <address className="not-italic space-y-5 text-foreground lg:pt-2">
            <p className="font-semibold text-lg">{COMPANY_NAME}</p>
            <p className="flex gap-3"><Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" /><a className="hover:text-primary underline underline-offset-4 break-all" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p className="flex gap-3"><Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" /><a className="hover:text-primary underline underline-offset-4" href={`tel:${CONTACT_PHONE.replace(/ /g, "")}`}>{CONTACT_PHONE}</a></p>
            <p className="flex gap-3"><MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" /><span>{ADDRESS}</span></p>
            <p className="flex gap-3"><Linkedin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" /><a className="hover:text-primary underline underline-offset-4" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">HealthDrive on LinkedIn</a></p>
          </address>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-8">Ways to work with us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-border pt-5"><h3 className="text-lg font-semibold text-foreground">{r.title}</h3><p className="text-muted-foreground mt-2">{r.text}</p></div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-12 max-w-2xl">This line is for business enquiries. For a medical emergency, call your local emergency number or go to the nearest health facility.</p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Contact;

import { Link } from "react-router-dom";
import { Heart, MapPin, MessageSquare, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PhoneScreen from "@/components/PhoneScreen";
import StatusLine from "@/components/StatusLine";
import { Card, CardContent } from "@/components/ui/card";
import { USSD_SHORTCUTS } from "@/data/ussd-shortcuts";

const icons = { emergency: Heart, clinics: MapPin, "health-info": MessageSquare, community: Users };
const colors = { emergency: "text-red-500", clinics: "text-blue-500", "health-info": "text-green-500", community: "text-purple-500" };
const NOT_YET =
  "You cannot dial these codes yet. This is our service design, and we will open the codes to the public when we connect to a mobile network. In an emergency, call your local emergency number or go to the nearest health facility.";
const steps = ["Dial a code on any basic phone.", "Read the short menu on the screen.", "Press a number to choose.", "Get guidance, or ask for a health worker."];

const USSD = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Short codes" description="How HealthDrive's basic-phone short codes are designed to work. The codes are not open to the public yet." path="/ussd" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl">Four short codes, one service.</h1>
            <p className="text-lg text-muted-foreground mt-5 max-w-xl">Unstructured Supplementary Service Data (USSD) opens a menu on any phone, with no app and no internet.</p>
            <div className="mt-8"><StatusLine text={NOT_YET} /></div>
          </div>
          <div className="lg:w-[300px]"><PhoneScreen /></div>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-8">What each code will do</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="ussd-shortcuts">
            {USSD_SHORTCUTS.map((s) => {
              const Icon = icons[s.service];
              return (
                <Card key={s.code} className="bg-card/90 border-border/50" data-testid={`ussd-shortcut-${s.service}`} data-code={s.code}>
                  <CardContent className="p-6">
                    <Icon className={`w-7 h-7 mb-4 ${colors[s.service]}`} aria-hidden="true" />
                    <p className="font-mono text-2xl font-bold text-foreground">{s.code}</p>
                    <h3 className="font-semibold text-foreground mt-2">{s.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{s.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-16 bg-card/40 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-8">How a person will use it</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <li key={s}><span className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{i + 1}</span><p className="text-foreground mt-3">{s}</p></li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground mt-10"><Link to="/privacy" className="text-primary underline underline-offset-4 hover:no-underline">Privacy Notice</Link>: how we handle personal data.</p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default USSD;

import { MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import StatusLine from "@/components/StatusLine";
import { Card, CardContent } from "@/components/ui/card";
import { hubs, HUBS_NOTICE } from "@/data/hubs";

const HealthHubs = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Future Health Hubs" description="Where HealthDrive plans to open community Health Hubs in Rwanda and Nigeria. No Health Hub is open yet." path="/health-hubs" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-14 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our Health Hub plan</h1>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl">Health Hubs will be local places where community health workers keep up with patients between visits.</p>
          <div className="mt-8"><StatusLine text={HUBS_NOTICE} /></div>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-8">Planned locations</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {hubs.map((hub) => (
              <Card key={hub.slug} className="bg-card/90 border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground">{hub.name}</h3>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1"><MapPin className="w-4 h-4" aria-hidden="true" /> {hub.district}, {hub.country}</p>
                  <p className="text-muted-foreground mt-4">Focus: {hub.services.join(", ").toLowerCase()}.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default HealthHubs;

import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import StatusLine from "@/components/StatusLine";
import { Button } from "@/components/ui/button";
import { PLANNED_FIRST_DEPLOYMENT } from "@/data/schedule";

const Schedule = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Future mobile clinics" description="HealthDrive's plan for mobile clinics, starting in Rwanda. No clinic is in service yet and no visits are scheduled." path="/schedule" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-16 md:pt-32 min-h-[60vh]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our mobile clinic plan</h1>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl">After our phone service goes live, we want to add solar-powered vans that bring screening and treatment to places where clinics are scarce.</p>
          <div className="mt-8"><StatusLine text={PLANNED_FIRST_DEPLOYMENT} /></div>
          <div className="flex flex-wrap gap-3 mt-9">
            <Button asChild><Link to="/contact">Talk to us about it</Link></Button>
            <Button asChild variant="outline"><Link to="/services">Back to services</Link></Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Schedule;

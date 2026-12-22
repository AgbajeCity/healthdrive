import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { teamMembers } from "@/data/team";

const Team = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <Seo title="Team" description="Meet the co-founders of HealthDrive, a primary care guidance service for basic phones." path="/team" />
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="bg-gradient-hero pt-28 pb-14 md:pt-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Meet the team</h1>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl">Three co-founders lead HealthDrive's business, technology and clinical work.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-3 gap-10">
          {teamMembers.map((m) => (
            <article key={m.slug}>
              <img src={m.image} alt={m.name} width={600} height={600} className="rounded-2xl w-full aspect-square object-cover" />
              <h2 className="text-2xl font-bold text-foreground mt-5">{m.name}</h2>
              <p className="text-primary font-medium mt-1">{m.role}</p>
              <p className="text-muted-foreground mt-4 leading-relaxed">{m.bio}</p>
              <p className="text-sm text-foreground mt-4">{m.specialties.join(", ")}</p>
            </article>
          ))}
        </div>
        <div className="container mx-auto px-4 max-w-6xl mt-14"><Button asChild><Link to="/contact">Contact the team</Link></Button></div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Team;

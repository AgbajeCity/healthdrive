import { Link } from "react-router-dom";
import { COMPANY_NAME, CONTACT_EMAIL, DEMO_URL, LINKEDIN_URL } from "@/data/company";
import { STUDY_URL } from "@/data/pilot";

const linkClass =
  "text-muted-foreground hover:text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

const Footer = () => (
  <footer className="border-t border-border bg-background" role="contentinfo">
    <div className="container mx-auto px-4 max-w-6xl py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p className="text-xl font-bold text-primary mb-2">HealthDrive</p>
        <p className="text-sm text-muted-foreground">Primary care guidance on any basic phone, for rural and refugee communities.</p>
      </div>
      <nav aria-label="Company">
        <p className="text-sm font-semibold text-foreground mb-3">Company</p>
        <ul className="space-y-2 text-sm">
          <li><Link className={linkClass} to="/about">About us</Link></li>
          <li><Link className={linkClass} to="/team">Team</Link></li>
          <li><Link className={linkClass} to="/results">Results</Link></li>
          <li><Link className={linkClass} to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <nav aria-label="Service">
        <p className="text-sm font-semibold text-foreground mb-3">Service</p>
        <ul className="space-y-2 text-sm">
          <li><Link className={linkClass} to="/services">What we do</Link></li>
          <li><Link className={linkClass} to="/ussd">Short codes</Link></li>
          <li><Link className={linkClass} to="/health-hubs">Future Health Hubs</Link></li>
          <li><Link className={linkClass} to="/schedule">Future mobile clinics</Link></li>
        </ul>
      </nav>
      <div>
        <p className="text-sm font-semibold text-foreground mb-3">Links</p>
        <ul className="space-y-2 text-sm">
          <li><a className={linkClass} href={STUDY_URL} target="_blank" rel="noopener noreferrer">Published study</a></li>
          <li><a className={linkClass} href={DEMO_URL} target="_blank" rel="noopener noreferrer">Product demo</a></li>
          <li><a className={linkClass} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>Email us</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border">
      <div className="container mx-auto px-4 max-w-6xl py-5 flex flex-col sm:flex-row gap-3 justify-between text-xs text-muted-foreground">
        <p>{COMPANY_NAME}. Registered in Rwanda, Company Code / TIN 156795747. Kigali.</p>
        <Link to="/privacy" className="text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">Privacy Notice</Link>
      </div>
    </div>
  </footer>
);

export default Footer;

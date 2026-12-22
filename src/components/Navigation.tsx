import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cross, Menu, X } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { to: "/services", label: "Services" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "Company" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border" aria-label="Main">
      <div className="container mx-auto px-4 max-w-6xl py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2" aria-label="HealthDrive home">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Cross className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-foreground">HealthDrive</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                aria-current={pathname === l.to ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-primary ${pathname === l.to ? "text-primary" : "text-muted-foreground"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button asChild><Link to="/contact">Partner with us</Link></Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div id="mobile-menu" className="md:hidden mt-4 pb-4 space-y-4">
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="block py-1 font-medium text-muted-foreground hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Button asChild className="w-full"><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Partner with us</Link></Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

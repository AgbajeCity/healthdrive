import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Results from "./pages/Results";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Chat from "./pages/Chat";
import BookConsultation from "./pages/BookConsultation";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import OnboardingWelcome from "./pages/OnboardingWelcome";
import OnboardingComplete from "./pages/OnboardingComplete";
import Profile from "./pages/Profile";
import USSD from "./pages/USSD";
import HealthHubs from "./pages/HealthHubs";
import Schedule from "./pages/Schedule";
import ReferralStatus from "./pages/ReferralStatus";
import Admin from "./pages/Admin";
import Privacy from "./pages/Privacy";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/results" element={<Results />} />
          <Route path="/about" element={<About />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/book-consultation" element={<BookConsultation />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/onboarding/welcome" element={<OnboardingWelcome />} />
          <Route path="/onboarding/complete" element={<OnboardingComplete />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/ussd" element={<USSD />} />
          <Route path="/map" element={<HealthHubs />} />
          <Route path="/health-hubs" element={<HealthHubs />} />
          <Route path="/health-hubs/:slug" element={<HealthHubs />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/referrals" element={<ReferralStatus />} />
          <Route path="/referrals/:code" element={<ReferralStatus />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/referrals" element={<Admin />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

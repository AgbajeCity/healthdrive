import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import type { ReactElement } from "react";
import Index from "@/pages/Index";
import Services from "@/pages/Services";
import USSD from "@/pages/USSD";
import HealthHubs from "@/pages/HealthHubs";
import Schedule from "@/pages/Schedule";
import Results from "@/pages/Results";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Team from "@/pages/Team";
import { STATUS_NOTICE } from "@/data/pilot";

const text = (el: ReactElement) =>
  render(<HelmetProvider><MemoryRouter>{el}</MemoryRouter></HelmetProvider>).container.textContent || "";

describe("Public copy", () => {
  it("states plainly that the service is not open to the public yet", () => {
    expect(STATUS_NOTICE).toMatch(/not open to the public yet/);
    expect(text(<Index />)).toContain(STATUS_NOTICE);
    expect(text(<Services />)).toContain(STATUS_NOTICE);
    expect(text(<USSD />)).toMatch(/cannot dial these codes yet/);
    expect(text(<HealthHubs />)).toMatch(/No Health Hub is open yet/);
    expect(text(<Schedule />)).toMatch(/No mobile clinic is in service yet/);
  });

  it("uses no em or en dashes in visible copy", () => {
    for (const page of [<Index />, <Services />, <USSD />, <HealthHubs />, <Schedule />, <Results />, <About />, <Contact />, <Team />]) {
      expect(text(page)).not.toMatch(/[\u2013\u2014]/);
    }
  });
});

import { useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { StarBackground } from "./StarBackground";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { OpeningIntro } from "./OpeningIntro";
import { createSpaceField } from "../lib/spaceField";

// Shared chrome for every page, so the star field and navbar stay put when
// moving between the home page and a research page.
export const SiteLayout = () => {
  const { pathname, hash } = useLocation();
  const [introOpen, setIntroOpen] = useState(() => {
    return pathname === "/" && !hash && localStorage.getItem("theme") !== "light" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [fields] = useState(() => ({ departure: createSpaceField(), arrival: createSpaceField() }));
  const [arrived, setArrived] = useState(false);
  const arrive = useCallback(() => setArrived(true), []);
  const closeIntro = useCallback(() => {
    setArrived(true);
    setIntroOpen(false);
  }, []);

  return (
    <div className={`min-h-screen bg-background text-foreground overflow-x-hidden${introOpen ? " portfolio-opening" : ""}`}>
      <div inert={introOpen} data-intro-content>
      <ThemeToggle />
      <StarBackground field={introOpen && !arrived ? fields.departure : fields.arrival} />
      <Navbar />
      <Outlet />
      <Footer />
      </div>
      {introOpen && <OpeningIntro onComplete={closeIntro} onArrive={arrive} />}
    </div>
  );
};

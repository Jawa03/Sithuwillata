import { Outlet } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";
import { DonateModalProvider } from "./DonateModal";
import { ReferPopupProvider } from "./ReferPopup";

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <DonateModalProvider>
        <ReferPopupProvider>
        <div className="relative bg-brand-cream">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-yellow focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-ink"
          >
            Skip to content
          </a>
          <ScrollManager />
          <Navbar />
          {/* Pages switch instantly: no transition between routes. */}
          <main id="main">
            <Outlet />
          </main>
          <Footer />
        </div>
        </ReferPopupProvider>
      </DonateModalProvider>
    </MotionConfig>
  );
}

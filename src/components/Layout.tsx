import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";
import { DonateModalProvider } from "./DonateModal";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <DonateModalProvider>
        <div className="relative bg-brand-cream">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-yellow focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-ink"
          >
            Skip to content
          </a>
          <ScrollManager />
          <Navbar />
          {/* Gentle fade-up on every route change keeps navigation feeling alive. */}
          <motion.main
            key={pathname}
            id="main"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.main>
          <Footer />
        </div>
      </DonateModalProvider>
    </MotionConfig>
  );
}

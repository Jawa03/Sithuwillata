import { Outlet } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative bg-brand-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-charcoal focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <ScrollManager />
        <Navbar />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

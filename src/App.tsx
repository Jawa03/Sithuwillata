import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Impact from "./pages/Impact";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Volunteer from "./pages/Volunteer";
import { LanguageProvider } from "./i18n";
import { ContentProvider } from "./content";

// Loaded on demand so the dashboard never weighs down the public site.
const Admin = lazy(() => import("./admin/Admin"));

export default function App() {
  return (
    <LanguageProvider>
      <ContentProvider>
        <Routes>
          <Route
            path="admin/*"
            element={
              <Suspense fallback={null}>
                <Admin />
              </Suspense>
            }
          />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="impact" element={<Impact />} />
            <Route path="projects" element={<Projects />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="volunteer" element={<Volunteer />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </ContentProvider>
    </LanguageProvider>
  );
}

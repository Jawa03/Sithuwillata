import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Impact from "./pages/Impact";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Activities from "./pages/Activities";
import About from "./pages/About";
import Volunteer from "./pages/Volunteer";
import Diary from "./pages/Diary";
import DiaryEntryPage from "./pages/DiaryEntry";
import Recommend from "./pages/Recommend";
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
            <Route path="activities" element={<Activities />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="about" element={<About />} />
            {/* The gallery is a section of Activities now; keep old links working. */}
            <Route path="gallery" element={<Navigate to="/activities#gallery" replace />} />
            <Route path="diary" element={<Diary />} />
            <Route path="diary/:slug" element={<DiaryEntryPage />} />
            <Route path="recommend" element={<Recommend />} />
            <Route path="volunteer" element={<Volunteer />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </ContentProvider>
    </LanguageProvider>
  );
}

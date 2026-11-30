import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { DEFAULT_CONTENT, entrySlug, initiativeHasContent, initiativeSlug } from "./content";

/** Renders the app for a single route to an HTML string (used by prerender.mjs). */
export function render(url: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  );
}

/** The routes that get their own prerendered .html file. */
export const ROUTES = [
  "/",
  "/impact",
  "/activities",
  "/projects",
  "/about",
  "/diary",
  "/recommend",
  "/volunteer",
  ...DEFAULT_CONTENT.diary.map((entry) => `/diary/${entrySlug(entry)}`),
  ...DEFAULT_CONTENT.initiatives
    .filter((item) => item.published && initiativeHasContent(item))
    .map((item) => `/projects/${initiativeSlug(item)}`),
];

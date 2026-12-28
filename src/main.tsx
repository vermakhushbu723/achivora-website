import ReactDOM from "react-dom/client";
import App, { browserRouter } from "./App";
import { initAnalytics } from "./lib/analytics";
import "./fonts.css";
import "./index.css";

// Loads GA4 only when its id is configured. The Meta Pixel is in index.html.
initAnalytics();

const root = document.getElementById("root")!;

// The page's code is loaded before React takes over, so a prerendered page
// keeps its content on screen instead of blinking to an empty shell.
// Only undefined when there is no window, and this file runs in the browser.
const router = browserRouter!;
router.load().finally(() => {
  if (root.hasChildNodes()) {
    // Tells the router its markup came from the prerender step, so it builds
    // the same tree and does not load the page a second time.
    router.ssr = { manifest: undefined };
    ReactDOM.hydrateRoot(root, <App />);
  } else {
    ReactDOM.createRoot(root).render(<App />);
  }
});

import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import { initAnalytics } from "./lib/analytics";
import "./index.css";

// Loads the Meta Pixel and GA4 only when their ids are configured; a no-op
// otherwise, so nothing third-party runs until the marketing team adds them.
initAnalytics();

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);

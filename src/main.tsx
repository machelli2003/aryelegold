import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter, MemoryRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { EnquiryProvider } from "@/lib/enquiry";
import App from "./App";
import "./index.css";

// The one-file preview cannot use normal URLs, so it falls back to hash or in-memory routing.
const single = import.meta.env.MODE === "single";
const Router = !single ? BrowserRouter : window.self !== window.top || !/^(https?|file):/.test(location.protocol) ? MemoryRouter : HashRouter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <MotionConfig reducedMotion="user">
        <EnquiryProvider><App /></EnquiryProvider>
      </MotionConfig>
    </Router>
  </StrictMode>,
);

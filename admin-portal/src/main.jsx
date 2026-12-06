import React from "react";
import { createRoot } from "react-dom/client";
import { ConvexReactClient } from "convex/react";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import App from "./App";
import "./portal.css";

const client = new ConvexReactClient(
  import.meta.env.VITE_PORTAL_URL || "https://wry-bat-824.convex.cloud",
);
createRoot(document.getElementById("root")).render(
  <ConvexAuthProvider client={client}>
    <App />
  </ConvexAuthProvider>,
);

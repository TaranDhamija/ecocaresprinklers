import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import LightingPage from "./pages/services/lighting";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="service-detail">
      <LightingPage />
    </SiteFrame>
  </React.StrictMode>,
);

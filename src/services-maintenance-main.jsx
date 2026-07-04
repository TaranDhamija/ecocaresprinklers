import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import MaintenancePage from "./pages/services/maintenance";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="service-detail">
      <MaintenancePage />
    </SiteFrame>
  </React.StrictMode>,
);

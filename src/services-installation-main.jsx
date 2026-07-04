import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import InstallationPage from "./pages/services/installation";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="service-detail">
      <InstallationPage />
    </SiteFrame>
  </React.StrictMode>,
);

import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import WinterizationPage from "./pages/services/winterization";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="service-detail">
      <WinterizationPage />
    </SiteFrame>
  </React.StrictMode>,
);

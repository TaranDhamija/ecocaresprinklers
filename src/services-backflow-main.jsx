import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import BackflowPage from "./pages/services/backflow";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="service-detail">
      <BackflowPage />
    </SiteFrame>
  </React.StrictMode>,
);

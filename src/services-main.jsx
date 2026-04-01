import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import ServicesPage from "./pages/ServicesPage";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="services">
      <ServicesPage />
    </SiteFrame>
  </React.StrictMode>,
);

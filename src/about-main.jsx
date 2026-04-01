import React from "react";
import ReactDOM from "react-dom/client";
import SiteFrame from "./components/SiteFrame";
import AboutPage from "./pages/AboutPage";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteFrame page="about">
      <AboutPage />
    </SiteFrame>
  </React.StrictMode>,
);

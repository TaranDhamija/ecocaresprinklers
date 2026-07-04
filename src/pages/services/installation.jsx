import React from "react";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../data/services";

export default function InstallationPage() {
  const service = services.find((item) => item.slug === "installation");
  return <ServiceDetail {...service} />;
}

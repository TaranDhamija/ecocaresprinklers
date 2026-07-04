import React from "react";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../data/services";

export default function MaintenancePage() {
  const service = services.find((item) => item.slug === "maintenance");
  return <ServiceDetail {...service} />;
}

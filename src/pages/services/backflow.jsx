import React from "react";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../data/services";

export default function BackflowPage() {
  const service = services.find((item) => item.slug === "backflow-testing");
  return <ServiceDetail {...service} />;
}

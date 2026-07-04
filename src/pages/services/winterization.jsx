import React from "react";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../data/services";

export default function WinterizationPage() {
  const service = services.find((item) => item.slug === "winterization");
  return <ServiceDetail {...service} />;
}

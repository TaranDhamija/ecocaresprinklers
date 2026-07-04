import React from "react";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../data/services";

export default function LightingPage() {
  const service = services.find((item) => item.slug === "landscape-lighting");
  return <ServiceDetail {...service} />;
}

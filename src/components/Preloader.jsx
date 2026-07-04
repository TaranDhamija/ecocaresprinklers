import React from "react";

const LOGO_SRC = "/assets/logo/eco-cares-logo.png";

export default function Preloader({ visible }) {
  return (
    <div
      className={`preloader ${visible ? "is-visible" : "is-exiting"}`}
      aria-hidden={!visible}
    >
      <div className="preloader__inner">
        <img
          src={LOGO_SRC}
          alt="Eco Care Constructions Inc."
          className="preloader__logo-image"
          draggable="false"
        />
      </div>
    </div>
  );
}

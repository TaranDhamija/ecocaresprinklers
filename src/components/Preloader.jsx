import React, { useState } from "react";

const PRELOADER_VIDEO_SRC =
  "/assets/videos/irrigation.mp4";

export default function Preloader({ visible }) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div
      className={`preloader ${visible ? "is-visible" : "is-exiting"} ${
        videoFailed ? "is-fallback" : ""
      }`}
      aria-hidden={!visible}
    >
      <video
        className="preloader__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setVideoFailed(true)}
      >
        <source src={PRELOADER_VIDEO_SRC} type="video/mp4" />
      </video>
      <div className="preloader__video-tint" />
      <div className="preloader__sun" />
      <div className="preloader__ambient preloader__ambient--left" />
      <div className="preloader__ambient preloader__ambient--right" />

      <div className="preloader__inner">
        <div className="preloader__headline-wrap">
          <div className="preloader__ripple-wrap">
            <span className="preloader__ripple preloader__ripple--one" />
            <span className="preloader__ripple preloader__ripple--two" />
          </div>
          <div className="preloader__copy">
            <p className="preloader__eyebrow">Eco Cares</p>
            <h1 className="preloader__title">Smart Irrigation Solutions</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

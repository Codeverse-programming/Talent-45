/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";

const Preloader = () => {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(
    document.readyState === "complete"
  );
  const [minimumTimePassed, setMinimumTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinimumTimePassed(true);
    }, 1800);

    const handleLoad = () => setPageLoaded(true);

    if (document.readyState !== "complete") {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useEffect(() => {
    if (pageLoaded && minimumTimePassed) {
      setExiting(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [pageLoaded, minimumTimePassed]);

  if (!visible) return null;

  return (
    <div
      className={`preloader-screen ${
        exiting ? "preloader-exit" : ""
      }`}
    >
      <div className="preloader-animation">

        {/* Outer rotating ring */}
        <div className="loader-ring loader-ring-one" />

        {/* Second rotating ring */}
        <div className="loader-ring loader-ring-two" />

        {/* Glowing centre */}
        <div className="logo-glow" />

        {/* Talent45 Logo / Favicon */}
        <img
          src={`${import.meta.env.BASE_URL}favicon.png`}
          alt="Talent45"
          className="preloader-logo"
        />

      </div>
    </div>
  );
};

export default Preloader;

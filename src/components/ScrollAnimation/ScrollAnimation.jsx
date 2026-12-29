
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const ScrollAnimations = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      delay: 0,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  // Refresh animations when navigating between pages
  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return null;
};

export default ScrollAnimations;


import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const useScrollRestoration = (storageKey) => {
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const savedPosition = sessionStorage.getItem(storageKey);

    // Returning to a previous page: restore its saved position
    if (navigationType === "POP" && savedPosition !== null) {
      window.scrollTo({
        top: Number(savedPosition),
        behavior: "auto",
      });
    } else {
      // Opening a new page: start at the top
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }

    const saveScrollPosition = () => {
      sessionStorage.setItem(
        storageKey,
        window.scrollY.toString()
      );
    };

    window.addEventListener("scroll", saveScrollPosition, {
      passive: true,
    });

    return () => {
      saveScrollPosition();

      window.removeEventListener("scroll", saveScrollPosition);
    };
  }, [location.key, navigationType, storageKey]);
};

export default useScrollRestoration;

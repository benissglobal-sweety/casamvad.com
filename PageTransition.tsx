import { useEffect, useState } from "react";
import { useLocation, Outlet } from "react-router-dom";

/**
 * Wrapper that fades pages on route change for smooth transitions.
 * Used as a layout route around all pages.
 */
const PageTransition = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const [displayKey, setDisplayKey] = useState(location.pathname);

  useEffect(() => {
    setDisplayKey(location.pathname);
    if (location.hash) {
      // Defer to allow target section to render
      const id = location.hash.slice(1);
      const tryScroll = (attempts = 0) => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (attempts < 20) {
          setTimeout(() => tryScroll(attempts + 1), 80);
        }
      };
      tryScroll();
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div key={displayKey} className="page-fade-in">
      {children ?? <Outlet />}
    </div>
  );
};

export default PageTransition;

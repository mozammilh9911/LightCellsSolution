
import { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

// Page Imports
import Biotechnology from "./pages/Biotechnology";
import BioAbout from "./pages/BioAbout";
import Products from "./pages/Products";
import InformationTechnology from "./pages/InformationTechnology";
import About from "./pages/About";
import ContactUs from "./pages/Contactus";
import BioLayout from "./pages/BioLayout";
import ApplicationsHome from "./pages/ApplicationsHome";
import AppPage from "./pages/AppPage";
import EquipmentHome from "./pages/EquipmentHome";
import EquipmentPage from "./pages/EquipmentPage";
import GetAQuote from "./pages/GetAQuote";

// ==========================================
// GLOBAL SCROLL RESTORATION
// ==========================================

function ScrollRestoration() {
  const location = useLocation();
  const isRestoring = useRef(false);

  const storageKey =
    `lightcells-scroll-${location.pathname}${location.search}${location.hash}`;

  // Disable browser's automatic scroll restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    const savedPosition = sessionStorage.getItem(storageKey);
    const targetPosition = savedPosition !== null
      ? Number(savedPosition)
      : 0;

    isRestoring.current = true;

    let animationFrame;
    let observer;

    const restoreScroll = () => {
      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );

      const maxScroll = Math.max(
        0,
        documentHeight - window.innerHeight
      );

      // Wait until the page is tall enough to restore the position
      if (targetPosition > maxScroll + 2) {
        return false;
      }

      const previousScrollBehavior =
        document.documentElement.style.scrollBehavior;

      document.documentElement.style.scrollBehavior = "auto";

      window.scrollTo(0, targetPosition);

      document.documentElement.style.scrollBehavior =
        previousScrollBehavior;

      isRestoring.current = false;

      return true;
    };

    const tryRestore = () => {
      if (restoreScroll()) {
        if (observer) observer.disconnect();
        return;
      }

      animationFrame = requestAnimationFrame(tryRestore);
    };

    // Start restoration
    tryRestore();

    // Watch for images, products and dynamic content changing page height
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(() => {
        if (restoreScroll()) {
          observer.disconnect();
        }
      });

      observer.observe(document.documentElement);

      if (document.body) {
        observer.observe(document.body);
      }
    }

    // Try again when the page and its resources finish loading
    window.addEventListener("load", tryRestore);
    window.addEventListener("pageshow", tryRestore);

    // Save current scroll position
    const savePosition = () => {
      if (isRestoring.current) return;

      sessionStorage.setItem(
        storageKey,
        String(window.scrollY)
      );
    };

    window.addEventListener("scroll", savePosition, {
      passive: true,
    });

    window.addEventListener("pagehide", savePosition);

    return () => {
      if (!isRestoring.current) {
        savePosition();
      }

      cancelAnimationFrame(animationFrame);

      if (observer) {
        observer.disconnect();
      }

      window.removeEventListener("load", tryRestore);
      window.removeEventListener("pageshow", tryRestore);
      window.removeEventListener("scroll", savePosition);
      window.removeEventListener("pagehide", savePosition);
    };
  }, [storageKey]);

  return null;
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <>
      <ScrollRestoration />

      <Routes>

        {/* MAIN WEBSITE HOME PAGE */}
        <Route path="/" element={<BioLayout />}>
          <Route index element={<Biotechnology />} />
        </Route>

        {/* BIOTECHNOLOGY ROUTES */}
        <Route path="/biotechnology" element={<BioLayout />}>
          <Route index element={<Biotechnology />} />

          <Route path="about" element={<BioAbout />} />
          <Route path="products" element={<Products />} />
          <Route path="contact" element={<ContactUs />} />

          <Route path="getaquote" element={<GetAQuote />} />

          {/* Applications */}
          <Route path="applications" element={<ApplicationsHome />} />

          <Route
            path="applications/:categorySlug"
            element={<AppPage />}
          />

          <Route
            path="applications/:categorySlug/:subSlug"
            element={<AppPage />}
          />

          <Route
            path=":categorySlug/:subSlug/:itemSlug"
            element={<AppPage />}
          />

          <Route
            path="applications/:categorySlug/:subSlug/:itemSlug"
            element={<AppPage />}
          />

          {/* Laboratory Equipment */}
          <Route path="equipment" element={<EquipmentHome />} />

          <Route
            path="equipment/:equipSlug"
            element={<EquipmentPage />}
          />
        </Route>

        {/* OTHER WEBSITE ROUTES */}
        <Route path="/contact" element={<BioLayout />}>
          <Route index element={<ContactUs />} />
        </Route>

        <Route path="/Information" element={<BioLayout />}>
          <Route index element={<InformationTechnology />} />
        </Route>

        <Route path="/about" element={<BioLayout />}>
          <Route index element={<About />} />
        </Route>

        <Route path="/products" element={<Products />} />

        <Route path="/bio-products" element={<Products />} />

      </Routes>
    </>
  );
}

export default App;

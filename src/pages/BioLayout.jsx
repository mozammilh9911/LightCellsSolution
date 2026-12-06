
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Link,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import "./BioLayout.css";

import MobileBottomNav from "./MobileBottomNav";

import {
  applicationsNavigation,
  equipmentNavigation,
} from "../data/dropdownData";

const applicationsData = applicationsNavigation;
const laboratoryEquipmentData = equipmentNavigation;

/* =========================================
   BUILD SEARCH DATA FROM NAVIGATION TREE
========================================= */

function buildSearchItems(items, type, parentCategory = "") {
  return items.flatMap((item) => {
    const currentCategory = parentCategory
      ? `${parentCategory} / ${item.name}`
      : item.name;

    const currentItem = {
      name: item.name,
      path: item.path,
      type,
      category: parentCategory || type,
    };

    const childItems = item.children?.length
      ? buildSearchItems(item.children, type, currentCategory)
      : [];

    return [currentItem, ...childItems];
  });
}

/* =========================================
   BIOTECHNOLOGY SEARCH COMPONENT
========================================= */

function BiotechnologySearch({ isBiotechnologySection }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [productsData, setProductsData] = useState([]);

  const searchRef = useRef(null);
  const inputRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    fetch(`${import.meta.env.BASE_URL}products.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products.json");
        }

        return response.json();
      })
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          setProductsData(data);
        }
      })
      .catch((error) => {
        console.error(
          "Unable to load products for Biotechnology search:",
          error
        );
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const searchableItems = useMemo(() => {
    const applicationItems = buildSearchItems(
      applicationsNavigation,
      "Application"
    );

    const equipmentItems = buildSearchItems(
      equipmentNavigation,
      "Laboratory Equipment"
    );

    const productItems = productsData.map((product) => ({
      id: product.id,
      name: product.name,
      type: "Product",
      category: product.category || "Laboratory Products",
      tag: product.tag || "",
      description: product.description || "",
      path: `/biotechnology/products?product=${encodeURIComponent(
        product.name
      )}#catalog-search`,
    }));

    return [
      ...applicationItems,
      ...equipmentItems,
      ...productItems,
    ];
  }, [productsData]);

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return searchableItems.filter((item) => {
      const searchableText = [
        item.name,
        item.category,
        item.type,
        item.tag,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchQuery, searchableItems]);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [location.pathname]);

  useEffect(() => {
    if (!isSearchOpen) {
      return;
    }

    const handleOutsideClick = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isSearchOpen]);

  if (!isBiotechnologySection) {
    return null;
  }

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="bio-search" ref={searchRef}>
      <button
        type="button"
        className="bio-search-toggle"
        aria-label="Search Biotechnology"
        aria-expanded={isSearchOpen}
        onClick={() => {
          if (isSearchOpen) {
            closeSearch();
          } else {
            setIsSearchOpen(true);
            setSearchQuery("");
          }
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </button>

      {isSearchOpen && (
        <div className="bio-search-panel">
          <div className="bio-search-input-wrapper">
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search applications, equipment, products..."
              aria-label="Search Biotechnology content"
              autoComplete="off"
            />

            <button
              type="button"
              className="bio-search-close"
              aria-label="Close search"
              onClick={closeSearch}
            >
              ×
            </button>
          </div>

          {searchQuery.trim() !== "" && (
            <div className="bio-search-results">
              {filteredResults.length > 0 ? (
                filteredResults.map((item) => (
                  <Link
                    key={
                      item.type === "Product"
                        ? `product-${item.id}`
                        : `${item.type}-${item.path}`
                    }
                    to={item.path}
                    className="bio-search-result"
                    onClick={closeSearch}
                  >
                    <span className="bio-search-result-name">
                      {item.name}
                    </span>

                    <span className="bio-search-result-category">
                      {item.type} · {item.category}
                      {item.tag ? ` · ${item.tag}` : ""}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="bio-search-empty">
                  <span>No matching results found.</span>

                  <small>
                    Try another application, equipment or product name.
                  </small>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================
   DESKTOP NAVIGATION RENDERER
========================================= */

function NavigationItems({ items, closeMenu }) {
  return (
    <>
      {items.map((item) => {
        const hasChildren = item.children?.length > 0;

        return (
          <li
            key={item.path}
            className={
              hasChildren
                ? "subcat-container has-submenu"
                : "dropdown-sub-item"
            }
          >
            <Link to={item.path} onClick={closeMenu}>
              <span>{item.name}</span>

              {hasChildren && (
                <span className="arrow">▸</span>
              )}
            </Link>

            {hasChildren && (
              <ul className="submenu-level-2">
                <NavigationItems
                  items={item.children}
                  closeMenu={closeMenu}
                />
              </ul>
            )}
          </li>
        );
      })}
    </>
  );
}

/* =========================================
   MOBILE NAVIGATION RENDERER
========================================= */

function MobileNavigationItems({ items, closeMenu }) {
  return (
    <>
      {items.map((item) => {
        const hasChildren = item.children?.length > 0;

        return (
          <div
            key={item.path}
            className="mobile-navigation-item"
          >
            {hasChildren ? (
              <details>
                <summary>{item.name}</summary>

                <div className="drawer-nested">
                  <Link to={item.path} onClick={closeMenu}>
                    View {item.name}
                  </Link>

                  <MobileNavigationItems
                    items={item.children}
                    closeMenu={closeMenu}
                  />
                </div>
              </details>
            ) : (
              <Link to={item.path} onClick={closeMenu}>
                {item.name}
              </Link>
            )}
          </div>
        );
      })}
    </>
  );
}

/* =========================================
   LOGO
========================================= */

function LightCellsLogo({ compact = false }) {
  return (
    <span
      className={`lightcells-brand${
        compact ? " lightcells-brand-compact" : ""
      }`}
    >
      <img
        src="/images/lightcells_logo.svg"
        alt="LightCells Solutions"
        className="lightcells-logo-img"
      />
    </span>
  );
}

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Gaur+City+Center/@28.6055962,77.4272638,18z/data=!3m1!4b1!4m6!3m5!1s0x390cef1341438e9d:0x5f7dd3497a8f0d0a!8m2!3d28.605595!4d77.4279075!16s%2Fg%2F11qgsmqwhc?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D";

/* =========================================
   MAIN BIOTECHNOLOGY LAYOUT
========================================= */

export default function BioLayout() {
  const { pathname, hash } = useLocation();

  const isBiotechnologySection =
    pathname === "/" ||
    pathname.toLowerCase() === "/contact" ||
    pathname.startsWith("/biotechnology");

  const isInformationPage =
    pathname.toLowerCase() === "/information";

  const isCenteredMainNav = [
    "/about",
  ].includes(pathname.toLowerCase());

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* =========================================
     SEO CANONICAL URL
  ========================================= */

  useEffect(() => {
    const normalizedPath =
      pathname.replace(/\/+$/, "") || "/";

    const canonicalPath =
      normalizedPath.toLowerCase() === "/biotechnology"
        ? "/"
        : normalizedPath;

    const canonicalUrl =
      `${window.location.origin}${canonicalPath}`;

    let canonicalLink = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.setAttribute("href", canonicalUrl);
  }, [pathname]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useLayoutEffect(() => {
    if (hash) {
      scrollToSection(hash.slice(1));
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div
      className={`bio-page${
        pathname === "/" ? " home-page-layout" : ""
      }`}
    >
      {/* HEADER */}

      <header
        className={`bio-navbar site-header${
          isBiotechnologySection ? "" : " home-navbar"
        }${isCenteredMainNav ? " centered-main-nav" : ""}`}
      >
        {/* HAMBURGER */}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={
            isMenuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={isMenuOpen}
          aria-controls="main-drawer"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* LOGO */}

        <div className="logo">
          <Link
            to="/"
            aria-label="LightCells Solutions home"
          >
            <LightCellsLogo />
          </Link>
        </div>

        {/* DESKTOP NAVIGATION */}

        <ul className="nav-links desktop-navigation">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>

          {pathname === "/about" ? (
            <>
              <li>
                <NavLink to="/">
                  Life Sciences
                </NavLink>
              </li>

              <li>
                <NavLink to="/Information">
                  Information Technology
                </NavLink>
              </li>

              <li>
                <NavLink to="/about">About</NavLink>
              </li>
            </>
          ) : (
            <>
              {/* BIOTECHNOLOGY NAVIGATION */}

              {isBiotechnologySection && (
                <>
                  {/* APPLICATIONS */}

                  <li className="dropdown-container">
                    <NavLink to="/biotechnology/applications">
                      Applications ▾
                    </NavLink>

                    <ul className="dropdown-menu">
                      <NavigationItems
                        items={applicationsData}
                        closeMenu={closeMenu}
                      />
                    </ul>
                  </li>

                  {/* LABORATORY EQUIPMENT */}

                  <li className="dropdown-container">
                    <NavLink to="/biotechnology/equipment">
                      Laboratory Equipment ▾
                    </NavLink>

                    <ul className="dropdown-menu">
                      <NavigationItems
                        items={laboratoryEquipmentData}
                        closeMenu={closeMenu}
                      />
                    </ul>
                  </li>

                  {/* SERVICES */}

                  <li>
                    <NavLink
                      to="/#advanced-scientific-divisions"
                      onClick={() =>
                        scrollToSection(
                          "advanced-scientific-divisions"
                        )
                      }
                    >
                      Services
                    </NavLink>
                  </li>

                  {/* PRODUCTS */}

                  <li>
                    <NavLink to="/biotechnology/products">
                      Products
                    </NavLink>
                  </li>

                  {/* INFORMATION TECHNOLOGY */}

                  <li>
                    <NavLink to="/Information">
                      Information Technology
                    </NavLink>
                  </li>

                  {/* FORCE THE SECOND ROW TO START HERE */}

                  <li
                    className="nav-row-break"
                    aria-hidden="true"
                  />

                  {/* SECOND ROW */}

                  <li>
                    <NavLink to="/biotechnology/getaquote">
                      Get A Quote
                    </NavLink>
                  </li>
                </>
              )}

              {/* INFORMATION TECHNOLOGY NAVIGATION */}

              {isInformationPage && (
                <>
                  <li>
                    <NavLink
                      to="/Information#web-app-services"
                      onClick={() =>
                        scrollToSection("web-app-services")
                      }
                    >
                      Service
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/Information#it-capabilities"
                      onClick={() =>
                        scrollToSection("it-capabilities")
                      }
                    >
                      Capabilities
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/Information#it-industries"
                      onClick={() =>
                        scrollToSection("it-industries")
                      }
                    >
                      Industries
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/Information#it-resources"
                      onClick={() =>
                        scrollToSection("it-resources")
                      }
                    >
                      Resources
                    </NavLink>
                  </li>
                </>
              )}

              {/* ABOUT NAVIGATION */}

              <li>
                <NavLink
                  to={
                    isInformationPage
                      ? "/Information#it-about-section"
                      : isBiotechnologySection
                        ? "/#about-section"
                        : "/about"
                  }
                  onClick={(event) => {
                    const targetId = isInformationPage
                      ? "it-about-section"
                      : isBiotechnologySection
                        ? "about-section"
                        : null;

                    if (
                      targetId &&
                      document.getElementById(targetId)
                    ) {
                      event.preventDefault();
                      scrollToSection(targetId);
                    }
                  }}
                >
                  About
                </NavLink>
              </li>
              
            </>
          )}
        </ul>

        {/* HEADER ACTIONS */}

        <div className="header-actions">
          <BiotechnologySearch
            isBiotechnologySection={isBiotechnologySection}
          />

          <Link
            to="/contact"
            className="nav-btn header-contact"
          >
            Contact Us
          </Link>
        </div>
      </header>

      {/* DRAWER OVERLAY */}

      {isMenuOpen && (
        <button
          type="button"
          className="drawer-overlay"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      {/* MOBILE DRAWER */}

      <aside
        id="main-drawer"
        className={`navigation-drawer${
          isMenuOpen ? " drawer-open" : ""
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="drawer-header">
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="LightCells Solutions home"
          >
            <LightCellsLogo compact />
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav
          className="drawer-navigation"
          aria-label="Main navigation"
        >
          <Link to="/" onClick={closeMenu}>
            <span className="drawer-icon">⌂</span>
            Home
          </Link>

          {/* LIFE SCIENCES */}

          <details open={isBiotechnologySection}>
            <summary>
              <span className="drawer-icon">🧬</span>
              Life Sciences
            </summary>

            <div className="drawer-submenu">
              <Link to="/" onClick={closeMenu}>
                Overview
              </Link>

              <details>
                <summary>Applications</summary>

                <div className="drawer-nested">
                  <MobileNavigationItems
                    items={applicationsData}
                    closeMenu={closeMenu}
                  />
                </div>
              </details>

              <details>
                <summary>Laboratory Equipment</summary>

                <div className="drawer-nested">
                  <MobileNavigationItems
                    items={laboratoryEquipmentData}
                    closeMenu={closeMenu}
                  />
                </div>
              </details>

              <Link
                to="/biotechnology/products"
                onClick={closeMenu}
              >
                Products
              </Link>

              <Link
                to="/biotechnology/getaquote"
                onClick={closeMenu}
              >
                Get A Quote
              </Link>

              <Link
                to="/#advanced-scientific-divisions"
                onClick={closeMenu}
              >
                Services
              </Link>
            </div>
          </details>

          {/* INFORMATION TECHNOLOGY */}

          <details open={isInformationPage}>
            <summary>
              <span className="drawer-icon">💻</span>
              Information Technology
            </summary>

            <div className="drawer-submenu">
              <Link
                to="/Information"
                onClick={closeMenu}
              >
                Overview
              </Link>

              <Link
                to="/Information#web-app-services"
                onClick={closeMenu}
              >
                Services
              </Link>

              <Link
                to="/Information#it-capabilities"
                onClick={closeMenu}
              >
                Capabilities
              </Link>

              <Link
                to="/Information#it-industries"
                onClick={closeMenu}
              >
                Industries
              </Link>

              <Link
                to="/Information#it-resources"
                onClick={closeMenu}
              >
                Resources
              </Link>

              <Link
                to="/Information#it-about-section"
                onClick={closeMenu}
              >
                About
              </Link>
            </div>
          </details>

          <Link to="/about" onClick={closeMenu}>
            <span className="drawer-icon">ⓘ</span>
            About Us
          </Link>

          <Link
            to="/contact"
            className="drawer-contact-link"
            onClick={closeMenu}
          >
            <span className="drawer-icon">✉</span>
            Contact Us
          </Link>
        </nav>

        <div className="drawer-footer">
          <p>LightCells Solutions</p>
          <small>
            Life Sciences • Information Technology
          </small>
        </div>
      </aside>

      {/* DYNAMIC PAGE CONTENT */}

      <main>
        <Outlet />
      </main>

<footer className="footer">
  <div className="footer-main">
    <div className="footer-container">

      {/* Company information */}
      <div className="footer-office">
        <Link
          to="/"
          className="footer-logo-link"
          aria-label="LightCells Solutions home"
        >
          <img
            src="/images/lightcells_logo.svg"
            alt="LightCells Solutions"
            className="footer-logo"
          />
        </Link>

        <h4>LightCells Solutions</h4>

        <p className="footer-address">
          Flat No. 838, Plot No. GH-01,
          <br />
          8th Floor Gaur City Center,
          <br />
          Greater Noida West,
          <br />
          Uttar Pradesh – 201308, India
        </p>

        <a
          className="footer-map-link"
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Google Maps <span>↗</span>
        </a>
      </div>

      {/* Solutions */}
      <div className="footer-column">
        <h4>Our Solutions</h4>

        <ul>
          
          <li>
            <Link to="/biotechnology/applications">Applications</Link>
          </li>
          <li>
            <Link to="/biotechnology/equipment">Laboratory Equipment</Link>
          </li>
          <li>
            <Link to="/biotechnology/products">Products</Link>
          </li>
          <li>
            <Link to="/biotechnology/getaquote">Get A Quote</Link>
          </li>
        </ul>
      </div>

      {/* Company */}
      <div className="footer-column">
        <h4>Company</h4>

        <ul>
          <li>
            <Link to="/">LightCells Solutions</Link>
          </li>
          <li>
            <Link to="/Information">Information Technology</Link>
          </li>

          <li>
            <Link to="/contact">Contact Us</Link>
          </li>

          <li>
            <NavLink
              to="/#advanced-scientific-divisions"
              onClick={() =>
                scrollToSection("advanced-scientific-divisions")
              }
            >
              Services
            </NavLink>
          </li>

          <li>
            <NavLink
              to={
                isInformationPage
                  ? "/Information#it-about-section"
                  : isBiotechnologySection
                    ? "/#about-section"
                    : "/about"
              }
              onClick={(event) => {
                const targetId = isInformationPage
                  ? "it-about-section"
                  : isBiotechnologySection
                    ? "about-section"
                    : null;

                if (
                  targetId &&
                  document.getElementById(targetId)
                ) {
                  event.preventDefault();
                  scrollToSection(targetId);
                }
              }}
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div className="footer-column footer-connect">
        <h4>Connect With Us</h4>

        <p className="footer-connect-text">
          Have a question or looking for the right solution?
          Our team is here to help.
        </p>

        <a href="mailto:lightcellssolutions@gmail.com">
          lightcellssolutions@gmail.com
        </a>

        <a href="mailto:support@lightcellssolutions.com">
          support@lightcellssolutions.com
        </a>

        <a href="tel:+919711666358">
          +91 97116 66358
        </a>

        <a href="tel:+919999966358">
          +91 99999 66358
        </a>

        <Link to="/contact" className="footer-contact-button">
          Get in Touch <span>↗</span>
        </Link>
      </div>

    </div>
  </div>

  {/* Copyright */}
  <div className="copyright">
    <div className="copyright-inner">
      <span>
        © {new Date().getFullYear()} LightCells Solutions. All Rights Reserved.
      </span>

      <span className="copyright-tagline">
        Science. Innovation. A Better Tomorrow.
      </span>
    </div>
  </div>
</footer>

      {/* MOBILE BOTTOM NAVIGATION */}
      <MobileBottomNav
        onMenuClick={() => setIsMenuOpen(true)}
      />
    </div>
  );
}

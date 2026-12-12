import { useState, useEffect } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const navigation = [
  { name: "Home", id: "home", number: "01" },
  { name: "About", id: "about", number: "02" },
  { name: "Skills", id: "skills", number: "03" },
  { name: "MERA", id: "projects", number: "04" },
  { name: "Nexus", id: "nexus", number: "05" },
  { name: "Contact", id: "contact", number: "06" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const reducedMotion = useReducedMotion();

  // ACTIVE SECTION DETECTION

  useEffect(() => {
    let frame = 0;

    function updateNavigation() {
      setScrolled(window.scrollY > 50);

      const marker = window.innerHeight * 0.35;

      let current = "home";

      navigation.forEach((item) => {
        const section = document.getElementById(item.id);

        if (
          section &&
          section.getBoundingClientRect().top <= marker
        ) {
          current = item.id;
        }
      });

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
      ) {
        current = "contact";
      }

      setActive(current);
    }

    function handleScroll() {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(
        updateNavigation
      );
    }

    updateNavigation();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);

  // CLOSE MENU WITH ESCAPE

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <>
      {/* FLOATING NAVIGATION */}

      <motion.header
        className={`premium-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}

        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: -30 }
        }

        animate={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: reducedMotion ? 0 : 0.8,
        }}
      >

        {/* LOGO */}

        <a
          href="#home"
          className="premium-logo"
          onClick={() => setMenuOpen(false)}
          aria-label="Portfolio home"
        >
          <span className="premium-logo-icon">
            &lt;/&gt;
          </span>

          <span>
            BEYOND<span className="logo-accent">.</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav
          className="premium-nav-links"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}

              className={`premium-nav-link ${
                active === item.id ? "active" : ""
              }`}

              aria-current={
                active === item.id
                  ? "location"
                  : undefined
              }
            >
              {item.name}

              {active === item.id && (
                <motion.span
                  className="premium-nav-indicator"
                  layoutId="active-navigation"

                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }
                  }
                />
              )}
            </a>
          ))}
        </nav>

        {/* DESKTOP CONTACT BUTTON */}

        <a
          href="#contact"
          className="premium-nav-cta"
        >
          LET'S TALK
          <ArrowUpRight size={16} />
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="premium-menu-toggle"

          onClick={() =>
            setMenuOpen((previous) => !previous)
          }

          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }

          aria-expanded={menuOpen}
          aria-controls="premium-mobile-menu"
        >
          {menuOpen
            ? <X size={26} />
            : <Menu size={26} />}
        </button>

      </motion.header>

      {/* FULLSCREEN MOBILE MENU */}

      <AnimatePresence>

        {menuOpen && (

          <motion.nav
            id="premium-mobile-menu"
            className="premium-mobile-menu"
            aria-label="Mobile navigation"

            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : -30,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: reducedMotion ? 0 : -30,
            }}

            transition={{
              duration: reducedMotion ? 0 : 0.4,
            }}
          >

            <div className="mobile-menu-label">
              NAVIGATION / EXPLORE
            </div>

            {navigation.map((item, index) => (

              <motion.a
                key={item.id}
                href={`#${item.id}`}

                className={`mobile-nav-link ${
                  active === item.id ? "active" : ""
                }`}

                aria-current={
                  active === item.id
                    ? "location"
                    : undefined
                }

                onClick={() => setMenuOpen(false)}

                initial={{
                  opacity: 0,
                  x: reducedMotion ? 0 : -30,
                }}

                animate={{
                  opacity: 1,
                  x: 0,
                }}

                transition={{
                  delay: reducedMotion
                    ? 0
                    : index * 0.07,
                }}
              >

                <span className="mobile-nav-number">
                  {item.number}
                </span>

                <span>{item.name}</span>

                <ArrowUpRight size={25} />

              </motion.a>

            ))}

            <div className="mobile-menu-footer">
              DESIGN × TECHNOLOGY × INNOVATION
            </div>

          </motion.nav>

        )}

      </AnimatePresence>
    </>
  );
}
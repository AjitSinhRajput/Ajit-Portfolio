import { assetPath } from "../utils/assets";
import { useEffect, useState } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "portfolio", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const Header = ({ detail }: { detail: boolean }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    if (document.documentElement.classList.contains("light-theme")) {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    let ticking = false;
    let compact = false;

    const updateHeaderState = () => {
      // A small reversal near the threshold should not restart the logo.
      const nextSticky = window.scrollY > (compact ? 36 : 80);
      if (compact !== nextSticky) {
        compact = nextSticky;
        setIsSticky(compact);
      }

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter((section): section is HTMLElement => Boolean(section));
      const activationLine = window.innerHeight * 0.38;

      const active =
        sections.find((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= activationLine && rect.bottom > activationLine;
        }) ||
        sections.reduce<HTMLElement | null>((closest, section) => {
          const rect = section.getBoundingClientRect();
          if (!closest) return section;

          const closestDistance = Math.abs(
            closest.getBoundingClientRect().top - activationLine,
          );
          const sectionDistance = Math.abs(rect.top - activationLine);

          return sectionDistance < closestDistance ? section : closest;
        }, null);

      const sectionId =
        detail &&
        document.getElementById("contact")!.getBoundingClientRect().top >
          activationLine
          ? "portfolio"
          : active?.id;
      if (sectionId) {
        setActiveSection((current) =>
          current === sectionId ? current : sectionId,
        );
      }

      ticking = false;
    };

    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeaderState);
    };

    updateHeaderState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [detail]);

  function chooseTheme(mode: string) {
    document.documentElement.classList.toggle("light-theme", mode === "light");
    setTheme(mode);
    try {
      localStorage.setItem("theme", mode);
    } catch {
      /* The selected theme still works without storage. */
    }
  }

  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    const resetMenu = () => setMenuOpen(false);
    desktop.addEventListener("change", resetMenu);
    return () => desktop.removeEventListener("change", resetMenu);
  }, []);

  const toggleTheme = () => chooseTheme(theme === "dark" ? "light" : "dark");

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          document.getElementById("menu-icon")?.focus();
        }
      }}
      className={`header ${isSticky ? "sticky" : ""}`}
    >
      <a
        href={detail ? assetPath("#home") : "#home"}
        className="logo"
        aria-label="Ajitsinh Rajput home"
        onClick={closeMenu}
      >
        <span className="wordmark" aria-hidden="true">
          <span className="given">
            A<span className="ending">jitsinh</span>
            <svg viewBox="0 0 56 36" fill="currentColor">
              <path d="M1 34 19 2h7L9 34zm14 0 14-25 5 9-9 16zm16 0 5-9 6 9z" />
            </svg>
          </span>{" "}
          <span className="family">
            R<span className="ending">ajput</span>
            <svg viewBox="30 0 56 36" fill="currentColor">
              <path d="M30 2h12c16 0 17 18 7 23l6 9h-9l-9-15h5c7 0 7-10 0-10h-8z" />
            </svg>
          </span>
        </span>
      </a>
      <div className="header-right">
        <button
          type="button"
          className="menu-toggle"
          id="menu-icon"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className="menu-label" aria-hidden="true">
            <span>Menu</span>
            <span>Close</span>
          </span>
          <span className="menu-bars" aria-hidden="true" />
        </button>
      </div>
      <div className="menu-shade" aria-hidden="true" onClick={closeMenu} />
      <nav
        className={`navbar ${menuOpen ? "active" : ""}`}
        aria-label="Primary"
        id="primary-navigation"
      >
        {navItems.map((item) => (
          <a
            aria-current={activeSection === item.id ? "location" : undefined}
            href={
              detail && item.id !== "contact"
                ? assetPath("#" + item.id)
                : "#" + item.id
            }
            className={activeSection === item.id ? "active" : ""}
            onClick={closeMenu}
            key={item.id}
          >
            {item.label}
          </a>
        ))}
        <div className="appearance">
          <span>Appearance</span>
          <div className="mode-picker" role="group" aria-label="Appearance">
            {["light", "dark"].map((mode) => (
              <button
                type="button"
                key={mode}
                aria-pressed={theme === mode}
                onClick={() => chooseTheme(mode)}
              >
                <svg
                  aria-hidden="true"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                >
                  {mode === "light" ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                    </>
                  ) : (
                    <path d="M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z" />
                  )}
                </svg>
                {mode === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>
        <div className="theme-switch-container">
          <button
            type="button"
            className="theme-control"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Dark mode" : "Light mode"}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

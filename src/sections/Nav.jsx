import React, { useEffect, useLayoutEffect, useState } from "react";
import { greetings } from "../portfolio";
import { useLanguage, LANGUAGES } from "../i18n/LanguageContext";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  const links = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.education, href: "#education" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.offer, href: "#offer" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useLayoutEffect(() => {
    const banner = document.querySelector(".audit-top-banner");
    const sync = () => {
      const height = banner?.offsetHeight ?? 0;
      const offset = Math.max(0, height - window.scrollY);
      document.documentElement.style.setProperty("--audit-banner-offset", `${offset}px`);
      setScrolled(window.scrollY > 12);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  // Close mobile menu on resize to desktop to avoid stuck overlay
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav className={`cine-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="cine-nav-inner">
        <a href="#top" className="cine-nav-logo" aria-label="Back to top">
          MEHDI<span>.</span>
        </a>

        <ul className={`cine-nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="cine-nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            {LANGUAGES.map((code) => (
              <button
                key={code}
                className={`lang-btn ${lang === code ? "is-active" : ""}`}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <a className="cine-btn-light" href={greetings.resumeLink} target="_blank" rel="noreferrer">
            {t.nav.resume}
          </a>

          <button
            className="cine-nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;

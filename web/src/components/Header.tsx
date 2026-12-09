import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { COLLEGE, NURSERY_PRIMARY } from "../data/content";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/nursery-primary", label: "Nursery & Primary", end: false },
  { to: "/college", label: "College", end: false },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="logo-pair" aria-label="Perfect Angels Schools home">
          <img src={NURSERY_PRIMARY.logo} alt={`${NURSERY_PRIMARY.name} logo`} />
          <span className="logo-divider" aria-hidden="true" />
          <img className="logo-college" src={COLLEGE.logo} alt={`${COLLEGE.name} logo`} />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>

        <nav id="main-nav" className={`nav ${open ? "nav-open" : ""}`} aria-label="Main">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="nav-cta">
            Contact us
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

import { NavLink } from "react-router-dom";
import { SUBNAV } from "../data/content";

export default function SubNav() {
  return (
    <nav className="subnav" aria-label="Site sections">
      <div className="wrap subnav-inner">
        {SUBNAV.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

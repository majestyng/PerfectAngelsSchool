import { Link } from "react-router-dom";
import { COLLEGE, NURSERY_PRIMARY } from "../data/content";

const DESTINATIONS = [
  {
    to: "/nursery-primary",
    logo: NURSERY_PRIMARY.logo,
    name: "Nursery & Primary School",
    sub: "British and Nigerian curricula",
  },
  {
    to: "/college",
    logo: COLLEGE.logo,
    name: "Perfect Angels College",
    sub: "Committed to Excellence",
  },
];

export default function Home() {
  return (
    <section className="welcome">
      <div className="wrap welcome-inner">
        <h1>
          Welcome to Perfect Angels Schools, <em>where every child learns to believe, achieve and succeed.</em>
        </h1>

        <h2 className="destination-title">Select your destination</h2>
        <div className="destinations">
          {DESTINATIONS.map(({ to, logo, name, sub }) => (
            <Link key={to} to={to} className="bubble">
              <img src={logo} alt="" aria-hidden="true" />
              <span className="bubble-name">{name}</span>
              <span className="bubble-sub">{sub}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

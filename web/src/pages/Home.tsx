import { Link } from "react-router-dom";
import SchoolContact from "../components/SchoolContact";
import Testimonials from "../components/Testimonials";
import { ANNOUNCEMENTS, COLLEGE, NURSERY_PRIMARY } from "../data/content";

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

const QUICK_LINKS = [
  { to: "/admissions", title: "Admissions", text: "Requirements, forms and how to apply." },
  { to: "/portal", title: "Student portal", text: "Results, assignments and timetables." },
  { to: "/academics#calendar", title: "Calendar", text: "Key dates for the academic year." },
  { to: "/contact", title: "Contact", text: "Addresses, phone numbers and WhatsApp." },
];

export default function Home() {
  return (
    <>
      {ANNOUNCEMENTS.length > 0 && (
        <div className="announcement-banner" role="region" aria-label="Announcements">
          <div className="wrap">
            <strong>News:</strong>{" "}
            {ANNOUNCEMENTS.map((a) => (
              <span key={a.text}>
                {a.text} <small>{a.date}</small>{" "}
              </span>
            ))}
          </div>
        </div>
      )}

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

      <section>
        <div className="wrap about-intro">
          <span className="eyebrow">About us</span>
          <h2>Two campuses in Lagos, one standard of care</h2>
          <p className="lead">
            Perfect Angels Nursery &amp; Primary School has been educating children since 2014, and
            Perfect Angels College has been part of the family since 2022. From the first day in
            nursery to the final year of college, we build confidence, character and the readiness
            to lead.
          </p>
          <Link className="btn" to="/about">
            Read more about us
          </Link>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <span className="eyebrow">Find us</span>
          <h2>Our addresses and contacts</h2>
          <div className="contact-grid">
            <SchoolContact campus={NURSERY_PRIMARY} label="Primary school" />
            <SchoolContact campus={COLLEGE} label="Secondary school" />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Quick links</span>
          <h2>Get started</h2>
          <div className="quick-links">
            {QUICK_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="quick-link">
                <h3>{link.title}</h3>
                <p>{link.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}

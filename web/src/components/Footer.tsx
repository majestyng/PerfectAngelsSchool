import { useLocation } from "react-router-dom";
import {
  COLLEGE,
  EMAIL,
  NURSERY_PRIMARY,
  OFFICE_HOURS,
  copyrightFor,
  mapsSearchUrl,
  schoolFor,
  type Campus,
} from "../data/content";

function CampusColumn({ title, campus }: { title: string; campus: Campus }) {
  return (
    <div>
      <h4>{title}</h4>
      <p>
        <a href={mapsSearchUrl(campus.address)} target="_blank" rel="noopener noreferrer" className="address-link">
          {campus.address}
        </a>
      </p>
      <p>
        {campus.phones.map((phone, i) => (
          <span key={phone}>
            {i > 0 && <br />}
            <a href={`tel:${phone}`}>{phone}</a>
          </span>
        ))}
      </p>
    </div>
  );
}

function ContactColumn() {
  return (
    <div>
      <h4>Contact</h4>
      <p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>Office hours: {OFFICE_HOURS}, both campuses.</p>
    </div>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const school = schoolFor(pathname);

  if (school) {
    return (
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-logos">
            <img className="footer-single-logo" src={school.campus.logo} alt={`${school.campus.name} logo`} />
          </div>

          <div className="footer-grid footer-grid-two">
            <CampusColumn title={school.campus.name} campus={school.campus} />
            <ContactColumn />
          </div>

          <div className="footer-bottom">
            <p className="copyright">{copyrightFor(pathname)}</p>
            <p>
              Developed by{" "}
              <a href="https://majolat2000.vercel.app/" target="_blank" rel="noopener noreferrer">
                Majesty &#8599;
              </a>
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-logos">
          <img src={NURSERY_PRIMARY.logo} alt={`${NURSERY_PRIMARY.name} logo`} />
          <img className="college-logo" src={COLLEGE.logo} alt={`${COLLEGE.name} logo`} />
        </div>

        <div className="footer-grid">
          <CampusColumn title="Nursery & Primary" campus={NURSERY_PRIMARY} />
          <CampusColumn title={COLLEGE.name} campus={COLLEGE} />
          <ContactColumn />
        </div>

        <div className="footer-bottom">
          <p className="copyright">{copyrightFor(pathname)}</p>
          <p>
            Developed by{" "}
            <a href="https://majolat2000.vercel.app/" target="_blank" rel="noopener noreferrer">
              Majesty &#8599;
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

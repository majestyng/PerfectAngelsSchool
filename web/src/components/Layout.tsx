import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import SubNav from "./SubNav";
import { EMAIL, OFFICE_HOURS } from "../data/content";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <div className="hours-strip">
        <div className="wrap hours-strip-inner">
          <span>
            Office hours at both campuses: <strong>{OFFICE_HOURS}</strong>
          </span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <SubNav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

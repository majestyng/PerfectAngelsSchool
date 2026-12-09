import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";
import SchoolContact from "../components/SchoolContact";
import { COLLEGE, EMAIL, NURSERY_PRIMARY, OFFICE_HOURS, whatsappUrl } from "../data/content";

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact us"
        lead={`Visit, call or write to either campus. We are open from ${OFFICE_HOURS}.`}
      />

      <section>
        <div className="wrap contact-grid">
          <SchoolContact campus={NURSERY_PRIMARY} label="Primary school" />
          <SchoolContact campus={COLLEGE} label="Secondary school" />
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap hours-block">
          <div>
            <span className="eyebrow">Chat with us</span>
            <h2>WhatsApp &amp; office hours</h2>
            <p className="lead">
              Message either campus on WhatsApp for a quick reply, or write to{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
            <div className="actions">
              <a
                className="btn btn-solid"
                href={whatsappUrl(NURSERY_PRIMARY.phones[0])}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Primary school
              </a>
              <a
                className="btn"
                href={whatsappUrl(COLLEGE.phones[0])}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp College
              </a>
            </div>
          </div>
          <div className="hours-badge">
            <div className="time">
              7:00am <span>&ndash;</span> 6:00pm
            </div>
            <p>Both campuses</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap feature-grid">
          <ComingSoon title="Feedback form" />
          <ComingSoon title="Live chat support" />
          <ComingSoon
            title="Social media"
            note="Facebook and TikTok links for each campus will appear here."
          />
          <ComingSoon title="Emergency notice board" />
        </div>
      </section>
    </>
  );
}

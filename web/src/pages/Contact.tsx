import PageHeader from "../components/PageHeader";
import { COLLEGE, EMAIL, NURSERY_PRIMARY, OFFICE_HOURS } from "../data/content";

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
          {[
            { title: "Nursery & Primary School", campus: NURSERY_PRIMARY },
            { title: "Perfect Angels College", campus: COLLEGE },
          ].map(({ title, campus }) => (
            <article className="contact-card" key={campus.name}>
              <h3>{title}</h3>
              <address>{campus.address}</address>
              <ul>
                {campus.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone}`}>{phone}</a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap hours-block">
          <div>
            <span className="eyebrow">Visit us</span>
            <h2>Office hours</h2>
            <p className="lead">Our office is open at both campus locations.</p>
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
        <div className="wrap email-block">
          <span className="eyebrow">Write to us</span>
          <h2>Email</h2>
          <p className="lead">
            For enquiries, admission questions or general information, write to us at{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

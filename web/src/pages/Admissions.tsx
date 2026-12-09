import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";
import { COLLEGE, NURSERY_PRIMARY } from "../data/content";

const STEPS = [
  { title: "Collect & submit forms", text: "Pick up or download the application form and return it to the school." },
  { title: "Entrance exam", text: "Applicants sit a short entrance assessment appropriate to their level." },
  { title: "Interview", text: "Parents and applicants meet the school before a final decision." },
];

const CREDENTIALS = [
  "Applicant's full name and date of birth",
  "Parent or guardian's name, phone number and email",
  "Previous school report (if applicable)",
];

export default function Admissions() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions"
        title="Join Perfect Angels"
        lead="Apply online to either campus. Here is what you need and how the process works."
      />

      <section>
        <div className="wrap">
          <span className="eyebrow">Apply online</span>
          <h2>Admission portal</h2>
          <div className="apply-grid">
            <article className="feature-card">
              <h3>{NURSERY_PRIMARY.shortName} admission portal</h3>
              <p className="feature-note">Applications for the Nursery &amp; Primary School.</p>
              <span className="btn btn-disabled" aria-disabled="true">Portal opening soon</span>
            </article>
            <article className="feature-card">
              <h3>{COLLEGE.shortName} admission portal</h3>
              <p className="feature-note">Applications for Perfect Angels College.</p>
              <span className="btn btn-disabled" aria-disabled="true">Portal opening soon</span>
            </article>
          </div>

          <div className="credentials">
            <h3>Credentials needed by new students</h3>
            <ul className="chips">
              {CREDENTIALS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <span className="eyebrow">Step by step</span>
          <h2>How to apply</h2>
          <ol className="steps">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="step-number">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap feature-grid">
          <ComingSoon title="Admission requirements" />
          <ComingSoon title="Downloadable forms" />
          <ComingSoon title="Fee structure" />
          <ComingSoon title="Scholarships & discounts" />
        </div>
      </section>
    </>
  );
}

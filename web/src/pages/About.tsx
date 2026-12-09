import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";
import { COLLEGE, NURSERY_PRIMARY, PILLARS } from "../data/content";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="About Perfect Angels Schools"
        lead="Two campuses in Lagos, one family of excellence, bound by the same belief in every learner."
      />

      <section>
        <div className="wrap">
          <span className="eyebrow">Our history</span>
          <h2>Where we began</h2>
          <div className="history-grid">
            <article className="feature-card">
              <h3>{NURSERY_PRIMARY.name}</h3>
              <p className="history-year">Founded {NURSERY_PRIMARY.founded}</p>
              <p>
                An international school offering the British and Nigerian curricula in a joyful,
                healthy and peaceful environment.
              </p>
            </article>
            <article className="feature-card">
              <h3>{COLLEGE.name}</h3>
              <p className="history-year">Founded {COLLEGE.founded}</p>
              <p>Committed to excellence, character formation and leadership preparation.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <span className="eyebrow">What we believe</span>
          <h2>Core values</h2>
          <div className="pillars">
            {PILLARS.map((pillar, i) => (
              <article className="pillar" key={pillar.title}>
                <span className="pillar-number">0{i + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap feature-grid">
          <ComingSoon title="Message from the Proprietress" />
          <ComingSoon
            title="Accreditation & affiliations"
            note="Accreditation and affiliation details will be listed here."
          />
        </div>
      </section>
    </>
  );
}

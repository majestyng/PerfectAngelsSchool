import { Link } from "react-router-dom";
import Motto from "../components/Motto";
import { COLLEGE, NURSERY_PRIMARY, PILLARS } from "../data/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Two campuses · Lagos</span>
            <h1>
              Where every child learns to <em>believe</em>, achieve and succeed.
            </h1>
            <p className="lead">
              Two campuses in Lagos, one standard of care. From the first day in nursery to the
              final year of college, we build confidence, character and the readiness to lead.
            </p>
            <div className="actions">
              <Link className="btn btn-solid" to="/nursery-primary">
                Explore Nursery &amp; Primary
              </Link>
              <Link className="btn" to="/college">
                Explore the College
              </Link>
            </div>
          </div>
          <div className="hero-crest">
            <img src={NURSERY_PRIMARY.logo} alt={`${NURSERY_PRIMARY.name} crest`} />
            <p className="crest-caption">Believe · Achieve · Succeed</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Our campuses</span>
          <h2>Two schools, one family of excellence</h2>
          <p className="lead">
            Each campus has its own leadership and community, bound by the same belief in every
            learner.
          </p>
          <div className="campus-grid">
            <article className="campus-card">
              <img src={NURSERY_PRIMARY.logo} alt={`${NURSERY_PRIMARY.shortName} logo`} />
              <h3>Nursery &amp; Primary School</h3>
              <p className="tag">British and Nigerian curricula</p>
              <p>Joyful, calm classrooms where young learners build confidence and curiosity.</p>
              <Link className="btn" to="/nursery-primary">
                Visit the school
              </Link>
            </article>
            <article className="campus-card">
              <img src={COLLEGE.logo} alt={`${COLLEGE.name} logo`} />
              <h3>Perfect Angels College</h3>
              <p className="tag">Committed to Excellence</p>
              <p>Academic rigour, character formation and leadership preparation for the years ahead.</p>
              <Link className="btn" to="/college">
                Visit the college
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <span className="eyebrow">What we stand for</span>
          <h2>Our promise</h2>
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

      <Motto />
    </>
  );
}

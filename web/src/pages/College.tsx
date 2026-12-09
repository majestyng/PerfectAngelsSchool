import Anthem from "../components/Anthem";
import Motto from "../components/Motto";
import PageHeader from "../components/PageHeader";
import Statement from "../components/Statement";
import { PILLARS } from "../data/content";

export default function College() {
  return (
    <>
      <PageHeader
        eyebrow="College"
        title="Perfect Angels College"
        lead="Committed to Excellence."
      />

      <section>
        <div className="wrap statement-stack">
          <Statement
            title="Our vision"
            quote="To be a leading school that inspires excellence, builds character, and prepares students to thrive and lead in a changing world."
          />
          <Statement
            title="Our mission"
            quote="To provide quality, holistic and innovative education that develops knowledgeable, confident and responsible students equipped for leadership and lifelong success."
          />
          <Statement
            title="Our promise"
            quote="Excellence in learning. Character for life. Leadership for the future."
          />
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <span className="eyebrow">What we stand for</span>
          <h2>Our theme</h2>
          <div className="pillars">
            {PILLARS.map((pillar, i) => (
              <article className="pillar" key={pillar.title}>
                <span className="pillar-number">0{i + 1}</span>
                <h3>{pillar.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Anthem />

      <Motto>EXCELLENCE IN LEARNING • CHARACTER FOR LIFE • LEADERSHIP FOR THE FUTURE</Motto>
    </>
  );
}

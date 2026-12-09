import { TESTIMONIALS } from "../data/content";

export default function Testimonials() {
  return (
    <section className="section-alt">
      <div className="wrap">
        <span className="eyebrow">In their words</span>
        <h2>Parents &amp; student testimonies</h2>
        {TESTIMONIALS.length > 0 ? (
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t) => (
              <figure className="testimonial" key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="lead">Testimonies from our parents and students will appear here.</p>
        )}
      </div>
    </section>
  );
}

import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function Parents() {
  return (
    <>
      <PageHeader
        eyebrow="Parents"
        title="Parents' section"
        lead="Stay connected with your child's progress, school news and payments."
      />

      <section>
        <div className="wrap">
          <div className="portal-banner">
            <div>
              <h2>Parent portal</h2>
              <p>View your child's results, fees and attendance in one place.</p>
            </div>
            <span className="btn btn-disabled" aria-disabled="true">Login opening soon</span>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap feature-grid">
          <ComingSoon title="Newsletters" />
          <ComingSoon title="Parent-Teacher Association (PTA)" />
          <ComingSoon title="School policies & rules" />
          <ComingSoon title="Fee payment options" />
        </div>
      </section>
    </>
  );
}

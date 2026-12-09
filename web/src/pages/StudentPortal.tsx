import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function StudentPortal() {
  return (
    <>
      <PageHeader
        eyebrow="Student portal"
        title="Student portal"
        lead="Results, assignments, timetables, attendance and learning resources in one place."
      />

      <section>
        <div className="wrap">
          <div className="portal-banner">
            <div>
              <h2>Student login</h2>
              <p>Sign in to see your results, assignments, timetable and attendance.</p>
            </div>
            <span className="btn btn-disabled" aria-disabled="true">Login opening soon</span>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap feature-grid">
          <ComingSoon title="Online class & assignment upload" />
          <ComingSoon title="Online result checker" />
          <ComingSoon title="Discussion forums" note="Forums are monitored by staff." />
          <ComingSoon title="E-library access" />
          <ComingSoon title="Quiz & practice tests" />
          <ComingSoon title="Suggestion box" note="Share your ideas with the school anonymously." />
        </div>
      </section>
    </>
  );
}

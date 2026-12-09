import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function Academics() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Academic information"
        lead="Subjects, curriculum, timetables, calendar and how we grade our learners."
      />

      <section>
        <div className="wrap feature-grid">
          <ComingSoon
            title="Departments & subjects offered"
            items={["Nursery", "Primary", "Junior secondary", "Senior secondary"]}
          />
          <ComingSoon
            title="Curriculum details"
            items={["British curriculum", "Nigerian curriculum", "BECE", "JSS", "SSS", "WAEC", "NECO"]}
          />
          <ComingSoon title="School timetable & bell schedule" />
          <ComingSoon id="calendar" title="Academic calendar & events" />
          <ComingSoon title="Grading system" />
          <ComingSoon title="Extra classes & coaching" />
        </div>
      </section>
    </>
  );
}

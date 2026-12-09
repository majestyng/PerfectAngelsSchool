import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function StudentLife() {
  return (
    <>
      <PageHeader
        eyebrow="Student life"
        title="Beyond the classroom"
        lead="Clubs, sports, trips, achievements and everything that makes school memorable."
      />

      <section>
        <div className="wrap feature-grid">
          <ComingSoon
            title="Clubs & societies"
            items={["Press Club", "Debate", "STEM", "Drama", "Red Cross"]}
          />
          <ComingSoon
            title="Sports & games"
            items={["Football", "Basketball", "Athletics", "Table tennis"]}
          />
          <ComingSoon title="Excursions & competitions" />
          <ComingSoon title="Student achievements" />
          <ComingSoon title="Boarding life" note="Hostel rules and facilities will be listed here." />
          <ComingSoon title="Photo & video gallery" />
        </div>
      </section>
    </>
  );
}

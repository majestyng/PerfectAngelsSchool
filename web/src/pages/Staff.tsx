import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function Staff() {
  return (
    <>
      <PageHeader
        eyebrow="Staff"
        title="Our staff"
        lead="Meet the people who care for, teach and support every child."
      />

      <section>
        <div className="wrap feature-grid">
          <ComingSoon title="Staff directory & profiles" />
          <ComingSoon
            title="Staff portal"
            items={["Upload results", "Take attendance", "Manage assignments"]}
            note="Staff login will open here."
          />
          <ComingSoon title="Training & workshop schedules" />
          <ComingSoon title="School job vacancies" />
        </div>
      </section>
    </>
  );
}

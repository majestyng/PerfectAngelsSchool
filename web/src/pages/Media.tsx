import ComingSoon from "../components/ComingSoon";
import PageHeader from "../components/PageHeader";

export default function Media() {
  return (
    <>
      <PageHeader
        eyebrow="Media & resources"
        title="Media & resources"
        lead="Photos, videos, publications and downloads for students, parents and staff."
      />

      <section>
        <div className="wrap feature-grid">
          <ComingSoon title="Photo & video gallery" />
          <ComingSoon title="Virtual tour of the school" />
          <ComingSoon
            title="School publications"
            items={["Magazines", "Yearbooks", "Newsletters"]}
          />
          <ComingSoon
            title="Downloadable resources"
            items={["Exam timetables", "Study guides", "Permission forms"]}
          />
          <ComingSoon title="Blog & news" />
        </div>
      </section>
    </>
  );
}

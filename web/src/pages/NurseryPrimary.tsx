import Anthem from "../components/Anthem";
import Motto from "../components/Motto";
import PageHeader from "../components/PageHeader";
import Statement, { Meaning } from "../components/Statement";

export default function NurseryPrimary() {
  return (
    <>
      <PageHeader
        eyebrow="Nursery & Primary"
        title="Perfect Angels Nursery & Primary School"
        lead="An international school where every child is empowered to believe in their abilities, achieve excellence, and succeed in a global world."
      />

      <section>
        <div className="wrap statement-stack">
          <Statement
            title="Our vision"
            quote="An international school where every child is empowered to believe in their abilities, achieve excellence, and succeed in a global world."
          >
            <Meaning
              heading="What our vision means"
              items={[
                "We build confidence in every child",
                "We prepare learners for a global future",
                "We nurture excellence, not fear",
                "We create an environment where success feels possible",
              ]}
            />
          </Statement>

          <Statement
            title="Our mission"
            quote="We provide outstanding education through the British and Nigerian curricula in a joyful, healthy, and peaceful environment that helps each learner believe, achieve, and succeed."
          >
            <Meaning
              heading="What our mission means"
              items={[
                "Delivering high-quality teaching",
                "Using both British & Nigerian curricula effectively",
                "Creating joyful, calm, safe classrooms",
                "Inspiring belief, achievement & success in every lesson",
              ]}
            />
          </Statement>

          <Statement
            title="Our school aim"
            quote="To challenge and support every child through personalised teaching and an inclusive culture that promotes belief, achievement, and success across both curricula."
          >
            <Meaning
              heading="What our school aim means"
              items={[
                "Personalised learning for every child",
                "No child left behind",
                "Inclusive classrooms where all feel valued",
                "High expectations with strong support",
              ]}
            />
          </Statement>

          <Statement
            title="Professionalism"
            quote="Our staff alignment is built on care, skill and accountability to every child and parent."
          />
        </div>
      </section>

      <Anthem />

      <Motto>BELIEVE • ACHIEVE • SUCCEED</Motto>
    </>
  );
}

import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";

const values = [
  {
    title: "Senior-Level Execution",
    description:
      "Every line of code is written by engineers with 6+ years of production experience — no juniors, no hand-offs.",
  },
  {
    title: "Architecture-First Thinking",
    description:
      "We design systems that scale before writing the first line of code, so you never outgrow the foundation.",
  },
  {
    title: "Clear Communication",
    description:
      "Proactive updates, honest timelines, and zero jargon walls. You always know where your project stands.",
  },
  {
    title: "Long-Term Maintainability",
    description:
      "Clean code, thorough documentation, and sensible patterns your future team will thank you for.",
  },
  {
    title: "Product-Minded Development",
    description:
      "We think beyond tickets — questioning assumptions and suggesting improvements that serve the end user.",
  },
  {
    title: "Full Ownership & Accountability",
    description:
      "From first commit to production deploy, we take complete responsibility for the quality of our work.",
  },
];

export function WhyUs() {
  return (
    <Section id="why-us">
      <Heading tag="h2" eyebrow="Why Psyite" className="mb-12">
        What Sets Us Apart
      </Heading>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
          <Card key={value.title}>
            <h3 className="mb-2 text-base font-semibold text-white">
              {value.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#7A7A7A]">
              {value.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your goals, constraints, and technical landscape through focused conversations and research.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Define scope, architecture, and milestones in a clear roadmap that aligns engineering with business objectives.",
  },
  {
    number: "03",
    title: "Build & Iterate",
    description:
      "Ship in focused sprints with continuous feedback loops, ensuring every delivery moves the needle.",
  },
  {
    number: "04",
    title: "Launch & Maintain",
    description:
      "Deploy to production, set up monitoring, and provide ongoing support to keep things running smoothly.",
  },
];

export function ProcessSteps() {
  return (
    <Section id="process">
      <Heading tag="h2" eyebrow="How We Work" className="mb-16">
        Our Process
      </Heading>

      <div className="relative mx-auto max-w-2xl">
        {/* Vertical connector line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#EAEAEA]/10 md:left-[23px]" />

        <div className="flex flex-col gap-12">
          {steps.map((step) => (
            <div key={step.number} className="relative flex gap-6 md:gap-8">
              {/* Step number circle */}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA]/20 bg-[#111111] text-sm font-semibold text-white md:h-12 md:w-12">
                {step.number}
              </div>

              {/* Content */}
              <div className="pt-1.5">
                <h3 className="mb-1 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#7A7A7A]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

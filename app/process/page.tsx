import { createMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Our Process",
  description:
    "A clear, structured development process designed for transparency, speed, and zero surprises. From discovery to deployment and beyond.",
  path: "/process",
});

const steps = [
  {
    number: 1,
    title: "Discovery Call",
    description:
      "We start with a focused conversation to understand your business goals, technical constraints, user needs, and timeline. No sales pitch — just listening and asking the right questions.",
    clientGets:
      "A clear mutual understanding of your project, a preliminary feasibility assessment, and an honest recommendation on whether we are the right fit.",
    whyItMatters:
      "Misaligned expectations kill projects. This step ensures we are solving the right problem before a single line of code is written.",
  },
  {
    number: 2,
    title: "Scope & Technical Planning",
    description:
      "We translate the discovery insights into a concrete scope document: deliverables, architecture decisions, technology choices, milestones, and a realistic timeline with cost estimate.",
    clientGets:
      "A detailed proposal with milestone breakdown, architecture overview, tech stack rationale, and a transparent pricing structure.",
    whyItMatters:
      "A well-defined scope prevents scope creep, budget surprises, and the classic 'I thought that was included' moment.",
  },
  {
    number: 3,
    title: "Design & System Alignment",
    description:
      "Before development begins, we align on wireframes, data models, API contracts, and integration points. If you have a designer, we collaborate closely; if not, we provide functional UI direction.",
    clientGets:
      "Wireframes or design specs, finalized data schemas, API contract documentation, and a shared understanding of the system architecture.",
    whyItMatters:
      "Building without a blueprint leads to rework. This phase catches structural issues when they are cheap to fix.",
  },
  {
    number: 4,
    title: "Development Sprints",
    description:
      "We build in focused 1-2 week sprints with continuous delivery. Each sprint produces working, testable software. You get regular demos and the ability to provide feedback in real time.",
    clientGets:
      "Deployed, working software at the end of every sprint, a progress summary, and a preview of the next sprint's goals.",
    whyItMatters:
      "Short feedback loops mean problems surface early, direction can be adjusted, and you never go weeks without seeing progress.",
  },
  {
    number: 5,
    title: "QA & Launch Support",
    description:
      "Before going live, we run thorough testing across devices and browsers, optimize performance, set up staging and production environments, and handle the deployment process end to end.",
    clientGets:
      "A tested, optimized production deployment with monitoring, error tracking, and a post-launch checklist to confirm everything is running smoothly.",
    whyItMatters:
      "A botched launch erodes user trust. Rigorous QA and a structured rollout eliminate last-minute surprises.",
  },
  {
    number: 6,
    title: "Maintenance & Iteration",
    description:
      "After launch, we stay on for monitoring, bug fixes, performance tuning, and iterative feature additions. We can operate on a retainer or a per-sprint basis — whatever fits your needs.",
    clientGets:
      "Ongoing support with defined SLAs, regular health reports, and a prioritized backlog for continuous improvement.",
    whyItMatters:
      "Software is never truly done. Having the original engineers maintain and evolve the system ensures consistency and reduces long-term cost.",
  },
];

export default function ProcessPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32 pb-16 text-center">
        <Heading tag="h1" eyebrow="How We Work" className="mb-6">
          A process built for clarity and&nbsp;speed.
        </Heading>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          We follow a structured, transparent process so you always know what is
          happening, what is next, and why each step matters. No mystery, no
          hand-waving — just disciplined execution from start to finish.
        </p>
      </Section>

      {/* Timeline */}
      <Section id="steps" className="py-16">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-[#EAEAEA]/10 md:block" />

          <div className="space-y-12 md:space-y-16">
            {steps.map((step) => (
              <div key={step.number} className="relative md:pl-20">
                {/* Numbered circle */}
                <div className="mb-4 flex items-center gap-4 md:absolute md:left-0 md:top-0 md:mb-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA]/20 bg-[#111111] text-sm font-bold text-white">
                    {String(step.number).padStart(2, "0")}
                  </div>
                  <h3 className="text-xl font-bold text-white md:hidden">
                    {step.title}
                  </h3>
                </div>

                <Card className="p-8">
                  <h3 className="mb-3 hidden text-xl font-bold text-white md:block">
                    {step.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-[#CFCFCF]">
                    {step.description}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg bg-[#0A0A0A] p-4">
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-[#7A7A7A]">
                        What You Get
                      </h4>
                      <p className="text-sm leading-relaxed text-[#CFCFCF]">
                        {step.clientGets}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#0A0A0A] p-4">
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-[#7A7A7A]">
                        Why It Reduces Risk
                      </h4>
                      <p className="text-sm leading-relaxed text-[#CFCFCF]">
                        {step.whyItMatters}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-16">
        <div className="rounded-2xl border border-[#EAEAEA]/10 bg-[#111111] px-8 py-16 text-center md:px-16 md:py-20">
          <Heading tag="h2" className="mb-4">
            Ready to get started?
          </Heading>
          <p className="mx-auto mb-10 max-w-md text-lg text-[#7A7A7A]">
            Book a free discovery call and let&rsquo;s map out your project
            together.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/contact">
              Book a Discovery Call
            </Button>
            <Button variant="secondary" size="lg" href="/about">
              Meet the Team
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

import { createMetadata } from "@/lib/metadata";
import services from "@/content/services";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Full-stack web development services — from MVP builds and scaling to maintenance and dedicated engineering support.",
  path: "/services",
});

const engagementModels = [
  {
    title: "Project-Based",
    description:
      "Fixed-scope engagements with clear deliverables, timelines, and a single milestone-based price.",
  },
  {
    title: "Monthly Retainer",
    description:
      "Reserve a set number of hours each month for ongoing feature work, bug fixes, and technical guidance.",
  },
  {
    title: "Ongoing Maintenance",
    description:
      "Keep your application secure and up to date with dependency upgrades, monitoring, and rapid incident response.",
  },
  {
    title: "Dedicated Contract Support",
    description:
      "Embed a senior engineer into your team part-time or full-time, working inside your tools and rituals.",
  },
];

const faqItems = [
  {
    question: "How quickly can a new project kick off?",
    answer:
      "Most engagements start within one to two weeks of signing. We begin with a brief discovery call to align on scope and priorities, then move straight into a planning sprint so momentum builds from day one.",
  },
  {
    question: "How do you handle pricing and estimates?",
    answer:
      "Project-based work is scoped and quoted upfront with milestone payments. Retainer and dedicated support engagements are billed monthly. We always provide a detailed breakdown before any commitment so there are no surprises.",
  },
  {
    question: "What does your typical timeline look like for an MVP?",
    answer:
      "A focused MVP usually takes four to eight weeks depending on complexity. We prioritize ruthlessly during the scoping phase to make sure the first release validates your core hypothesis as quickly as possible.",
  },
  {
    question: "How do we communicate during an engagement?",
    answer:
      "We adapt to your preferred stack — Slack, Discord, email, or Linear/Jira for task management. You will receive regular async updates and can expect same-day responses during business hours. Weekly sync calls are included in every engagement.",
  },
  {
    question: "Can you work with our existing codebase and team?",
    answer:
      "Absolutely. A significant portion of our work involves joining existing projects. We onboard quickly, follow your branching and review conventions, and aim to be productive within the first few days.",
  },
  {
    question: "What happens after the project is delivered?",
    answer:
      "Every project includes a knowledge-transfer session and developer documentation. If you need continued support, we offer maintenance retainers to handle updates, monitoring, and incremental improvements on an ongoing basis.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ---- Hero ---- */}
      <Section className="pb-12 pt-28 md:pt-36">
        <Heading tag="h1" eyebrow="What We Do" className="max-w-3xl">
          Services built for product teams that need to move fast.
        </Heading>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          We pair deep technical execution with product thinking so you ship
          faster, scale confidently, and stay focused on what matters — your
          users. Whether you need a full build, a performance overhaul, or an
          extra set of senior hands, we have a service that fits.
        </p>
      </Section>

      {/* ---- Service Categories ---- */}
      <Section id="categories" className="space-y-24 py-12">
        {services.map((service, index) => (
          <div
            key={service.slug}
            className={`flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16 ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Text block */}
            <div className="flex-1 space-y-6">
              <Heading tag="h2">{service.title}</Heading>
              <p className="leading-relaxed text-[#7A7A7A]">
                {service.fullDescription}
              </p>

              {/* Ideal-for badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {service.idealFor.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>

            {/* Deliverables card */}
            <Card className="flex-1">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-[#7A7A7A]">
                Deliverables
              </h3>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#CFCFCF]"
                  >
                    <span className="mt-0.5 shrink-0 text-white">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        ))}
      </Section>

      {/* ---- Engagement Models ---- */}
      <Section id="engagement-models" className="py-20">
        <Heading tag="h2" eyebrow="How We Work" className="mb-12 max-w-2xl">
          Flexible engagement models
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engagementModels.map((model) => (
            <Card key={model.title}>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {model.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#7A7A7A]">
                {model.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ---- FAQ ---- */}
      <Section id="faq" className="py-20">
        <Heading tag="h2" eyebrow="FAQ" className="mb-12 max-w-2xl">
          Common questions, straight answers
        </Heading>
        <Accordion items={faqItems} className="max-w-3xl" />
      </Section>

      {/* ---- CTA ---- */}
      <Section className="py-20 text-center">
        <Heading tag="h2" className="mx-auto max-w-xl">
          Have a project in mind?
        </Heading>
        <p className="mx-auto mt-4 max-w-lg text-[#7A7A7A]">
          Tell us about your goals and timeline — we will get back to you within
          24 hours with a plan.
        </p>
        <Button href="/contact" size="lg" className="mt-8">
          Get in touch
        </Button>
      </Section>
    </>
  );
}

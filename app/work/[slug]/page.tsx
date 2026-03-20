import caseStudies from "@/content/case-studies";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// ---------------------------------------------------------------------------
// Static params
// ---------------------------------------------------------------------------
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

// ---------------------------------------------------------------------------
// Dynamic metadata
// ---------------------------------------------------------------------------
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} | psyite.dev`,
    description: study.summary,
    openGraph: {
      title: `${study.title} | psyite.dev`,
      description: study.summary,
      url: `https://psyite.dev/work/${study.slug}`,
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) notFound();

  // Determine the next case study for the "Next Project" link
  const currentIndex = caseStudies.findIndex((s) => s.slug === slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <Section className="pb-12 pt-28 md:pt-36">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge>{study.category}</Badge>
          {study.confidential && (
            <Badge className="border-amber-500/30 text-amber-400">
              NDA Project
            </Badge>
          )}
        </div>
        <Heading tag="h1" className="max-w-4xl">
          {study.title}
        </Heading>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          {study.summary}
        </p>
      </Section>

      {/* ── The Challenge ────────────────────────────────────────────── */}
      <Section className="py-14">
        <Heading tag="h2" eyebrow="01">
          The Challenge
        </Heading>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#CFCFCF]">
          {study.problem}
        </p>
      </Section>

      {/* ── Our Solution ─────────────────────────────────────────────── */}
      <Section className="py-14">
        <Heading tag="h2" eyebrow="02">
          Our Solution
        </Heading>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#CFCFCF]">
          {study.solution}
        </p>
      </Section>

      {/* ── Responsibilities ─────────────────────────────────────────── */}
      <Section className="py-14">
        <Heading tag="h2" eyebrow="03">
          What We Handled
        </Heading>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {study.responsibilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#CFCFCF]"
            >
              <span className="mt-1 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Technologies ─────────────────────────────────────────────── */}
      <Section className="py-14">
        <Heading tag="h2" eyebrow="04">
          Tech Stack
        </Heading>
        <div className="mt-8 flex flex-wrap gap-2">
          {study.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </Section>

      {/* ── Outcomes / Results ───────────────────────────────────────── */}
      <Section className="py-14">
        <Heading tag="h2" eyebrow="05">
          Results
        </Heading>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {study.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 rounded-lg border border-[#EAEAEA]/10 bg-[#111111] p-5"
            >
              {/* Checkmark icon */}
              <svg
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm leading-relaxed text-[#CFCFCF]">
                {outcome}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <Section className="text-center">
        <Heading tag="h2" eyebrow="What&apos;s next?">
          Let&apos;s build something worth shipping.
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-[#7A7A7A]">
          Interested in similar results for your product? Let&apos;s talk.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact" size="lg">
            Start Your Project
          </Button>
          <Button href={`/work/${nextStudy.slug}`} variant="secondary" size="lg">
            Next Project &rarr;
          </Button>
        </div>
      </Section>
    </>
  );
}

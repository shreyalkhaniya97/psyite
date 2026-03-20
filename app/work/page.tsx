import { createMetadata } from "@/lib/metadata";
import caseStudies from "@/content/case-studies";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Our Work",
  description:
    "Case studies and project highlights from psyite.dev — real results for SaaS, e-commerce, healthcare, fintech, and logistics clients.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <Section className="pb-12 pt-28 md:pt-36">
        <Heading tag="h1" eyebrow="Our Work" className="max-w-3xl">
          Projects that prove our process.
        </Heading>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          Every engagement is different, but the standard never changes —
          clean architecture, measurable outcomes, and code that scales.
        </p>
      </Section>

      {/* ── Case Study Grid ────────────────────────────────────────────── */}
      <Section className="pt-0">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Card key={study.slug} className="flex flex-col justify-between">
              {/* Top */}
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Badge>{study.category}</Badge>
                  {study.confidential && (
                    <Badge className="border-amber-500/30 text-amber-400">
                      NDA Project
                    </Badge>
                  )}
                </div>

                <h2 className="mb-3 text-xl font-semibold leading-snug text-white">
                  {study.title}
                </h2>

                <p className="mb-5 text-sm leading-relaxed text-[#7A7A7A]">
                  {study.summary}
                </p>

                {/* Tech badges — limit to first 5 */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {study.technologies.slice(0, 5).map((tech) => (
                    <Badge key={tech} className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                  {study.technologies.length > 5 && (
                    <span className="self-center text-xs text-[#7A7A7A]">
                      +{study.technologies.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom */}
              <Link
                href={`/work/${study.slug}`}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#CFCFCF]"
              >
                View Case Study
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <Section className="text-center">
        <Heading tag="h2" eyebrow="Ready to start?">
          Let&apos;s build something worth shipping.
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-[#7A7A7A]">
          Whether you need a full product build or a targeted performance
          overhaul, we&apos;re ready to talk scope.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact" size="lg">
            Start a Project
          </Button>
          <Button href="/services" variant="secondary" size="lg">
            Explore Services
          </Button>
        </div>
      </Section>
    </>
  );
}

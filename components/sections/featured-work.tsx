import Link from "next/link";
import caseStudies from "@/content/case-studies";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function FeaturedWork() {
  const featured = caseStudies.filter((cs) => cs.featured);

  return (
    <Section id="work">
      <Heading tag="h2" eyebrow="Selected Projects" className="mb-12">
        Featured Work
      </Heading>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((study) => (
          <Card key={study.slug} className="flex flex-col gap-4">
            <Badge className="self-start">{study.category}</Badge>

            <h3 className="text-lg font-semibold leading-snug text-white">
              {study.title}
            </h3>

            <p className="text-sm leading-relaxed text-[#7A7A7A]">
              {study.summary}
            </p>

            <div className="flex flex-wrap gap-2">
              {study.technologies.slice(0, 5).map((tech) => (
                <Badge key={tech} className="text-[10px]">
                  {tech}
                </Badge>
              ))}
            </div>

            <Link
              href={`/work/${study.slug}`}
              className="mt-auto pt-2 text-sm font-medium text-[#CFCFCF] underline underline-offset-4 transition-colors hover:text-white"
            >
              Read Case Study
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}

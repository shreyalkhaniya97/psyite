import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <Section id="cta">
      <div className="rounded-2xl border border-[#EAEAEA]/10 bg-[#111111] px-8 py-16 text-center md:px-16 md:py-20">
        <Heading tag="h2" className="mb-4">
          Ready to build something great?
        </Heading>

        <p className="mx-auto mb-10 max-w-md text-lg text-[#7A7A7A]">
          Let&rsquo;s talk about your next project.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="/contact">
            Start a Project
          </Button>
          <Button
            variant="secondary"
            size="lg"
            href="mailto:hello@psyite.dev"
          >
            Send Project Details
          </Button>
        </div>
      </div>
    </Section>
  );
}

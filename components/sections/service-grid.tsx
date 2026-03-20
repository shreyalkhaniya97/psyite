import Link from "next/link";
import services from "@/content/services";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";

export function ServiceGrid() {
  return (
    <Section id="services">
      <Heading tag="h2" eyebrow="What We Do" className="mb-12">
        Services
      </Heading>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.slug}>
            <h3 className="mb-2 text-lg font-semibold text-white">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#7A7A7A]">
              {service.shortDescription}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/services"
          className="text-sm font-medium text-[#CFCFCF] underline underline-offset-4 transition-colors hover:text-white"
        >
          View all services
        </Link>
      </div>
    </Section>
  );
}

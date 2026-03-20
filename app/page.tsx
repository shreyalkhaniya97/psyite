import { createMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/hero";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ServiceGrid } from "@/components/sections/service-grid";
import { FeaturedWork } from "@/components/sections/featured-work";
import { WhyUs } from "@/components/sections/why-us";
import { ProcessSteps } from "@/components/sections/process-steps";
import { TechStack } from "@/components/sections/tech-stack";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata = createMetadata({
  description:
    "Senior freelance MERN studio crafting high-performance web applications, from strategy to deployment.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <ServiceGrid />
      <FeaturedWork />
      <WhyUs />
      <ProcessSteps />
      <TechStack />
      <CtaBanner />
    </>
  );
}

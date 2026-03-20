import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-8xl font-bold tracking-tighter text-white md:text-9xl">
        404
      </p>

      <Heading tag="h1" className="mt-6">
        Page not found
      </Heading>

      <p className="mt-4 max-w-md text-[#7A7A7A]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <Button href="/" size="lg" className="mt-8">
        Back to Home
      </Button>
    </Section>
  );
}

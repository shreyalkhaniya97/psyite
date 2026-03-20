import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";

const categories = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    label: "Database & Infra",
    items: ["MongoDB", "Redis", "PostgreSQL", "Docker", "AWS", "Vercel"],
  },
  {
    label: "Quality",
    items: ["CI/CD", "Performance", "SEO", "Testing"],
  },
];

export function TechStack() {
  return (
    <Section id="tech-stack">
      <Heading tag="h2" eyebrow="Tools & Technologies" className="mb-12">
        Tech Stack
      </Heading>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div key={category.label}>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-[#7A7A7A]">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

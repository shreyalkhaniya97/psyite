import { createMetadata } from "@/lib/metadata";
import team from "@/content/team";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Meet the two senior engineers behind psyite.dev — 6+ years of production experience building and scaling modern web applications.",
  path: "/about",
});

const values = [
  {
    title: "Quality Over Quantity",
    description:
      "We take on a limited number of projects at a time so every client gets our full attention and best work.",
  },
  {
    title: "Transparent Communication",
    description:
      "No black boxes. You get honest timelines, clear progress updates, and direct access to the engineers doing the work.",
  },
  {
    title: "Clean Architecture",
    description:
      "Every system we build is designed to be understood, extended, and maintained — by us or by the team that comes after.",
  },
  {
    title: "Long-Term Thinking",
    description:
      "We make decisions today that your codebase will thank you for in two years. No shortcuts, no tech debt traps.",
  },
  {
    title: "Ownership Mentality",
    description:
      "We treat your product like our own. If something can be better, we speak up. If something breaks, we fix it.",
  },
];

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "linkedin":
      return <span aria-label="LinkedIn">&rarr;</span>;
    case "github":
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-label="GitHub"
        >
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "email":
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label="Email"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M22 7l-10 7L2 7" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32 pb-16 text-center">
        <Heading tag="h1" eyebrow="About Us" className="mb-6">
          Two engineers. One mission: ship great&nbsp;software.
        </Heading>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          psyite.dev is a freelance engineering studio founded by Shrey
          Alkhaniya and Hardik Parashar. We design, build, and scale full-stack
          web applications for startups and growth-stage companies. Six-plus
          years of combined production experience, zero fluff, and a relentless
          focus on shipping software that works.
        </p>
      </Section>

      {/* Team Profiles */}
      <Section id="team" className="py-16">
        <Heading tag="h2" eyebrow="The Team" className="mb-12">
          Who We Are
        </Heading>

        <div className="grid gap-8 lg:grid-cols-2">
          {team.map((member) => (
            <Card key={member.slug} className="flex flex-col gap-6 p-8">
              {/* Name & Role */}
              <div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-[#7A7A7A]">
                  {member.role}
                </p>
              </div>

              {/* Bio */}
              <p className="text-sm leading-relaxed text-[#CFCFCF]">
                {member.bio}
              </p>

              {/* Specialties */}
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#7A7A7A]">
                  Specialties
                </h4>
                <ul className="space-y-1">
                  {member.specialties.map((s) => (
                    <li
                      key={s}
                      className="text-sm leading-relaxed text-[#CFCFCF]"
                    >
                      &mdash; {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#7A7A7A]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {member.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              {/* Socials */}
              <div className="flex items-center gap-4 pt-2">
                {member.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-[#7A7A7A] transition-colors duration-200 hover:text-white"
                  >
                    <SocialIcon platform={social.platform} />
                    <span className="capitalize">{social.platform}</span>
                  </a>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section id="values" className="py-16">
        <Heading tag="h2" eyebrow="Our Values" className="mb-12">
          What We Stand For
        </Heading>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title}>
              <h3 className="mb-2 text-base font-semibold text-white">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#7A7A7A]">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-16">
        <div className="rounded-2xl border border-[#EAEAEA]/10 bg-[#111111] px-8 py-16 text-center md:px-16 md:py-20">
          <Heading tag="h2" className="mb-4">
            Want to work with us?
          </Heading>
          <p className="mx-auto mb-10 max-w-md text-lg text-[#7A7A7A]">
            Tell us about your project and we&rsquo;ll get back to you within 24
            hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" href="/process">
              See Our Process
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

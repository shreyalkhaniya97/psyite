import { createMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch with psyite.dev. Tell us about your project and we will get back to you within 24 hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32 pb-8 text-center">
        <Heading tag="h1" eyebrow="Get In Touch" className="mb-6">
          Let&rsquo;s build something great&nbsp;together.
        </Heading>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#7A7A7A]">
          Whether you have a detailed spec or just an idea on a napkin, we would
          love to hear about it. Fill out the form below and we will respond
          within 24 hours.
        </p>
      </Section>

      {/* Form + Side Info */}
      <Section className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
          {/* Contact Form */}
          <ContactForm />

          {/* Side Info */}
          <div className="flex flex-col gap-8">
            {/* Direct Email */}
            <div className="rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-6">
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-widest text-[#7A7A7A]">
                Email Us Directly
              </h3>
              <a
                href="mailto:shreyalkhaniya97@gmail.com"
                className="text-sm font-medium text-white underline underline-offset-4 transition-colors duration-200 hover:text-[#CFCFCF]"
              >
                shreyalkhaniya97@gmail.com
              </a>
            </div>

            {/* Response Time */}
            <div className="rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-6">
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-widest text-[#7A7A7A]">
                Response Time
              </h3>
              <p className="text-sm leading-relaxed text-[#CFCFCF]">
                We respond to every inquiry within 24 hours on business days.
                Most messages get a reply within a few hours.
              </p>
            </div>

            {/* What Happens Next */}
            <div className="rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#7A7A7A]">
                What Happens Next
              </h3>
              <ol className="space-y-2 text-sm leading-relaxed text-[#CFCFCF]">
                <li>
                  <span className="font-medium text-white">1.</span> We review
                  your project details.
                </li>
                <li>
                  <span className="font-medium text-white">2.</span> We schedule
                  a free 30-minute discovery call.
                </li>
                <li>
                  <span className="font-medium text-white">3.</span> You receive
                  a detailed proposal within 3-5 days.
                </li>
              </ol>
            </div>

            {/* Calendar */}
            <div className="rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-6">
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-widest text-[#7A7A7A]">
                Prefer to Book Directly?
              </h3>
              <p className="text-sm leading-relaxed text-[#CFCFCF]">
                Skip the form and schedule a discovery call at a time that works
                for you.
              </p>
              {/* Replace # with your actual Google Calendar scheduling link */}
              <a
                href="#"
                className="mt-3 inline-block text-sm font-medium text-white underline underline-offset-4 transition-colors duration-200 hover:text-[#CFCFCF]"
              >
                Open Calendar &rarr;
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

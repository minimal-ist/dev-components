import { Container } from "~/components/ui/Container";
import { Reveal } from "~/components/ui/Reveal";
import { Section } from "~/components/ui/Section";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { whyDev } from "~/data/capabilities";
import { company } from "~/data/company";

export function WhyDevSection() {
  return (
    <Section tone="band-accent" className="overflow-hidden">
      <Container>
        <SectionHeader
          tone="dark"
          eyebrow="Why buyers stay"
          title="Why Choose Us"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {whyDev.map((reason, index) => (
            <Reveal key={reason.title} index={index}>
              <div className="h-full border-l-2 border-accent pl-5">
                <h3 className="text-lg font-semibold text-sheet">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-300">
                  {reason.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-white/15 pt-8">
          <span className="eyebrow text-steel-300">Certified</span>
          {company.certifications.map((cert) => (
            <span
              key={cert}
              className="border border-white/25 px-3 py-1.5 font-mono text-sm text-steel-200"
            >
              {cert}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  );
}

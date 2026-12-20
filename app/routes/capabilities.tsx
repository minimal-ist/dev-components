import { CertificateGallery } from "~/components/capabilities/CertificateGallery";
import { FacilityGallery } from "~/components/operation/FacilityGallery";
import { Container } from "~/components/ui/Container";
import { PageHero } from "~/components/ui/PageHero";
import { Reveal } from "~/components/ui/Reveal";
import { Section } from "~/components/ui/Section";
import { SectionHeader } from "~/components/ui/SectionHeader";
import {
  certificates,
  coreAssembly,
  infrastructureImages,
  prototyping,
  toolDevelopment,
  type Offering,
} from "~/data/offerings";
import { asset } from "~/lib/asset";
import { meta as buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title:
      "Capabilities — Prototyping, Tooling, Infrastructure & Quality | Dev Components",
    description:
      "Rapid prototyping, rotor and stator core assembly, custom progressive and compound tooling, our plant infrastructure and ISO certification.",
    path: "/capabilities",
  });
}

const SECTIONS = [
  { id: "capabilities", label: "Capabilities" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "quality", label: "Quality" },
];

function OfferingImage({ item }: { item: Offering }) {
  if (!item.image) return null;
  return (
    <img
      src={asset(item.image)}
      alt={item.imageAlt ?? item.title}
      loading="lazy"
      className="mt-6 aspect-16/9 w-full object-cover"
    />
  );
}

export default function Capabilities() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="From prototype to volume production."
        lede="Rapid development, core assembly and tooling under one roof, in a plant built for repeatable tolerance."
      >
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-3">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-11 items-center border border-steel-400 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section edge={false} id="capabilities" className="scroll-mt-20">
        <Container>
          <SectionHeader
            eyebrow="Capabilities"
            title={prototyping.title}
            lede={prototyping.lede}
          />
          <ol className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-2">
            {prototyping.items.map((item, index) => (
              <Reveal key={item.id} index={index % 2}>
                <li>
                  <p className="font-mono text-sm font-semibold text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-ink">
                    {item.lead}
                  </p>
                  {item.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 text-base leading-relaxed text-steel-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <OfferingImage item={item} />
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="raised">
        <Container>
          <SectionHeader
            eyebrow="Core assembly"
            title={coreAssembly.title}
            lede={coreAssembly.lede}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreAssembly.methods.map((method, index) => (
              <Reveal key={method.id} index={index} className="flex">
                <li className="flex w-full flex-col gap-3 border border-steel-300 bg-sheet p-7">
                  <h3 className="text-xl font-semibold text-ink">
                    {method.title}
                  </h3>
                  <p className="text-base leading-relaxed text-steel-600">
                    {method.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Tooling"
            title={toolDevelopment.title}
            lede={toolDevelopment.lead}
          />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-steel-600">
            {toolDevelopment.body}
          </p>
          <ol className="mt-12 grid gap-4 lg:grid-cols-2">
            {toolDevelopment.tools.map((tool, index) => (
              <Reveal key={tool.id} index={index} className="flex">
                <li className="flex w-full flex-col gap-3 border border-steel-300 bg-sheet-raised p-7">
                  <p className="font-mono text-sm font-semibold text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-semibold text-ink">
                    {tool.title}
                  </h3>
                  <p className="text-base leading-relaxed text-steel-600">
                    {tool.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="raised" id="infrastructure" className="scroll-mt-20">
        <Container>
          <SectionHeader
            eyebrow="Infrastructure"
            title="Inside the plant"
            lede="The press hall, slitting line, tool room and dispatch, as they are."
          />
          {infrastructureImages.length > 0 ? (
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {infrastructureImages.map((image) => (
                <li key={image.src}>
                  <img
                    src={asset(image.src)}
                    alt={image.alt}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-12">
            <FacilityGallery />
          </div>
        </Container>
      </Section>

      <Section id="quality" className="scroll-mt-20">
        <Container>
          <SectionHeader
            eyebrow="Quality"
            title="Certified"
            lede="Select a certificate to view it larger."
          />
          <div className="mt-12">
            <CertificateGallery items={certificates} />
          </div>
        </Container>
      </Section>
    </>
  );
}

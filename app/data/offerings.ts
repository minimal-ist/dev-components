/**
 * Content for the Capabilities page, from the client brief of 20 December 2026.
 *
 * `image` is optional everywhere. The client is sending photographs later; a
 * slot with no image renders nothing, so no placeholder reaches the live site.
 * To add one: drop the file in public/images/capabilities/ and set the path.
 */

export type Offering = {
  id: string;
  title: string;
  /** Bold lead sentence. */
  lead: string;
  body: string[];
  /** Path under public/, e.g. "/images/capabilities/microwelding.webp". */
  image?: string;
  imageAlt?: string;
};

export const prototyping = {
  title: "Prototyping & Rapid Development",
  lede: "From the initial concept, we support fast-turnaround time in executing designs, test tolerances, and accelerate your product development cycle before moving into full-scale production.",
  items: [
    {
      id: "microwelding",
      title: "Microwelding",
      lead: "Clean, high-precision joining for delicate assemblies.",
      body: [
        "Built for thin-gauge laminations and intricate components.",
        "Our microwelding process keeps heat-affected zones to a minimum, preventing distortion and preserving tight dimensional tolerances.",
      ],
    },
    {
      id: "wire-edm",
      title: "Wirecutting (Wire EDM)",
      lead: "Burr-free accuracy for complex profiles.",
      body: [
        "When standard stamping tooling isn't ready yet, Wire EDM cuts intricate geometries out of hard conductive materials without mechanical stress.",
        "Ideal for rapid prototypes, custom dies, and tight-tolerance sample runs.",
      ],
    },
    {
      id: "epoxy-coating",
      title: "Epoxy Coating",
      lead: "High-dielectric insulation built for harsh environments.",
      body: [
        "A durable protective layer that guards components against electrical shorts, moisture, and corrosion. Engineered for reliable thermal stability and strong adhesion in demanding motor and transformer applications.",
      ],
    },
    {
      id: "ed-coating",
      title: "ED Coating",
      lead: "Uniform, thin-film protection across every edge and recess.",
      body: [
        "Unlike conventional spraying, ED coating deposits a consistent, pinhole-free finish even on complex geometries and sharp corners.",
        "You get dependable corrosion resistance without adding unwanted dimensional buildup.",
      ],
    },
    {
      id: "bonding",
      title: "Bonding",
      lead: "High-strength adhesive bonding for lamination stacks and multi-layer assemblies.",
      body: [
        "Eliminates weld distortion and mechanical fasteners while reducing eddy current losses, noise, and vibration in high-efficiency applications.",
      ],
    },
  ] satisfies Offering[],
};

/** Four ways a stack of laminations is held together as a core. */
export const coreAssembly = {
  title: "Rotor and Stator Core Assembly",
  lede: "How the laminations are held together depends on the motor. We assemble cores by the method that suits your design.",
  methods: [
    {
      id: "interlocking",
      title: "Interlocking",
      body: "Interlock points are formed during progressive stamping, so laminations self-stack into a core with no added fastener.",
    },
    {
      id: "welding",
      title: "Welding",
      body: "MIG, TIG and laser welding join loose laminations into a solid stator or rotor stack.",
    },
    {
      id: "riveting",
      title: "Riveting",
      body: "Rivets fasten the stack through its laminations to give a rigid motor core.",
    },
    {
      id: "cleating",
      title: "Cleating",
      body: "Cleats hold stator laminations together, in straight or skewed form, for efficient assembly.",
    },
  ],
};

export const toolDevelopment = {
  title: "Custom Tool Development",
  lead: "End-to-end die and tooling management for seamless scale-up.",
  body: "When your design is ready to move from prototype to volume production, we coordinate custom progressive and compound tooling through our vetted network of precision toolmakers. Our engineering team oversees design-for-manufacturability (DFM) reviews, tolerance validation, and first-article trials in-house, ensuring your dies arrive production-ready without you having to manage multiple vendors.",
  tools: [
    {
      id: "progressive-die",
      title: "Progressive Die",
      body: "We specialize in progressive die design and manufacturing, catering to diverse industries such as automotive, power tools, pumps, household appliances, industrial motors, and generators.",
    },
    {
      id: "compound-tooling",
      title: "Compound Tooling",
      body: "We have compound mold design and manufacturing expertise including stators, rotors, outer rotors, armature laminations, large generators, E-shaped laminations, and more compound stamping die.",
    },
  ],
};

/** Infrastructure photographs the client will supply. Empty until then. */
export const infrastructureImages: Array<{ src: string; alt: string }> = [];

/**
 * Certificates shown under Quality. Click an image to enlarge it; a `pdf`
 * entry opens in a new tab.
 *
 * TODO(content): these three are the badge artwork already on the site, not
 * the registrar-issued certificates. Replace or add the real scans in
 * public/images/certifications/ (images, or PDFs via `pdf`).
 */
export type Certificate = {
  title: string;
  /** Preview image, also what the lightbox enlarges. */
  src?: string;
  /** If set, opens this PDF in a new tab instead of the lightbox. */
  pdf?: string;
  width?: number;
  height?: number;
};

export const certificates: Certificate[] = [
  {
    title: "AS 9100 Rev. D and ISO 9001:2015",
    src: "/images/certifications/as9100-iso9001-medal.webp",
    width: 360,
    height: 360,
  },
  {
    title: "AS 9100 Rev. D",
    src: "/images/certifications/as9100d-badge.webp",
    width: 544,
    height: 187,
  },
  {
    title: "ISO 9001:2015",
    src: "/images/certifications/iso9001-2015-badge.webp",
    width: 586,
    height: 252,
  },
];

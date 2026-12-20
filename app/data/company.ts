/** Company facts. All transcribed from stampinglaminations.com. */

export const company = {
  name: "Dev Components Pvt. Ltd.",
  shortName: "Dev Components",
  founded: 1991,
  founder: {
    name: "Mr. Dhananjaya A",
    credentials: "B.E. Mechanical, R.V. College of Engineering, Bangalore",
  },
  positioning: "Precision electrical stampings and laminations",
  description:
    "Dev Components manufactures electrical stampings, laminations and allied products for motors, transformers, pumps and electric vehicles — supplying OEMs across India and abroad since 1991.",

  mission:
    "Research and develop high quality stamping tools, and supply competitively priced A-to-Z electrical stampings and laminations across the globe.",
  vision: "Contribute to conserve energy and preserve the future.",
  values:
    "Set high standards of business and transaction, practise the highest principles of work ethics, maintain transparency, and persistently strive for excellence.",

  /**
   * The welcome copy from stampinglaminations.com, kept in the company's own
   * voice. Mechanical errors in the source are corrected — a stray comma in
   * "submersible, pumps", the hyphenation artifact "auto- motive", and
   * "built wide and huge client base over since" — but nothing is reworded.
   *
   * `pullQuote` is the strongest line they have written about themselves and
   * is set large rather than buried mid-paragraph.
   */
  welcome: {
    heading: "Welcome to Dev Components",
    paragraphs: [
      "Dev Components, a Private Limited Company, was incorporated in 1991 by Mr. Dhananjaya A, a B.E. (Mech) graduate from R.V. College of Engineering, Bangalore, to manufacture electrical stampings, laminations and other allied activities — catering quality products to various industries including large OEMs across the world.",
      "Dev Components is highly experienced in manufacturing precision electrical stampings and laminations for a wide range of applications such as fans, motors, submersible pumps, transformers, chokes, ballasts, tacho generators, alternators and electric motors for the automobile industry, and serves a wide range of industries including automotive, consumer products, appliances and heavy industrial electric capital equipment among others.",
      "Dev Components has built a wide client base since its inception in 1991 by supplying quality products used across a large majority of manufacturing industries. Our products form the core of electrical appliances — motors, fans, mixer grinders, household appliances, electric vehicle motors, and motors for automotive and industrial capital equipment. That has enabled Dev Components to evolve into one of the best stamping and lamination punching set-ups in the whole of India, and to extend supplies to customers across the globe.",
    ],
    pullQuote:
      "Wherever there is a conversion of electricity, our products are needed.",
  },

  /**
   * Certifications.
   *
   * AS 9100 Rev. D is the aerospace quality standard and is the strongest
   * credential here — it is why the aerospace and defense sectors are on the
   * list at all. Taken from the certification seal on the welcome section of
   * the source site.
   *
   * TODO(content): ISO 14001:2015 came from an earlier reading of the live
   * site and does not appear on that seal. Confirm it is current before
   * launch; a lapsed certification claim is worse than a missing one.
   */
  certifications: ["AS 9100 Rev. D", "ISO 9001:2015", "ISO 14001:2015"],

  /**
   * Certification marks — the registrar-issued artwork, when supplied.
   *
   * Deliberately empty rather than drawn. There is no generic ISO 9001 logo a
   * company may display: ISO forbids use of its own logo by certified
   * organisations, and what a certified firm actually shows is the accredited
   * mark of the registrar that issued the certificate (TUV, BSI, DNV, Bureau
   * Veritas and so on), used under that registrar's licence and usually
   * carrying the certificate number. AS9100 works the same way under the IAQG
   * scheme.
   *
   * The seal currently listed is the company's own artwork, taken from the
   * client as a cut-out PNG on transparency. It is a decorative "certified
   * company" badge rather
   * than an accredited registrar mark; swapping in the registrar's artwork
   * later is a one-line change here.
   *
   * A lookalike drawn here would be a fabricated credential, not a design
   * shortcut. Drop the real files into public/images/certifications/ and add
   * an entry — WelcomeSection renders marks when this list has entries and
   * falls back to the typographic treatment when it is empty.
   */
  certificationMarks: [
    {
      name: "AS 9100 Rev. D and ISO 9001:2015",
      src: "/images/certifications/as9100-iso9001-medal.webp",
      width: 360,
      height: 360,
    },
  ] as Array<{
    /** Standard the mark attests to, e.g. "AS 9100 Rev. D". */
    name: string;
    /** Path under public/, e.g. "/images/certifications/as9100-tuv.png". */
    src: string;
    /** Body that issued the certificate. Shown as the caption. */
    registrar?: string;
    /** Certificate number, if the registrar requires it beside the mark. */
    certificateNumber?: string;
    width: number;
    height: number;
  }>,

  /**
   * The badges the client shows on the cover of their own company profile,
   * lifted from that PDF. These carry the ISO / AS9100 lettering the medal
   * above does not, so they are what the "Registered to" row renders.
   * ISO 14001:2015 has no badge in the brochure and stays typographic.
   */
  certificationBadges: [
    {
      standard: "AS 9100 Rev. D",
      src: "/images/certifications/as9100d-badge.webp",
      width: 544,
      height: 187,
    },
    {
      standard: "ISO 9001:2015",
      src: "/images/certifications/iso9001-2015-badge.webp",
      width: 586,
      height: 252,
    },
  ] as Array<{
    /** Standard the badge attests to, matching an entry in `certifications`. */
    standard: string;
    src: string;
    width: number;
    height: number;
  }>,

  /**
   * About-page hero, from the client.
   *
   * Their heading says three decades and their paragraph says over
   * thirty-five years; the company was founded in 1991, so the paragraph is
   * the one that matches. Both are left exactly as written — which figure
   * they want to lead with is their call, not a typo to quietly fix.
   *
   * Kept separate from `description`, which the footer uses and which still
   * reads as a standalone summary.
   */
  about: {
    title: "3 decades of experience",
    lede: "With over 35 years of industry experience, we manufacture high-precision electrical stampings, laminations, and allied components. Since 1991, we have been a trusted partner to leading OEMs across India and international markets, supporting applications in motors, transformers, pumps, and electric vehicles.",
  },

  /**
   * Hero copy, from the client brief of 29 October 2026.
   *
   * The brief sets the company name as the main title and the trade
   * description under it, with the product lines as a rule beneath. It
   * writes both in capitals; they are set here in title and sentence case
   * because the client had already asked for every uppercase run on the site
   * to go — a 70px all-caps headline would reintroduce exactly that. The
   * wording is theirs, untouched.
   *
   * The brief also asks for a swipe gallery in this hero. That needs images
   * and is not built yet — TODO(content).
   */
  hero: {
    eyebrow: "Established in 1991",
    title: "Dev Components Private Limited",
    subtitle: "Manufacturers of Electrical Stampings and Laminations",
    lines: [
      "EI and Strip Lamination",
      "Stator & Rotors",
      "Mitre Cut",
      "Slit Coils",
    ],
  },

  /**
   * Japanese investment — TODO(content).
   *
   * The client asked for this block on the home page, after the certificate,
   * and will send the content. Until `body` is set, InvestorsSection renders a
   * visibly marked placeholder rather than anything that could be read as a
   * claim. The flags on the factory in the brochure (Singapore, Taiwan, Japan)
   * suggest the relationship is real; what it is exactly is theirs to state.
   */
  investors: {
    eyebrow: "Japanese Investment",
    heading: "Our Strategic Investment and Growth Partners",
    /**
     * Transcribed verbatim from the client's brief of 29 October 2026.
     *
     * The brief names two entities — Hosoda Co., Ltd and Hosoda Holdings
     * Co., Ltd — and attributes the 1927 founding and the trading-company
     * description to Hosoda Holdings specifically. That split is kept exactly
     * as written: the relationship between the two is not stated and is not
     * ours to infer. The brief also does not describe the form the investment
     * takes, so nothing here characterises it beyond "partners".
     */
    partners: ["Hosoda Co., Ltd", "Hosoda Holdings Co., Ltd"],
    location: "Osaka, Japan",
    paragraphs: [
      "Hosoda Holdings Co., Ltd, established in 1927, is a globally recognized Japanese trading company with nearly a century of experience in import and export across diverse industries.",
      "Hosoda's diverse portfolio spans automotive and industrial batteries, motor pumps, control switches, connection devices, epoxy adhesives, and a comprehensive range of electric wires and specialized processed products.",
      "Backed by a robust global network, Hosoda Holdings maintains a strong presence across key international markets, including Thailand, Singapore, Taiwan, Dubai, Vietnam, and Egypt.",
    ],
  },

  phone: "+91 99456 71218",
  phoneHref: "tel:+919945671218",
  whatsappHref: "https://wa.me/919945671218",
  email: "info@devcomponents.in",
  emailHref: "mailto:info@devcomponents.in",
  /** Managing director's direct line and address, added 20 Dec 2026. */
  phoneMd: "+91 91480 69171",
  phoneMdHref: "tel:+919148069171",
  emailMd: "md@devcomponents.in",
  emailMdHref: "mailto:md@devcomponents.in",
  /** "Book a factory tour" opens a pre-addressed email. */
  tourHref:
    "mailto:md@devcomponents.in?subject=" +
    encodeURIComponent("Factory tour request") +
    "&body=" +
    encodeURIComponent(
      "Hello,\n\nI would like to book a factory tour.\n\nName:\nCompany:\nPreferred date:\nNumber of visitors:\n",
    ),

  /**
   * Client brief of 20 December 2026: a registered office and two units.
   * Unit 2 is written as the client supplied it (the site/village name is
   * spelled two ways in the brief — kept as written).
   */
  addresses: [
    {
      label: "Registered office",
      lines: [
        "No. 83, 4th Cross, R.K. Layout 2nd Stage",
        "Padmanabha Nagar",
        "Bangalore – 560070, Karnataka, India",
      ],
    },
    {
      label: "Unit 1",
      lines: [
        "1/400, Hoody, Near ABT Godown",
        "Mahadevpura, Whitefield Road",
        "Bangalore – 560070",
      ],
    },
    {
      label: "Unit 2",
      lines: [
        "Survey no.68, Chennanhalli, Site No.6,",
        "Magadi Main Rd, Channenahalli,",
        "Karnataka 562130",
      ],
    },
  ],

  /** Primary address used in the footer and structured data. */
primaryAddress: {
    street: "Survey no.68, Site No.6, Magadi Main Road",
    locality: "Chennanhalli",
    region: "Karnataka",
    postalCode: "562130",
    country: "IN",
    city: "Channenahalli",
  },

  /** Main address as one line, used for the contact-page map. */
  mapQuery:
    "Survey no.68, Chennanhalli, Site No.6, Magadi Main Rd, Channenahalli, Karnataka 562130",
  mapEmbedHref:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Survey no.68, Chennanhalli, Site No.6, Magadi Main Rd, Channenahalli, Karnataka 562130",
    ) +
    "&output=embed",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Survey no.68, Chennanhalli, Site No.6, Magadi Main Rd, Channenahalli, Karnataka 562130",
    ),

  social: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/stampinglaminations",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@DevStampingLaminations",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/DevStampingLaminations",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/devstampinglaminations/",
    },
  ],
} as const;

// English dictionary. This file is the source of truth for the shape of every
// other locale — `src/i18n/es.ts` is typed against it, so a missing key there
// is a build error rather than a blank spot on the page.
export const en = {
  meta: {
    title: "FAIO — Branding Studio",
    description:
      "FAIO is a branding studio that helps ambitious companies build identities worth remembering — from strategy to execution.",
  },

  langSwitcher: {
    label: "Language",
    en: "English",
    es: "Español",
    enShort: "EN",
    esShort: "ES",
  },

  nav: {
    work: "Work",
    process: "Method",
    services: "Services",
    about: "Studio",
    contact: "Contact",
    cta: "Let's talk",
    menu: "Menu",
    closeMenu: "Close menu",
    ctaShort: "Start",
  },

  hero: {
    eyebrow: "Branding studio — Strategy-first",
    titleLine1: "Without strategy, design",
    titleHighlight: "is decoration.",
    titleLine2: "",
    body: "Without a system, the brand fragments. Without clarity, there is no scalability. We design identities that work as a system: clear rules that keep the brand coherent at every touchpoint, even when another team applies it.",
    ctaPrimary: "Start a project",
    ctaSecondary: "See our work",
    scroll: "Scroll",
  },

  work: {
    eyebrow: "Selected work",
    titleLine1: "Results, not",
    titleLine2: "just aesthetics.",
    note: "Every project starts with a business problem. The visual work comes after we've solved it.",
    viewCase: "View case study →",
  },

  process: {
    eyebrow: "How we work",
    titleLine1: "A process built",
    titleLine2: "to reduce risk.",
    steps: [
      {
        num: "01",
        title: "Discovery",
        desc: "We learn your business, your audience, and what makes you different. Interviews, audits, and research — so we build on truth, not assumptions.",
        duration: "1–2 weeks",
      },
      {
        num: "02",
        title: "Strategy",
        desc: "Before design touches a screen, we define your positioning, brand voice, and visual direction. This is the foundation everything is built on.",
        duration: "1–2 weeks",
      },
      {
        num: "03",
        title: "Design",
        desc: "We build your identity system — logo, typography, color, motion principles, and every touchpoint your audience will encounter.",
        duration: "3–5 weeks",
      },
      {
        num: "04",
        title: "Handoff",
        desc: "Full brand guidelines, file libraries, and implementation support. You leave with everything you need to run the brand — and a team to call when you grow.",
        duration: "1 week",
      },
    ],
    footnote: {
      pre: "Total engagement: typically ",
      strong: "8–12 weeks",
      post: " from kickoff to full handoff.",
    },
  },

  about: {
    since: "Since 2019",
    studio: "FAIO Studio",
    badgeStat: "40+",
    badgeLabel: "brands launched",
    eyebrow: "About the studio",
    titleLine1: "We think before",
    titleLine2: "we draw.",
    paragraphs: [
      "FAIO is a boutique branding studio founded on a single conviction: that design without strategy is decoration. We've built identities for SaaS companies raising Series B, consumer brands launching into new categories, and founders who know exactly who they are — they just need the world to see it too.",
      "We're a small team by design. Every project gets senior attention from day one. No hand-offs to junior designers six weeks in. You talk to the people doing the work.",
      "Our process is rigorous and our opinions are strong. We'll push back when something isn't right — because our job is to protect your brand, not to make you feel comfortable.",
    ],
    stats: [
      { stat: "40+", label: "Brands built" },
      { stat: "8", label: "Industries" },
      { stat: "92%", label: "Client retention" },
    ],
  },

  // Prices are currently hidden site-wide (grep "hidden-prices").
  // These are USD; `es.ts` keeps a separate CLP list. Update both together.
  services: {
    eyebrow: "What we offer",
    titleLine1: "Scoped to what",
    titleLine2: "you actually need.",
    popular: "Most popular",
    quote: "Get a quote →",
    items: [
      {
        title: "Brand Identity",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "From",
        // priceAmount: "$18k",
        desc: "Logo system, typography, color, brand guidelines, and asset library. Everything to build and run a consistent identity.",
        features: ["Logo & lockups", "Color & typography", "Brand guidelines", "Asset library"],
      },
      {
        title: "Brand Strategy",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "From",
        // priceAmount: "$8k",
        desc: "Positioning, messaging framework, and voice guidelines. For companies that need to know who they are before they design anything.",
        features: ["Positioning", "Messaging framework", "Voice & tone", "Competitive audit"],
      },
      {
        title: "Digital Design",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "From",
        // priceAmount: "$22k",
        desc: "Website design, UI systems, and digital brand implementation. Strategy-led and built to convert.",
        features: ["Website design", "UI/component system", "Responsive specs", "Developer handoff"],
      },
      {
        title: "Brand Content",
        // hidden-prices: no price defined yet for this service.
        desc: "Reels, shorts, videos, and video ads built on your identity and voice. Strategy sets what to say; the visual system sets how it looks in every format.",
        features: ["Reels and shorts", "Brand video", "Video ads", "Templates and content guide"],
      },
      /* hidden-sprint: Brand Sprint is parked. Restore this entry, its
         `contact.form.serviceOptions.sprint` option, and switch the services
         grid in Services.astro back to four columns.
      {
        title: "Brand Sprint",
        pricePrefix: "",
        priceAmount: "$4,500",
        desc: "A focused 2-week engagement for early-stage founders. Core positioning + a visual direction to move forward with.",
        features: ["2-week timeline", "Positioning draft", "Visual direction", "1 revision round"],
      },
      */
    ],
    footnote: {
      pre: "Not sure which fits? ",
      link: "Let's talk",
      post: " — we'll scope it together.",
    },
  },

  testimonials: {
    eyebrow: "What clients say",
    titleLine1: "Don't take",
    titleLine2: "our word for it.",
    items: [
      {
        quote:
          "FAIO didn't just design a logo — they figured out what we were actually trying to say, and then built everything around that. It changed how we talk about ourselves internally too.",
        author: "Sara M.",
        role: "Co-founder, Orka",
        initial: "S",
      },
      {
        quote:
          "We'd worked with two other studios before FAIO. The difference was the strategy upfront. By the time we saw design concepts, they already felt inevitable.",
        author: "James R.",
        role: "CMO, Meridian Group",
        initial: "J",
      },
      {
        quote:
          "Fast, sharp, and zero hand-holding needed. They asked the right questions and ran with it. The brand they delivered is better than what I had in my head.",
        author: "Lena K.",
        role: "Founder, Halo",
        initial: "L",
      },
    ],
  },

  contact: {
    eyebrow: "Start a project",
    titleLine1: "Let's build something",
    titleHighlight: "worth remembering.",
    body: "Tell us about your project. We'll respond within 48 hours with a brief assessment and, if it's a good fit, a proposal call.",
    bullets: [
      // hidden-prices: this quoted the Brand Sprint price, so it goes with both.
      // { pre: "Projects start at ", strong: "$4,500", post: "" },
      { pre: "Response within ", strong: "48 hours", post: "" },
      { pre: "Free 30-min discovery call", strong: "", post: "" },
    ],
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      company: "Company",
      companyPlaceholder: "Your company",
      email: "Email",
      emailPlaceholder: "you@company.com",
      service: "Service",
      servicePlaceholder: "What are you looking for?",
      serviceOptions: {
        identity: "Brand Identity",
        strategy: "Brand Strategy",
        digital: "Digital Design",
        content: "Brand Content",
        // hidden-sprint: no Brand Sprint card, so nothing to pick here.
        // sprint: "Brand Sprint",
        unsure: "Not sure yet",
      },
      message: "Brief",
      messagePlaceholder: "Tell us about your brand, your goals, and your timeline...",
      optional: "Optional",
      submit: "Send inquiry →",
      submitting: "Sending…",
      errors: {
        name: "Tell us your name.",
        email: "Enter a valid email address.",
        service: "Pick what you're looking for.",
        message: "A line or two about the project is enough.",
        network: "Something went wrong on our end — try again in a moment.",
      },
      success: {
        title: "Inquiry sent.",
        body: "Thanks — we have it. Expect a reply within 48 hours.",
        again: "Send another",
      },
    },
  },

  footer: {
    tagline: "Branding studio — Strategy-first",
    rights: "All rights reserved.",
  },

  // Case — template (Figma 11:209). Chapter copy is the template's own
  // placeholder until each case has its real content.
  caseStudy: {
    back: "← Back to work",
    chapter: "Chapter",
    ficha: {
      client: "Client",
      sector: "Sector",
      services: "Services",
      year: "Year",
    },
    chapters: {
      contexto: {
        meta: "The starting point",
        title: "Context",
        lead: "The problem, in one sentence the client would recognise as their own.",
        body: [
          "What was wrong with the brand before the project: symptoms, causes and what was at stake.",
          "Close with the diagnosis: the real problem the system comes to solve, which is not always the one the client asked for.",
        ],
      },
      estrategia: {
        meta: "The decisions",
        title: "Strategy",
        decisions: [
          { index: "D.01", title: "Purpose", desc: "Why the brand exists, in one line." },
          { index: "D.02", title: "Positioning", desc: "The place it holds against its alternatives." },
          { index: "D.03", title: "Attributes", desc: "Three or four traits, ordered by hierarchy." },
        ],
        tension:
          "The project's central tension and how it was resolved: what each element of the system carries.",
      },
      identidad: {
        meta: "What you see",
        title: "Identity",
        photos: ["Logo — main version", "Color palette", "Typography"],
      },
      sistema: {
        meta: "What holds it up",
        title: "System",
        photo: "Grid, components and brand markers",
        rules: [
          { index: "R1", title: "Verifiable rule", desc: "A manual rule answerable with yes or no." },
          { index: "R2", title: "Verifiable rule", desc: "What element makes the brand recognisable without the logo." },
          { index: "R3", title: "Verifiable rule", desc: "An incorrect use, shown with the same hierarchy as the correct one." },
        ],
      },
      aplicacion: {
        meta: "Where it lives",
        title: "Application",
        photos: ["Website", "Social media", "Print / space"],
        wide: "Audiovisual piece — frame",
      },
      resultado: {
        meta: "What changed",
        title: "Result",
        metrics: [
          { value: "00", label: "Metric to confirm" },
          { value: "00", label: "Metric to confirm" },
          { value: "00", label: "Metric to confirm" },
        ],
        quote: "“Client quote: what the brand can do today that it couldn't before.”",
        author: "Name, role — Company",
      },
    },
    next: {
      label: "Next case",
      cta: "See case",
    },
  },
  // Landing — Brutalismo urbano (Figma "Landing — FAIO", node 10:67).
  landing: {
    brand: { line1: "Creative studio", line2: "Santiago, CL" },
    hero: {
      metaLeft: "FAIO — Creative studio",
      metaRight: "(SCL)",
      photo: "B/W photo — studio / team",
      photoAlt: "The team, backlit, reviewing prints laid out on a table against a concrete wall",
      quote: "Without strategy, design is decoration.",
      whatWeDo: "(What we do)",
      location: "Santiago, CL",
      services: [
        { name: "1. Strategy", items: ["Diagnosis", "Purpose", "Positioning"] },
        { name: "2. Identity", items: ["Logotype", "Color", "Typography"] },
        { name: "3. System", items: ["Rules", "Components", "Implementation"] },
      ],
      body: "We don't design isolated pieces. We design brand systems that hold up in real use.",
      ctaPrimary: "See projects",
      ctaSecondary: "Let's talk",
    },
    marquee: ["Strategy", "Identity", "System", "Implementation"],
    work: {
      label: "Portfolio",
      meta: "{n} cases",
      title: "Selected work",
    },
    method: {
      label: "Method",
      meta: "5 steps",
      title: "From strategy to execution",
      steps: [
        { title: "Context and diagnosis", desc: "We understand the business, the audience and the real problem before opening Figma." },
        { title: "Strategic definition", desc: "Purpose, positioning, archetype and attributes: the decisions that hold everything else up." },
        { title: "Visual identity", desc: "Logotype, color and typography derived from strategy, not from taste." },
        { title: "Visual system and rules", desc: "Components and verifiable rules, so the brand doesn't depend on who applies it." },
        { title: "Implementation", desc: "Digital or audiovisual: we take the system to the places where the brand lives." },
      ],
    },
    philosophy: {
      tag: "Philosophy",
      meta: "Our mentality",
      title: ["Mistakes", "build", "too."],
      body: "Getting it wrong is part of the method: fall, learn and correct. It's through error that we move toward the solution.",
    },
    deliverables: {
      label: "What we deliver",
      meta: "6 deliverables",
      title: "What you get",
      items: [
        { title: "Brand strategy", desc: "A document covering purpose, positioning, archetype and attributes." },
        { title: "Visual identity", desc: "Logotype, palette, typography and graphic resources." },
        { title: "Guidelines and system", desc: "Verifiable rules, components and ready-to-use templates." },
        { title: "Website", desc: "Design and build on the same token system." },
        { title: "Audiovisual", desc: "Pre- and post-production: script, editing and motion." },
        { title: "Social media", desc: "Template kit and content guidelines." },
      ],
    },
    studio: {
      label: "Studio",
      meta: "Santiago, CL",
      title: "Creative studio in Santiago",
      photo: "B/W photo — brutalist architecture / Santiago, high contrast",
      photoAlt: "Santiago apartment towers behind power lines, with the snow-capped Andes in the background",
      body: "We work with tech startups, education projects, fintech and healthtech, cultural events and brands on their way to professionalizing.",
      disciplines: ["Visual brand identity", "Audiovisual pre and post production", "Social media"],
      cta: "Meet the studio",
      clients: "Brands we work with",
    },
    contact: {
      meta: "(Contact)",
      site: "faio.cl",
      title: "Let's talk.",
      body: "Tell us what stage your brand is at and what it needs to solve.",
      cta: "Write to FAIO",
      close: "Close",
    },
    footer: {
      nav: "Navigation",
      contact: "Contact",
      social: "Social",
      city: "Santiago, Chile",
      studio: "FAIO — Creative studio",
      tagline: "Systems, not pieces.",
    },
  },
};

export type Dictionary = typeof en;

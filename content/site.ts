// ---------------------------------------------------------------------------
// Central content source for Gee's Fitness. Every page/section pulls copy
// and data from here — this is the ONLY file that should need editing to
// update text across the site.
//
// NOTE ON GAPS: a few sections below (pricing, testimonials, credentials,
// achievements, precise stats) intentionally use honest placeholder framing
// instead of invented numbers/quotes, because this is a real business —
// see the message accompanying this file for exactly what's needed to
// replace each one.
// ---------------------------------------------------------------------------

export const site = {
  name: "Coach WallyG",
  legalName: "Waliu Oluwagbenga Ashaye",
  brand: "Gee's Fitness",
  shortBrand: "GEE'S FITNESS",
  tagline: "Your Goal, Our Expertise",
  url: "https://geesfitness.com",
  location: {
    city: "Sagamu",
    state: "Ogun State",
    full: "Sagamu, Ogun State",
    studio: "27, Mosalasi Street, Sano, Sagamu, Ogun State",
  },
  contact: {
    email: "Wallygbaba@gmail.com",
    phone: "+2349060848319",
    phoneDisplay: "+234 906 084 8319",
    // ASSUMPTION: same as the phone number above since no separate WhatsApp
    // number was given. Swap this if WhatsApp is on a different line.
    whatsapp: "+2349060848319",
  },
  social: {
    instagram: "https://instagram.com/wally_g97",
    tiktok: "https://tiktok.com/@wallygbaba",
    linkedin: "https://linkedin.com/in/ashaye-waliu",
  },
  hours: [{ day: "Every day", time: "7:00 AM – 10:00 PM" }],
} as const;

export const nav = {
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/programs" },
    { label: "Contact", href: "/contact" },
  ],
  homeAnchors: [
    { label: "Why Us", href: "/#why-choose-me" },
    { label: "Services", href: "/#programs" },
    { label: "Pricing", href: "/#pricing" },
  ],
  cta: { label: "Book a Session", href: "/contact" },
};

export const hero = {
  eyebrow: "Sagamu, Ogun State",
  headline: ["Stronger Starts Here.", "Earn Your Body."],
  subheadline: "Your coach in your corner, training you as unique as you are.",
  primaryCta: { label: "Book Free Consultation", href: "/contact" },
  secondaryCta: { label: "View Services", href: "/programs" },
  badges: [
    { value: 2018, suffix: "", label: "Training Since" },
    { value: 2, suffix: "", label: "Physical & Virtual Coaching" },
    { value: 6, suffix: "", label: "Core Services Offered" },
  ],
  image: {
    src: "/images/real/coach-back-1.jpg",
    alt: "Coach WallyG at Gee's Fitness gym in Sagamu",
  },
};

export const about = {
  eyebrow: "About Coach WallyG",
  heading: "Fit For Life Starts With One Decision",
  bioShort:
    "Coach WallyG — born Waliu Oluwagbenga Ashaye — started out simply wanting to get fit. Along the way he fell in love with fitness itself, and with helping others reach their goals. Today, Gee's Fitness exists to make quality training, equipment, and gym setup accessible to everyone in Sagamu and beyond.",
  bioLong:
    "Coach WallyG has been into fitness since 2018. What began as a personal goal to get in shape turned into a genuine passion — and eventually, a mission. Realizing how much he loved helping people reach their own fitness goals, he built Gee's Fitness around one idea: everyone deserves access to quality physical and health fitness, not just people who already know their way around a gym. That's why Gee's Fitness goes beyond personal training. Alongside physical and virtual coaching, the team also teaches beginners boxing, sells quality gym equipment, and helps clients set up everything from a home gym to a full commercial fitness centre. Whether someone is starting their very first workout or building an entire gym from scratch, the goal is the same: make it easy to get fit, and make sure no one who wants to start is left without a way in.",
  mission:
    "To make quality physical and health fitness accessible to every individual — no matter where they're starting from.",
  vision:
    "To be the fitness partner people turn to for everything from their first workout to their fully equipped home or commercial gym.",
  values: [
    {
      title: "Fitness For Everyone",
      description:
        "Encouraging people who need fitness but don't know how to start, and bringing them everything they need to get going.",
    },
    {
      title: "Trained As Unique As You Are",
      description:
        "Personalized coaching rather than one-size-fits-all programs — physical or virtual.",
    },
    {
      title: "More Than Training",
      description:
        "From coaching to equipment to full gym setup, Gee's Fitness covers the whole journey, not just the workout.",
    },
  ],
  timeline: [
    {
      year: "2018",
      title: "The Fitness Journey Begins",
      description: "Coach WallyG starts his own fitness journey — and falls in love with the process.",
    },
    {
      year: "Today",
      title: "Gee's Fitness, Sagamu",
      description: "Now offering physical and virtual coaching, beginners boxing, equipment sales, and full gym setup services.",
    },
  ],
  image: {
    src: "/images/real/coach-about.jpg",
    alt: "Coach WallyG at Gee's Fitness gym in Sagamu",
  },
};

// Capability markers — standing in for formal certifications until real
// ones are provided (see accompanying message).
export const credentials = [
  { name: "Physical Training", issuer: "In-person coaching, Sagamu" },
  { name: "Virtual Coaching", issuer: "Remote training, anywhere" },
  { name: "Beginners Boxing", issuer: "Beginner-friendly instruction" },
  { name: "Gym Setup Specialist", issuer: "Home & commercial installations" },
];

export const expertiseTags = [
  "Physical Personal Training",
  "Virtual/Online Coaching",
  "Beginners Boxing",
  "Gym Equipment Sales",
  "Home Gym Setup",
  "Commercial Gym Setup",
];

export const whyChooseMe = [
  {
    title: "All-In-One Fitness Partner",
    description: "Training, equipment, and gym setup — under one roof, instead of piecing it together yourself.",
    icon: "BadgeCheck",
  },
  {
    title: "Physical & Virtual Coaching",
    description: "Train in person at Gee's Fitness in Sagamu, or anywhere in the world through virtual coaching.",
    icon: "MessageCircle",
  },
  {
    title: "Beginner-Friendly, Always",
    description: "Built for people who want to get fit but don't know where to start — no judgment, no confusion.",
    icon: "Apple",
  },
  {
    title: "Training You As Unique As You Are",
    description: "Personalized coaching instead of a generic program handed to everyone.",
    icon: "SlidersHorizontal",
  },
  {
    title: "Quality Equipment, Sourced Right",
    description: "We sell the same quality gym equipment we use and trust ourselves.",
    icon: "ShieldCheck",
  },
  {
    title: "Full Gym Setup Service",
    description: "From a single home gym corner to a complete commercial fitness centre, built from the ground up.",
    icon: "CalendarCheck",
  },
  {
    title: "Passionate, Hands-On Coaching",
    description: "Started as a personal fitness journey — that same passion now goes into every client.",
    icon: "FlaskConical",
  },
  {
    title: "Results Only, No Empty Promises",
    description: "Straightforward coaching focused on results — push past limits, earn your body.",
    icon: "LineChart",
  },
];

export const programs = [
  {
    slug: "physical-training",
    title: "Physical Personal Training",
    shortDescription: "One-on-one, in-person training at Gee's Fitness in Sagamu.",
    description:
      "Hands-on personal training at our Sagamu location, built around your goals and current fitness level — not a generic class everyone follows the same way.",
    benefits: ["Personalized in-person coaching", "Direct form correction and feedback", "Training built around your goals"],
    image: { src: "/images/real/gallery-training-1.jpg", alt: "Physical training session at Gee's Fitness" },
  },
  {
    slug: "virtual-coaching",
    title: "Virtual/Online Coaching",
    shortDescription: "Competent fitness coaching from anywhere, fully remote.",
    description:
      "The same attentive coaching as our in-person clients get, delivered virtually — for anyone who wants real guidance without needing to be in Sagamu.",
    benefits: ["Train from anywhere", "Regular check-ins with Coach WallyG", "Programming adapted to your equipment"],
    image: { src: "https://images.unsplash.com/photo-1758599879065-46fd59235166?auto=format&fit=crop&w=1200&q=80", alt: "Recording a workout session for remote coaching" },
  },
  {
    slug: "beginners-boxing",
    title: "Beginners Boxing",
    shortDescription: "Boxing training designed for people brand new to the sport.",
    description:
      "Learn boxing fundamentals in a welcoming, beginner-first environment — no prior experience needed, just a willingness to start.",
    benefits: ["No experience necessary", "Fundamentals-first coaching", "A fun, high-energy way to train"],
    image: { src: "https://images.unsplash.com/photo-1731955138970-fc88fd48b80f?auto=format&fit=crop&w=1200&q=80", alt: "Boxing training session" },
  },
  {
    slug: "equipment-sales",
    title: "Gym Equipment Sales",
    shortDescription: "Quality gym equipment, sourced and sold directly.",
    description:
      "From dumbbells and plates to full machines, we sell the same quality equipment we use in our own facility — reach out for current stock and pricing.",
    benefits: ["Quality-checked equipment", "Guidance on what actually fits your space", "Direct from a team that uses it daily"],
    image: { src: "/images/real/equip-dumbbell-rack.jpg", alt: "Rack of dumbbells and weight plates" },
  },
  {
    slug: "home-gym-setup",
    title: "Home Gym Setup",
    shortDescription: "We help you build a real home gym, not just buy equipment.",
    description:
      "From picking the right equipment for your space and goals to full installation, we help you set up a home gym you'll actually use.",
    benefits: ["Space and equipment planning", "Full installation support", "Equipment matched to your goals"],
    image: { src: "/images/real/equip-preacher-bench.jpg", alt: "Home gym bench and equipment setup" },
  },
  {
    slug: "commercial-gym-setup",
    title: "Commercial Gym Setup",
    shortDescription: "Full commercial fitness centre design and setup.",
    description:
      "From layout to equipment to finishing touches, we help set up standard, beautiful commercial gyms and fitness training centres.",
    benefits: ["Full facility layout & design input", "Commercial-grade equipment sourcing", "End-to-end setup support"],
    image: { src: "/images/real/equip-gym-floor-wide.jpg", alt: "Full commercial gym floor setup" },
  },
];

export const philosophy = {
  eyebrow: "Our Approach",
  heading: "Your Goal, Our Expertise",
  intro: "Three ideas run through everything Gee's Fitness does, from a first session to a full gym build-out.",
  pillars: [
    {
      title: "Train As Unique As You Are",
      description: "No generic programs — coaching adapts to your body, your goals, and your starting point.",
      icon: "SlidersHorizontal",
    },
    {
      title: "Results Only",
      description: "No empty promises — just consistent work and honest coaching toward real progress.",
      icon: "TrendingUp",
    },
    {
      title: "Fit For Life",
      description: "The goal isn't a quick fix — it's building fitness into a life you can sustain.",
      icon: "BatteryCharging",
    },
  ],
};

// NOTE: no fabricated stats or client stories here — see accompanying
// message for what real numbers/quotes would go here once available.
export const results = {
  eyebrow: "What We Offer",
  heading: "Everything you need to get fit",
  stats: [
    { value: 2018, suffix: "", label: "Est." },
    { value: 6, suffix: "", label: "Core Services" },
    { value: 2, suffix: "", label: "Training Formats" },
    { value: 1, suffix: "", label: "Sagamu Location" },
  ],
  image: {
    src: "/images/real/coach-flex-1.jpg",
    alt: "Training session at Gee's Fitness",
  },
};

export const pricing = [
  {
    name: "Training Plans",
    description: "Physical or virtual coaching, tailored to your goals and schedule.",
    features: [
      "One-on-one physical training in Sagamu",
      "Virtual coaching available anywhere",
      "Beginners boxing available",
      "Personalized to your fitness level",
    ],
    highlighted: true,
    cta: "Book Free Consultation",
  },
  {
    name: "Equipment",
    description: "Quality gym equipment, sold direct.",
    features: [
      "Dumbbells, plates, and free weights",
      "Benches and machines",
      "Guidance on what fits your space",
      "Pricing depends on order",
    ],
    highlighted: false,
    cta: "Ask About Equipment",
  },
  {
    name: "Gym Setup",
    description: "Home or commercial gym design and installation.",
    features: [
      "Home gym setup",
      "Commercial gym & training centre setup",
      "Full layout and equipment planning",
      "Scoped and quoted per project",
    ],
    highlighted: false,
    cta: "Request a Quote",
  },
];

export const gallery = [
  { src: "/images/real/equip-dumbbell-rack.jpg", alt: "Dumbbells and weight plates lined up", category: "Equipment" },
  { src: "/images/real/equip-preacher-bench.jpg", alt: "Preacher curl and flat bench station", category: "Equipment" },
  { src: "/images/real/equip-leg-extension.jpg", alt: "Leg extension machine", category: "Equipment" },
  { src: "/images/real/equip-treadmills.jpg", alt: "Treadmills and elliptical machine", category: "Equipment" },
  { src: "/images/real/equip-gym-floor-wide.jpg", alt: "Wide view of the gym floor", category: "Facility" },
  { src: "/images/real/gallery-training-1.jpg", alt: "Training session in progress", category: "Training" },
  { src: "/images/real/gallery-clients-1.jpg", alt: "Clients training together", category: "Community" },
  { src: "/images/real/gallery-clients-2.jpg", alt: "Coach and client after a session", category: "Community" },
  { src: "/images/real/gallery-clients-3.jpg", alt: "Group training with dumbbells", category: "Community" },
  { src: "/images/real/gallery-floor-1.jpg", alt: "Clients training on the gym floor", category: "Training" },
  { src: "/images/real/gallery-group.jpg", alt: "Group session at Gee's Fitness", category: "Community" },
] as const;

export const faq = [
  {
    question: "Do you offer both in-person and virtual training?",
    answer: "Yes — train in person at our Sagamu location, or work with Coach WallyG virtually from anywhere.",
  },
  {
    question: "Do I need my own equipment or a gym membership?",
    answer: "No. We can train you at our facility, help you set up a home gym, or work with whatever equipment you already have.",
  },
  {
    question: "Can you help me set up a home gym?",
    answer: "Yes — we help plan the space, choose the right equipment, and handle installation so you end up with a home gym you'll actually use.",
  },
  {
    question: "Do you train complete beginners?",
    answer: "Absolutely — Gee's Fitness is built for people who want to get fit but don't know where to start, including beginners boxing.",
  },
  {
    question: "How do I get pricing for equipment or a gym setup project?",
    answer: "Reach out through the contact form or WhatsApp with what you're looking for, and we'll follow up with options and pricing.",
  },
  {
    question: "How do I get started with training?",
    answer: "Book a free consultation and we'll talk through your goals, schedule, and whether physical or virtual coaching fits best.",
  },
];

export const blogPreview = [
  {
    title: "Why Most 'Fat Loss' Programs Fail Busy Professionals",
    category: "Healthy Habits",
    excerpt: "The problem usually isn't motivation — it's a plan that only works if your calendar cooperates.",
    slug: "fat-loss-busy-professionals",
  },
  {
    title: "The Only 5 Lifts You Actually Need to Get Stronger",
    category: "Workout Tips",
    excerpt: "A look at the compound movements that do most of the work — and why more exercises isn't more progress.",
    slug: "five-lifts-you-need",
  },
  {
    title: "Macros Explained Without the Spreadsheet Headache",
    category: "Nutrition",
    excerpt: "A practical breakdown of protein, carbs, and fat targets that doesn't require an advanced math degree.",
    slug: "macros-explained-simply",
  },
];

export const contactInfo = {
  eyebrow: "Get In Touch",
  heading: "Start with a free consultation",
  description:
    "Tell us a bit about your goals — training, equipment, or a gym setup project — and we'll follow up to help you get started.",
  goalOptions: [
    "Physical Training",
    "Virtual Coaching",
    "Beginners Boxing",
    "Equipment Purchase",
    "Home Gym Setup",
    "Commercial Gym Setup",
    "Not sure yet",
  ],
  scheduleOptions: ["Mornings", "Afternoons", "Evenings", "Flexible"],
  map: {
    embedSrc:
      "https://www.google.com/maps?q=27+Mosalasi+Street+Sagamu+Ogun+State+Nigeria&output=embed",
  },
};

export const footer = {
  brandStatement: "Your goal, our expertise. Training, equipment, and gym setup — all in one place.",
  quickLinks: nav.links,
  programLinks: programs.map((p) => ({ label: p.title, href: `/programs#${p.slug}` })),
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  closingCta: "FIT FOR LIFE — your first consultation is free.",
};

export const siteMetadataDefaults = {
  title: "Gee's Fitness | Coach WallyG — Sagamu, Ogun State",
  description:
    "Physical and virtual personal training, beginners boxing, quality gym equipment, and full home or commercial gym setup with Coach WallyG in Sagamu, Ogun State.",
  keywords: [
    "personal trainer Sagamu",
    "gym equipment Ogun State",
    "home gym setup Nigeria",
    "commercial gym setup",
    "online fitness coaching Nigeria",
  ],
};

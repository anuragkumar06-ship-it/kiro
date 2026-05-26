/**
 * Single source of truth for marketing content used across pages.
 * Update copy here and it propagates everywhere.
 */

export type Plan = {
  id: "essential" | "standard" | "nri";
  name: string;
  tagline: string;
  priceINR: number;
  priceLabel: string;
  /** Display price for NRI in USD as well */
  priceUSD?: number;
  buyer: string;
  features: string[];
  highlights: string[];
  recommended?: boolean;
  cta: { label: string; href: string };
};

export const plans: Plan[] = [
  {
    id: "essential",
    name: "Essential",
    tagline: "The basics, done well.",
    priceINR: 4000,
    priceLabel: "/month",
    buyer: "For value-seekers; most upgrade within 6 months",
    features: [
      "2 home visits per month",
      "Doctor appointment coordination",
      "Monthly written report (digital)",
      "WhatsApp group with Care Manager",
      "Medicine refill reminders",
      "Verified neighbourhood emergency contact",
    ],
    highlights: ["2 visits/mo", "Monthly report"],
    cta: { label: "Choose Essential", href: "/get-started?plan=essential" },
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Our core plan — what most families pick.",
    priceINR: 5500,
    priceLabel: "/month",
    buyer: "For mid-level professionals (₹12–25L CTC) who want full coverage",
    features: [
      "4 home visits per month (one per week)",
      "Dedicated Care Manager — same face every time",
      "24×7 emergency response (under 60 minutes)",
      "Weekly digital report with photos",
      "Doctor appointment booking + accompaniment",
      "Medicine procurement & monthly audit",
      "Festive celebrations & birthday visits",
      "Neighbour & security guard liaison network",
    ],
    highlights: ["4 visits/mo", "24×7 response", "Weekly report"],
    recommended: true,
    cta: { label: "Choose Standard", href: "/get-started?plan=standard" },
  },
  {
    id: "nri",
    name: "NRI / Premium",
    tagline: "For when 12,000 km feels too far.",
    priceINR: 10000,
    priceLabel: "/month",
    priceUSD: 149,
    buyer: "For Indian families abroad — pay in USD, GBP, AUD or CAD",
    features: [
      "Everything in Standard, plus —",
      "6 home visits per month",
      "Senior Care Manager (5+ years experience)",
      "Time-zone-friendly weekly video calls",
      "Hand-curated quarterly gift hampers",
      "Annual ‘Year in Review’ keepsake booklet",
      "Priority specialist booking (cardio, neuro, ortho)",
      "Travel coordination when you visit India",
      "Dedicated NRI relationship manager",
    ],
    highlights: ["6 visits/mo", "USD pricing", "Senior CM"],
    cta: { label: "Choose Premium", href: "/get-started?plan=nri" },
  },
];

export type City = {
  name: string;
  state: string;
  status: "Live" | "Launching" | "Soon";
  blurb: string;
};

export const cities: City[] = [
  { name: "Patna", state: "Bihar", status: "Live", blurb: "Our beachhead. Boring Road to Kankarbagh covered." },
  { name: "Lucknow", state: "Uttar Pradesh", status: "Live", blurb: "From Hazratganj to Gomti Nagar — eight CMs strong." },
  { name: "Varanasi", state: "Uttar Pradesh", status: "Live", blurb: "Ghats, galis, and a CM who knows them all." },
  { name: "Bhopal", state: "Madhya Pradesh", status: "Launching", blurb: "Onboarding our first cohort of CMs this quarter." },
  { name: "Indore", state: "Madhya Pradesh", status: "Launching", blurb: "Founding families now being signed up." },
  { name: "Kanpur", state: "Uttar Pradesh", status: "Soon", blurb: "Hiring city manager. Join the waitlist for early access." },
  { name: "Jaipur", state: "Rajasthan", status: "Soon", blurb: "Pink City — coming end of next year." },
];

export type Service = {
  icon: string; // lucide name
  title: string;
  body: string;
};

export const services: Service[] = [
  {
    icon: "Home",
    title: "Weekly home visits",
    body: "Up to four visits a month from the same Care Manager. Tea, conversation, a check on the home, the medicines, and how Mausi&apos;s health really is.",
  },
  {
    icon: "Stethoscope",
    title: "Doctor appointments",
    body: "Booking, accompaniment, prescription decoding, follow-ups. We sit through the consultation so nothing is missed.",
  },
  {
    icon: "Pill",
    title: "Medicine management",
    body: "Refills before they run out. A monthly audit. Coordinated delivery from local pharmacies. Photographed pill organisers each visit.",
  },
  {
    icon: "Siren",
    title: "Emergency response",
    body: "On-ground in under 60 minutes. A 3-tier escalation: CM → City Manager → Hospital + family. Documented, calm, fast.",
  },
  {
    icon: "FileText",
    title: "Weekly reports",
    body: "Photos, vitals, mood, what was discussed, what is pending. Sent every Saturday — so Sunday calls are richer, not anxious.",
  },
  {
    icon: "Gift",
    title: "Festive & birthday visits",
    body: "Diwali sweets, a Holi tilak, a birthday cake. Small gestures, made personal — because no parent should celebrate alone.",
  },
  {
    icon: "Users",
    title: "Neighbour network",
    body: "We map and meet the neighbours, the security guard, the kirana store. A village around your parent — even in the city.",
  },
  {
    icon: "Phone",
    title: "Family WhatsApp group",
    body: "You, your siblings, the Care Manager. Updates, photos, questions answered the same day. Your parents are not on it.",
  },
];

export type FAQ = { q: string; a: string };

export const faqs: { category: string; items: FAQ[] }[] = [
  {
    category: "The basics",
    items: [
      {
        q: "What is a Care Manager exactly?",
        a: "A Care Manager (CM) is a trained, full-time Sukoon employee who lives in your parents&apos; city. They are not a nurse and not a domestic helper — think of them as a deeply trusted, neighbourly friend who happens to be skilled at coordinating health, errands and emergencies.",
      },
      {
        q: "Will my parents have the same Care Manager every time?",
        a: "Yes. Continuity is the entire point. Each CM is dedicated to up to twelve families. Your parents will see the same face every visit, build a relationship over months, and never have to re-explain who they are or what hurts.",
      },
      {
        q: "Are your Care Managers verified?",
        a: "Every CM is police-verified, reference-checked, trained for two weeks at our academy in Patna, and re-certified every six months. We share their full profile — including their family, hometown, and an introduction video — before any visit.",
      },
      {
        q: "How quickly do you respond to an emergency?",
        a: "Our promise is on-ground in under 60 minutes. Our crisis playbook escalates from CM (0 min) to City Manager (30 min) to Hospital + family (60 min). Every step is documented and shared with you in real time.",
      },
    ],
  },
  {
    category: "For NRIs",
    items: [
      {
        q: "Can I pay in USD/GBP/AUD?",
        a: "Yes. The NRI plan is billed in your local currency at $149 / £119 / A$199 / C$199 per month. We invoice from a Singapore entity for tax simplicity.",
      },
      {
        q: "How do you handle the time zone?",
        a: "Your weekly video update with the CM is scheduled for your timezone — typically a Saturday morning IST / Friday evening US-East. Reports are sent in your inbox by Friday end-of-day local time.",
      },
      {
        q: "What if there&apos;s a hospitalisation when I&apos;m abroad?",
        a: "Our City Manager takes over coordination on the ground — admission, deposits, doctor briefings, attendant. We video-call you into rounds. Most families say this is the single biggest reason they sleep at night.",
      },
    ],
  },
  {
    category: "Pricing & subscriptions",
    items: [
      {
        q: "Is there a contract or lock-in?",
        a: "No. Subscriptions are month-to-month and you can cancel any time. Annual pre-pay gets you 10% off and a free Year in Review booklet.",
      },
      {
        q: "What does the price actually include?",
        a: "All visits, coordination, reporting, emergency response, festive gifts (small budget), travel within the city, and CM time. It does not include the cost of medicines, doctor consultation fees or hospital bills — those go directly on your card with our partner network.",
      },
      {
        q: "Can I add a sibling or co-payer?",
        a: "Yes. You can split the bill across siblings on our app, and add multiple parent profiles under one family account at no extra cost (until you have a second household to visit).",
      },
    ],
  },
];

/**
 * All site copy lives here. Edit this file only.
 * Optional links (demo, docs, github) are hidden when omitted.
 */

export interface CaseStudyLinks {
  demo?: string; // Live Demo URL
  docs?: string; // Swagger / API docs URL
  github?: string; // GitHub URL
}

export interface CaseStudy {
  id: string;
  featured?: boolean;
  context?: string;
  title: string;
  summary: string;
  highlights?: string[];
  problem: string;
  architecture: string;
  stack: string[];
  tradeoff?: string;
  links: CaseStudyLinks;
}

export interface Role {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface OffScreenPhoto {
  src: string;
  alt: string;
}

export interface Portfolio {
  name: string;
  role: string;
  summary: string;
  coreStack: string[];
  availability: { timezone: string; note: string };
  links: { github: string; linkedin: string; resume: string; email: string };
  caseStudies: CaseStudy[]; // keep to 3–4
  experience: Role[];
  offScreen: OffScreenPhoto[];
}

export const portfolio: Portfolio = {
  name: "David Chukwuebuka Achibiri",
  role: "Full-stack and AI systems engineer",
  summary:
    "I ship production software in Python, TypeScript and React, with a focus on real-time data pipelines, observability and constrained LLM workflows.",
  coreStack: [
    "Python",
    "TypeScript",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "PostgreSQL",
    "OpenTelemetry",
    "Docker",
    "AWS",
  ],
  availability: {
    timezone: "UTC+2 (Kigali, Rwanda)",
    note: "Remote. Overlaps well with Europe and Africa working hours.",
  },
  links: {
    github: "https://github.com/david-ac1",
    linkedin: "https://www.linkedin.com/in/davidachibiri1/",
    resume: "/resume.pdf", // file lives in /public
    email: "davidachibiri8@gmail.com",
  },

  caseStudies: [
    {
      id: "venue-ingestion",
      featured: true,
      context: "Venue Manager A/S | Software Engineer, Systems & Integration | Denmark (Remote)",
      title: "Unified venue data pipeline",
      summary:
        "A shared real-time platform for consistent operational data during live events.",
      highlights: [
        "Unified POS, ticketing, access control, and web/mobile data.",
        "Cut latency during live-event spikes with composite indexes and smaller payloads.",
      ],
      problem:
        "POS, ticketing, access control and web/mobile clients each reported their own version of the truth, and data drifted under peak event load.",
      architecture:
        "One ingestion layer normalizes all four streams into a single real-time platform. PostgreSQL queries use composite indexes, and transport payloads were slimmed down.",
      stack: ["Python", "PostgreSQL", "REST", "React", "Docker"],
      tradeoff:
        "A shared schema gives up some source-specific detail in return for consistent data and lower latency during event spikes.",
      links: {
        // Employer work: add a write-up link if you can share one.
      },
    },
    {
      id: "sans-capote",
      title: "Sans Capote",
      summary:
        "An anonymous, voice-first sexual-health guide for African contexts, built for the ElevenLabs Challenge.",
      highlights: [
        "Voice assessment provides personalized PEP/PrEP guidance in under five minutes.",
        "Discover 40+ verified services across six African countries and share details by SMS.",
        "Phrase caching, retry backoff, and text fallback keep guidance usable when speech APIs or connections are unreliable.",
      ],
      problem:
        "Stigma, privacy concerns, low literacy, and unreliable internet can keep young people from sexual-health information and timely care.",
      architecture:
        "A Next.js app combines Gemini conversations, ElevenLabs text-to-speech, and browser speech recognition. Mapbox and Google Places support clinic discovery; Supabase stores anonymous community ratings; Africa's Talking sends SMS. Phrase caching, retry backoff, and text fallback support access when connections are unreliable.",
      stack: [
        "Next.js",
        "TypeScript",
        "Gemini",
        "ElevenLabs",
        "Supabase",
        "Mapbox",
        "Africa's Talking",
      ],
      tradeoff:
        "Voice interaction improves privacy and accessibility, but relies on external AI and speech services; phrase caching, retry backoff, and text fallback help keep guidance available when services or connections are unreliable.",
      links: {
        demo: "https://sans-capote.vercel.app",
        github: "https://github.com/david-ac1/Sans-Capote",
      },
    },
    {
      id: "xeniapay",
      title: "XeniaPay",
      summary:
        "A full-stack banking and transfer prototype using Plaid and Dwolla sandboxes to connect accounts, track transactions, and model transfers.",
      highlights: [
        "Connect multiple bank accounts and view balances in one place with Plaid.",
        "Review transactions and send transfers through Dwolla.",
        "Authenticate users and manage financial data with Appwrite.",
      ],
      problem:
        "Banking activity is split across institutions, making it harder to get a consolidated view of balances, spending, and transfers.",
      architecture:
        "A Next.js App Router application uses Appwrite for authentication, sessions, and data storage, Plaid for bank connections and transaction data, and Dwolla for transfers. TypeScript, React Hook Form, and Zod support validated user workflows.",
      stack: [
        "Next.js",
        "TypeScript",
        "Appwrite",
        "Plaid",
        "Dwolla",
        "Tailwind CSS",
        "React Hook Form",
        "Zod",
      ],
      links: {
        github: "https://github.com/david-ac1/XENIAPAY",
      },
    },
    {
      id: "heka",
      title: "HEKA",
      summary:
        "A NestJS and Express API for hackathon events, backed by PostgreSQL with Prisma and Better Auth.",
      highlights: [
        "Session-authenticated hackathon API with ADMIN and PARTICIPANT roles.",
        "PostgreSQL persistence through Prisma migrations and Better Auth sessions.",
        "Optional Arcjet protection with a consistent { statusCode, message, data } response envelope.",
      ],
      problem:
        "Hackathon events need a secure backend for managing events and participants, but write access and joining cannot be open to everyone.",
      architecture:
        "A NestJS and Express app exposes REST routes under /hackathon. Signed-in users can read events, creating, updating, and deleting require the ADMIN role, and joining requires PARTICIPANT. Better Auth manages sessions, Prisma and PostgreSQL handle persistence through migrations, and Arcjet adds optional protection.",
      stack: [
        "NestJS",
        "Express",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Better Auth",
        "Arcjet",
      ],
      tradeoff:
        "Arcjet protection is optional and defaults to DRY_RUN, so operators can observe traffic before enforcing rules; without an Arcjet key, protection stays disabled.",
      links: {
        github: "https://github.com/david-ac1/HEKA",
      },
    },
    {
      id: "biotik",
      title: "Biotik",
      summary: "Winner, SDG Design Challenge 2026. Health data and antimicrobial resistance tooling.",
      problem:
        "Antimicrobial resistance data is scattered locally, which makes stewardship decisions slow and poorly informed.",
      architecture:
        "A React interface captures and reviews localized health records as structured PostgreSQL data, with TypeScript workflows supporting consistent collection of antimicrobial resistance indicators. The structure keeps local observations organized for tracking and comparison.",
      stack: ["TypeScript", "React", "PostgreSQL"],
      tradeoff:
        "Organizing collection around local context preserves the detail needed to track antimicrobial resistance patterns, while structured records keep observations consistent enough to compare.",
      links: {
        // demo: "https://...",
        // github: "https://github.com/david-ac1/...",
      },
    },
    {
      id: "lendloop",
      title: "LendLoop",
      summary:
        "A neighborhood tool-lending board for listing tools, requesting loans, and managing approvals and returns.",
      highlights: [
        "Manage date-bounded loan requests through approval and return.",
        "Send signed request notifications and schedule overdue reminders with n8n.",
      ],
      problem:
        "Neighbors need a straightforward way to share tools while keeping loan dates, approvals, and returns organized.",
      architecture:
        "A Next.js App Router application uses Clerk authentication and Convex queries, mutations, actions, and HTTP routes to manage application data and enforce access rules. n8n handles signed request notifications and scheduled overdue reminders.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Clerk",
        "Convex",
        "n8n",
      ],
      links: {
        demo: "/LendLoop-demo.mp4",
        github: "https://github.com/david-ac1/LendLoop",
      },
    },
  ],

  experience: [
    {
      company: "Venue Manager A/S",
      title: "Software Engineer, Systems & Integration",
      location: "Denmark (Remote)",
      start: "Jan 2026",
      end: "Jun 2026",
      highlights: [
        "Built ingestion pipelines joining POS, ticketing, access control and web/mobile into one real-time platform.",
        "Cut latency during live event spikes with composite indexing and smaller payloads.",
      ],
    },
    {
      company: "MSME Labs Ltd",
      title: "Software Engineer, Systems & Reliability",
      location: "Remote",
      start: "May 2024",
      end: "Aug 2025",
      highlights: [
        "Maintained full-stack production code at 99.9% uptime.",
        "Standardized OpenTelemetry distributed tracing across core services to trace slow requests and regressions without manual log digging.",
      ],
    },
    {
      company: "Weki Works Creative Labs",
      title: "Software Engineer (Intern, Jun - Aug 2022; Contract, Jun - Aug 2023)",
      location: "Abuja, Nigeria",
      start: "Jun 2022",
      end: "Aug 2023",
      highlights: [
        "Designed low-latency transactional APIs for fintech products with strict schema validation.",
        "Standardized cloud deployment scripts and setup workflows to remove manual release steps and speed up contributor onboarding.",
      ],
    },
  ],

  offScreen: [
    {
      src: "/IMG_7384.jpg",
      alt: "At a packed football stadium with friends.",
    },
    {
      src: "/IMG_3615.jpg",
      alt: "A laptop showing a code editor during a work session.",
    },
    {
      src: "/IMG_4338.jpg",
      alt: "A shared laptop work session at a cafe.",
    },
    {
      src: "/IMG_5644 (1).jpg",
      alt: "A sunny walkway beside a reflecting pool and garden pavilion.",
    },
    {
      src: "/fce41c94-e4ca-4ed0-a7a6-36f60b51fcf4.jpg",
      alt: "Floating on a calm green lake on a sunny day.",
    },
  ],
};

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
  title: string;
  summary: string;
  problem: string;
  architecture: string;
  stack: string[];
  tradeoff: string;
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

export interface Portfolio {
  name: string;
  role: string;
  summary: string;
  coreStack: string[];
  availability: { timezone: string; note: string };
  links: { github: string; resume: string; email: string };
  caseStudies: CaseStudy[]; // keep to 3–4
  experience: Role[];
}

export const portfolio: Portfolio = {
  name: "David Chukwuebuka Achibiri",
  role: "Full-stack and AI systems engineer",
  summary:
    "I ship production software in Python, TypeScript and React, with a focus on real-time data pipelines, observability and constrained LLM workflows.",
  coreStack: ["Python", "TypeScript", "React", "Next.js", "PostgreSQL", "OpenTelemetry", "Docker", "AWS"],
  availability: {
    timezone: "UTC+2 (Kigali, Rwanda)",
    note: "Remote. Overlaps well with Europe and Africa working hours.",
  },
  links: {
    github: "https://github.com/david-ac1",
    resume: "/resume.pdf", // file lives in /public
    email: "davidachibiri8@gmail.com",
  },

  caseStudies: [
    {
      id: "sans-capote",
      title: "Sans Capote",
      summary: "Voice-first healthcare navigation for youth. Google AI Partner Catalyst shortlist.",
      problem:
        "Young people face stigma and access barriers when looking for sexual-health information, and often use unstable mobile connections.",
      architecture:
        "Streaming audio pipeline in Python feeds an LLM restricted to deterministic tool calls and structured outputs. The client uses reactive state that survives dropped connections.",
      stack: ["Python", "Asyncio", "Structured outputs", "Tool calling", "TypeScript", "React"],
      tradeoff:
        "Restricting the model to a fixed set of tools and schemas limits open-ended conversation, but makes every answer predictable and checkable in a health setting. // EDIT: add your own reasoning",
      links: {
        // demo: "https://...",
        // docs: "https://.../docs",
        github: "https://github.com/david-ac1",
      },
    },
    {
      id: "venue-ingestion",
      title: "Unified venue data pipeline",
      summary: "Real-time ingestion across four operational systems at Venue Manager A/S.",
      problem:
        "POS, ticketing, access control and web/mobile clients each reported their own version of the truth, and data drifted under peak event load.",
      architecture:
        "One ingestion layer normalises all four streams into a single real-time platform. PostgreSQL queries use composite indexes, and transport payloads were slimmed down.",
      stack: ["Python", "PostgreSQL", "REST", "React", "Docker"],
      tradeoff:
        "One shared schema means each source gives up some native detail, in return for consistent data and lower latency during spikes. // EDIT: confirm against what you actually shipped",
      links: {
        // Employer work: add a write-up link if you can share one.
      },
    },
    {
      id: "otel-tracing",
      title: "Distributed tracing rollout",
      summary: "Standardised OpenTelemetry across core services at MSME Labs.",
      problem:
        "Regressions across services were slow to detect because traces and metrics were inconsistent between codebases.",
      architecture:
        "Shared OpenTelemetry conventions for traces and metrics across services, plus refactored async Python endpoints to cut memory overhead. Reported 15% shorter regression detection.",
      stack: ["Python", "FastAPI", "OpenTelemetry", "Docker", "CI/CD"],
      tradeoff:
        "Shared conventions cost every team some up-front migration work, and pay back as one common way to read any service's behaviour. // EDIT: add specifics",
      links: {
        // docs: "https://.../docs",
      },
    },
    {
      id: "biotik",
      title: "Biotik",
      summary: "Winner, SDG Design Challenge 2026. Health data and antimicrobial resistance tooling.",
      problem:
        "Antimicrobial resistance data is scattered locally, which makes stewardship decisions slow and poorly informed.",
      architecture:
        "Localised health data tracking with tooling for monitoring antimicrobial resistance patterns.",
      stack: ["TypeScript", "React", "PostgreSQL"],
      tradeoff:
        "Local data collection trades some standardisation for relevance to the people using it. // EDIT: replace with the real trade-off",
      links: {
        // demo: "https://...",
        // github: "https://github.com/david-ac1/...",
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
        "Standardised OpenTelemetry tracing, cutting regression detection time by 15%.",
      ],
    },
    {
      company: "Weki Works Creative Labs",
      title: "Software Engineer, API & Integration",
      location: "Abuja, Nigeria",
      start: "Jun 2022",
      end: "Aug 2023",
      highlights: [
        "Designed low-latency transactional APIs for fintech products with strict schema validation.",
        "Streamlined deployments, reducing release friction and onboarding time by 25%.",
      ],
    },
  ],
};

import { Code, FileText, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Tag } from "./Tag";

const btn =
  "inline-flex items-center gap-2 border-2 border-rule px-4 py-2 font-medium hover:bg-fg hover:text-bg";

export function Hero() {
  const { name, role, summary, coreStack, availability, links } = portfolio;
  return (
    <header className="flex min-h-svh flex-col justify-between py-10 md:py-14">
      <p className="font-medium">{role}</p>

      <div>
        <h1 className="text-[clamp(3rem,11vw,8.5rem)] font-black leading-[0.9] tracking-tight">
          {name}
        </h1>
        <p className="mt-8 max-w-prose text-xl leading-snug md:text-2xl">{summary}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <ul className="flex flex-wrap gap-2" aria-label="Core stack">
            {coreStack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
          <p>
            <span className="font-medium">{availability.timezone}</span>
            <br />
            <span className="text-muted">{availability.note}</span>
          </p>
        </div>

        <ul className="flex flex-wrap content-start gap-3 md:justify-end">
          <li>
            <a className={btn} href={links.github} target="_blank" rel="noreferrer">
              <Code className="size-4" aria-hidden /> GitHub
            </a>
          </li>
          <li>
            <a className={btn} href={links.resume} target="_blank" rel="noreferrer">
              <FileText className="size-4" aria-hidden /> Resume PDF
            </a>
          </li>
          <li>
            <a className={btn} href={`mailto:${links.email}`}>
              <Mail className="size-4" aria-hidden /> Email
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

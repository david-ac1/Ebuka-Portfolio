import { Code, FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { Tag } from "./Tag";

const btn =
  "inline-flex items-center gap-2 border-2 border-rule px-3.5 py-2 text-sm font-medium hover:bg-fg hover:text-bg sm:text-base";

export function Hero() {
  const { name, role, summary, coreStack, availability, links } = portfolio;
  return (
    <header className="flex min-h-[70svh] flex-col justify-between gap-10 py-6 sm:py-8">
      <p className="text-sm font-medium sm:text-base">{role}</p>

      <div>
        <h1 className="text-[clamp(2.75rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight">
          {name}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-snug sm:text-xl">{summary}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <div className="space-y-4">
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
            <a className={btn} href={links.linkedin} target="_blank" rel="noreferrer">
              <span
                className="flex size-4 items-center justify-center border border-current text-[10px] font-bold leading-none"
                aria-hidden="true"
              >
                in
              </span>
              LinkedIn
            </a>
          </li>
          <li>
            <a className={btn} href={links.resume} target="_blank" rel="noreferrer">
              <FileText className="size-4" aria-hidden /> Resume PDF
            </a>
          </li>
          <li>
            <CopyEmailButton email={links.email} className={btn} />
          </li>
        </ul>
      </div>
    </header>
  );
}

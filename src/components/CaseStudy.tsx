import { BookOpen, Code, ExternalLink } from "lucide-react";
import type { CaseStudy as CaseStudyType } from "@/data/portfolio";
import { Tag } from "./Tag";

const link = "inline-flex items-center gap-1.5 font-medium text-accent underline";

export function CaseStudy({ study }: { study: CaseStudyType }) {
  const { title, summary, problem, architecture, stack, tradeoff, links } = study;
  return (
    <article className="grid gap-5 border-t border-hair py-7 first:border-t-0 first:pt-0 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
      <div>
        <h3 className="text-xl font-bold leading-tight sm:text-[1.375rem]">{title}</h3>
        <p className="mt-2 text-muted">{summary}</p>
        <ul className="mt-4 flex flex-col gap-2">
          {links.demo && (
            <li>
              <a className={link} href={links.demo} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" aria-hidden /> Live demo
              </a>
            </li>
          )}
          {links.docs && (
            <li>
              <a className={link} href={links.docs} target="_blank" rel="noreferrer">
                <BookOpen className="size-4" aria-hidden /> API docs
              </a>
            </li>
          )}
          {links.github && (
            <li>
              <a className={link} href={links.github} target="_blank" rel="noreferrer">
                <Code className="size-4" aria-hidden /> Source on GitHub
              </a>
            </li>
          )}
        </ul>
      </div>

      <dl className="space-y-4">
        <div>
          <dt className="font-bold">Problem</dt>
          <dd className="mt-1 max-w-prose leading-normal">{problem}</dd>
        </div>
        <div>
          <dt className="font-bold">Architecture and stack</dt>
          <dd className="mt-1 max-w-prose leading-normal">{architecture}</dd>
          <dd>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
              {stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="font-bold">Key trade-off</dt>
          <dd className="mt-1 max-w-prose leading-normal">{tradeoff}</dd>
        </div>
      </dl>
    </article>
  );
}

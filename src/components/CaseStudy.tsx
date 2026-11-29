import { BookOpen, Code, ExternalLink } from "lucide-react";
import type { CaseStudy as CaseStudyType } from "@/data/portfolio";
import { Tag } from "./Tag";

const link = "inline-flex items-center gap-1.5 font-medium text-accent underline";

export function CaseStudy({ study }: { study: CaseStudyType }) {
  const {
    featured = false,
    context,
    title,
    summary,
    highlights,
    problem,
    architecture,
    stack,
    tradeoff,
    links,
  } = study;
  const articleClass = featured
    ? "grid gap-5 rounded-sm border border-l-4 border-accent/60 bg-fg/[0.025] p-5 sm:p-6 lg:grid-cols-[0.9fr_1.5fr] lg:gap-10"
    : "grid gap-5 border-t border-hair py-7 lg:grid-cols-[1fr_1.6fr] lg:gap-10";

  return (
    <article className={articleClass}>
      <div>
        {featured && (
          <p className="text-xs font-bold uppercase tracking-wider text-accent">
            Featured remote role
          </p>
        )}
        <h3
          className={
            featured
              ? "mt-2 text-2xl font-bold leading-tight sm:text-3xl"
              : "text-xl font-bold leading-tight sm:text-[1.375rem]"
          }
        >
          {title}
        </h3>
        {context && <p className="mt-2 text-sm text-muted">{context}</p>}
        <p className="mt-3 text-muted">{summary}</p>
        {highlights && (
          <ul className="mt-4 list-disc space-y-2 border-t border-hair pt-4 pl-5 text-sm leading-normal">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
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
        {tradeoff && (
          <div>
            <dt className="font-bold">Key trade-off</dt>
            <dd className="mt-1 max-w-prose leading-normal">{tradeoff}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

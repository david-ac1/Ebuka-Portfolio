import { portfolio } from "@/data/portfolio";
import { CaseStudy } from "@/components/CaseStudy";
import { Hero } from "@/components/Hero";
import { ThemeToggle } from "@/components/ThemeToggle";

const section = "grid gap-8 border-t-2 border-rule py-16 lg:grid-cols-[14rem_1fr]";

export default function Page() {
  const { caseStudies, experience, name, links } = portfolio;
  return (
    <div className="mx-auto max-w-6xl px-6">
      <Hero />

      <main>
        <section id="work" className={section} aria-labelledby="work-h">
          <h2 id="work-h" className="text-3xl font-bold">Selected engineering work</h2>
          <div>
            {caseStudies.map((s) => (
              <CaseStudy key={s.id} study={s} />
            ))}
          </div>
        </section>

        <section id="experience" className={section} aria-labelledby="exp-h">
          <h2 id="exp-h" className="text-3xl font-bold">Experience</h2>
          <ol>
            {experience.map((r) => (
              <li
                key={r.company}
                className="grid gap-2 border-t border-hair py-6 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-8"
              >
                <p className="font-mono text-sm text-muted">
                  {r.start} to {r.end}
                </p>
                <div>
                  <h3 className="text-lg font-bold">{r.company}</h3>
                  <p className="text-muted">
                    {r.title}, {r.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed">
                    {r.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-rule py-8 text-sm">
        <p>
          {name}.{" "}
          <a className="underline" href={`mailto:${links.email}`}>
            {links.email}
          </a>
        </p>
        <ThemeToggle />
      </footer>
    </div>
  );
}

import type { Portfolio } from "@/lib/i18n";
import { DottedRow } from "@/components/portfolio/dotted-row";

export function BuiltSection({ portfolio }: { portfolio: Portfolio }) {
  const { ui } = portfolio;

  return (
    <section
      aria-labelledby="projects-heading"
      className="relative z-10 space-y-1.5"
    >
      <h2
        id="projects-heading"
        className="font-notes text-xs text-muted-foreground"
      >
        {ui.sections.projects}
      </h2>
      <ul className="flex flex-col">
        {portfolio.projects.map((project) => (
          <li key={project.id}>
            <DottedRow
              title={project.title}
              meta={project.description}
              href={project.href}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

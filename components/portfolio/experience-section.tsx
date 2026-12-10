import type { Portfolio } from "@/lib/i18n";

function formatMonth(period: string) {
  const [month, year] = period.split(".");
  return `${month.padStart(2, "0")}/${year.slice(-2)}`;
}

export function ExperienceSection({ portfolio }: { portfolio: Portfolio }) {
  const { ui } = portfolio;

  return (
    <section
      aria-labelledby="experience-heading"
      className="relative z-10 space-y-1.5"
    >
      <h2
        id="experience-heading"
        className="font-notes text-xs text-muted-foreground"
      >
        {ui.sections.experience}
      </h2>
      <ul className="space-y-1">
        {portfolio.experience.map((company) => {
          const position = company.positions[0];
          if (!position) return null;

          const start = formatMonth(position.periodStart);
          const end = position.periodEnd
            ? formatMonth(position.periodEnd)
            : ui.present;
          const href = "href" in company ? company.href : undefined;
          const meta = `${position.role} | ${start} – ${end}`;

          const body = (
            <span className="flex items-baseline justify-between gap-3 text-sm">
              <span className="shrink-0 text-foreground transition-opacity group-hover:opacity-80">
                - {company.name}
              </span>
              <span className="min-w-0 text-right text-[13px] text-muted-foreground transition-colors group-hover:text-foreground-secondary sm:text-sm">
                {meta}
              </span>
            </span>
          );

          return (
            <li key={company.id} className="min-w-0">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block min-w-0"
                >
                  {body}
                </a>
              ) : (
                <div className="min-w-0">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

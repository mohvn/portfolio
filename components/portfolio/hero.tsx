"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Portfolio } from "@/lib/i18n";
import { withBasePath } from "@/lib/base-path";
import { LocalTime } from "@/components/portfolio/local-time";

const companies: Record<
  string,
  { name: string; href: string; wordmark: string }
> = {
  empreender: {
    name: "Empreender",
    href: "https://empreender.com.br/",
    wordmark: withBasePath("/empreender.svg"),
  },
};

const techIcons: Record<string, { label: string; src: string }> = {
  typescript: {
    label: "TypeScript",
    src: withBasePath("/icons/typescript.svg"),
  },
};

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\{\{[^}]+\}\})/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("{{") && part.endsWith("}}")) {
          const id = part.slice(2, -2);
          const icon = techIcons[id];
          if (!icon) return <span key={index}>{part}</span>;
          return (
            <span key={index} className="whitespace-nowrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={icon.src}
                alt=""
                aria-hidden
                width={16}
                height={16}
                className="mr-1 inline-block h-[0.875em] w-auto align-[-0.12em] object-contain"
              />
              {icon.label}
            </span>
          );
        }

        if (part.startsWith("[[") && part.endsWith("]]")) {
          const id = part.slice(2, -2);
          const company = companies[id];
          if (!company) return <span key={index}>{part}</span>;
          return (
            <a
              key={index}
              href={company.href}
              target="_blank"
              rel="noreferrer"
              aria-label={company.name}
              className="inline-block align-baseline text-current no-underline transition-opacity hover:opacity-80"
            >
              <span
                aria-hidden
                className="mx-[0.12em] inline-block h-[0.92em] w-[6.15em] bg-current align-[-0.14em]"
                style={{
                  mask: `url(${company.wordmark}) no-repeat center / contain`,
                  WebkitMask: `url(${company.wordmark}) no-repeat center / contain`,
                }}
              />
            </a>
          );
        }

        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <span key={index} className="text-foreground">
              {part.slice(2, -2)}
            </span>
          );
        }

        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function SocialLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="text-foreground underline decoration-border underline-offset-4 transition-[color,text-decoration-color] hover:text-foreground hover:decoration-foreground"
    >
      {children}
    </a>
  );
}

export function Hero({
  portfolio,
  locale,
}: {
  portfolio: Portfolio;
  locale: Locale;
}) {
  const { contact, ui } = portfolio;

  return (
    <section aria-label="Hero" className="relative z-10 space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-sm text-foreground">{portfolio.greeting}</h1>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] text-muted-foreground sm:text-sm">
            {portfolio.role}
          </p>
          <LocalTime locale={locale} />
        </div>
        <div className="space-y-3 pt-1 text-sm leading-[1.625] text-foreground-secondary">
          {portfolio.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="font-notes pb-0.5 text-xs text-muted-foreground">
          {ui.inbox}
        </p>
        <p>
          <SocialLink href={`mailto:${contact.email}`}>{contact.email}</SocialLink>
        </p>
        <nav
          aria-label="Social links"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground"
        >
          <SocialLink href={contact.github}>{ui.footer.github}</SocialLink>
          <SocialLink href={contact.linkedin}>{ui.footer.linkedin}</SocialLink>
        </nav>
      </div>
    </section>
  );
}

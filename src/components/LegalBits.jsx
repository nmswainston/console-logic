import { Link } from "react-router-dom";
import { contact } from "@/data/contact";

/**
 * Small pieces shared by the legal pages (Privacy and Terms), so both read the
 * same and a placeholder looks the same on either.
 */

/**
 * Marks text the site owner still has to fill in or confirm. Styled so a
 * placeholder is impossible to miss on screen. scripts/check-placeholders.js
 * finds every "<Todo>" in the legal pages before a build.
 */
export function Todo({ children }) {
  return (
    <mark className="rounded border border-accent/50 bg-transparent px-1 font-mono text-sm text-accent">
      [{children}]
    </mark>
  );
}

export function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="font-display text-2xl leading-snug sm:text-3xl">
        {title}
      </h2>
      <div className="mt-3 space-y-4 text-base leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function List({ children }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export function MailLink() {
  return (
    <a
      href={`mailto:${contact.email}`}
      className="focus-ring text-accent underline underline-offset-4 hover:text-foreground"
    >
      {contact.email}
    </a>
  );
}

/** A plain-language summary. It helps a non-technical reader and does not replace the terms under it. */
export function InShort({ children }) {
  return (
    <p className="rounded-lg border border-border bg-elevated p-4 text-base leading-relaxed text-foreground">
      <strong>In short:</strong> {children}
    </p>
  );
}

/** A link to another page of this site. */
export function InlineLink({ to, children }) {
  return (
    <Link
      to={to}
      className="focus-ring text-accent underline underline-offset-4 hover:text-foreground"
    >
      {children}
    </Link>
  );
}

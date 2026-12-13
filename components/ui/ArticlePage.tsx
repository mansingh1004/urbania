import type { ReactNode } from "react";

interface ArticlePageProps {
  title: string;
  intro: string;
  children: ReactNode;
}

/** Shared frame for the legal and credits pages. */
export function ArticlePage({ title, intro, children }: ArticlePageProps) {
  return (
    <>
      <div className="bg-midnight pb-10 pt-28 text-white lg:pb-12 lg:pt-32">
        <div className="shell">
          <h1 className="display-lg">{title}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/80">{intro}</p>
        </div>
      </div>
      <div className="shell py-10 lg:py-12">{children}</div>
    </>
  );
}

interface ArticleSectionsProps {
  sections: { heading: string; body: string }[];
}

export function ArticleSections({ sections }: ArticleSectionsProps) {
  return (
    <div className="max-w-2xl space-y-8">
      {sections.map(({ heading, body }) => (
        <section key={heading}>
          <h2 className="font-display text-xl text-midnight">{heading}</h2>
          <p className="mt-2 leading-relaxed text-charcoal/85">{body}</p>
        </section>
      ))}
    </div>
  );
}

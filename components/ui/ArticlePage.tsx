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
      <div className="bg-midnight pb-16 pt-36 text-white lg:pb-20 lg:pt-44">
        <div className="shell">
          <h1 className="display-lg">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
        </div>
      </div>
      <div className="shell py-16 lg:py-20">{children}</div>
    </>
  );
}

interface ArticleSectionsProps {
  sections: { heading: string; body: string }[];
}

export function ArticleSections({ sections }: ArticleSectionsProps) {
  return (
    <div className="max-w-2xl space-y-10">
      {sections.map(({ heading, body }) => (
        <section key={heading}>
          <h2 className="font-display text-2xl text-midnight">{heading}</h2>
          <p className="mt-3 text-lg leading-relaxed text-charcoal/85">{body}</p>
        </section>
      ))}
    </div>
  );
}

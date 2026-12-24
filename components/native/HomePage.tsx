import type { PageContent, PageSection, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { CodesTableTool } from "./CodesTableTool";
import { FaqList, SectionBody } from "./SectionBlocks";
import { RichText, renderInline } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

function RowStrip() {
  return (
    <figure className="section-figure">
      <svg
        viewBox="0 0 640 168"
        role="img"
        aria-label="One scoreboard row: an amber Unconfirmed lamp, a last-checked date bar and a source bar"
      >
        <rect width="640" height="168" rx="16" fill="#0B1538" />
        <rect x="20" y="20" width="600" height="128" rx="12" fill="#1B36A0" />
        <circle cx="88" cy="84" r="34" fill="#0E2A52" />
        <circle cx="88" cy="84" r="20" fill="#FFD028" />
        <rect x="160" y="62" width="170" height="16" rx="8" fill="#F6F1E4" opacity="0.86" />
        <rect x="160" y="96" width="110" height="12" rx="6" fill="#F6F1E4" opacity="0.42" />
        <rect x="380" y="60" width="140" height="14" rx="7" fill="#F6F1E4" opacity="0.7" />
        <rect x="380" y="92" width="90" height="12" rx="6" fill="#FFD028" opacity="0.85" />
        <rect x="548" y="64" width="48" height="40" rx="8" fill="none" stroke="#F6F1E4" strokeOpacity="0.55" strokeWidth="3" />
        <path d="M562 84h20M574 76l8 8-8 8" fill="none" stroke="#F6F1E4" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <figcaption>The single published row as it sits in the scoreboard: an amber Unconfirmed lamp, the last-checked date and a source you can open.</figcaption>
    </figure>
  );
}

function SectionFigure({ sectionId }: { sectionId: string }) {
  if (sectionId === "about") return <RowStrip />;
  if (sectionId === "redeem-steps") {
    return (
      <figure className="section-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hand-typing-code.jpg"
          alt="A hand typing a code into the redeem field on a phone"
          width={960}
          height={640}
          loading="lazy"
        />
        <figcaption>A code is typed into the game's redeem field; this list only ever shows what a source has proved for that field.</figcaption>
      </figure>
    );
  }
  return null;
}

export function HomePage({ content, config }: Props) {
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const codeSection = sections.find((s) => s.id === "codes-table") ?? sections.find((s) => s.table);
  const table = codeSection?.table;
  const rest = sections.filter((s) => s !== codeSection);
  const lastCheckedAt = table?.lastCheckedAt;
  // The frozen copy keeps the table inside the `about` section, so the hero
  // carries that section's own id and the panel keeps the #codes-table target.
  const heroSectionId = codeSection?.id ?? "codes-table";

  return (
    <>
      <SiteHeader config={config} currentPath="/" />
      <main id="main" className="page-main">
        <div className="wrap">
          <section className="home-hero" id={heroSectionId} aria-labelledby="home-title">
            <h1 id="home-title" className="hero-title">
              {content.h1}
            </h1>
            <div className="scoreboard" id={heroSectionId === "codes-table" ? undefined : "codes-table"}>
              {codeSection ? (
                <div className="scoreboard-head">
                  <h2 className="scoreboard-title">{codeSection.title}</h2>
                  {codeSection.body ? <RichText text={codeSection.body} className="scoreboard-sub" /> : null}
                </div>
              ) : null}
              {table ? <CodesTableTool columns={table.columns} rows={table.rows} t={t} /> : null}
            </div>
            {codeSection?.items?.length ? (
              <ul className="numbers-list">
                {codeSection.items.map((item, i) => (
                  <li key={i}>
                    <strong>{item.title}</strong> {renderInline(item.body)}
                  </li>
                ))}
              </ul>
            ) : null}
            {lastCheckedAt ? (
              <p className="stamp">
                {t.checkedPrefix}: <time dateTime={lastCheckedAt}>{lastCheckedAt}</time>
              </p>
            ) : null}
            {content.heroText ? <RichText text={content.heroText} className="lead" /> : null}
          </section>

          {rest.map((section: PageSection) => (
            <section className="page-section" id={section.id} key={section.id}>
              <div className="section-grid">
                <div className="section-aside">
                  <h2>{section.title}</h2>
                  <SectionFigure sectionId={section.id} />
                </div>
                <div className="section-body prose">
                  <SectionBody section={section} />
                </div>
              </div>
            </section>
          ))}

          <FaqList faq={content.faq ?? []} heading={t.faqTitle} />

          <div className="closing">
            <a className="closing-link" href="#codes-table">
              {t.backToCodes}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter config={config} currentPath="/" />
    </>
  );
}

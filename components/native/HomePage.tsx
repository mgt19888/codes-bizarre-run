import type { PageContent, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { CodesTableTool } from "./CodesTableTool";
import { FaqList, SectionBody } from "./SectionBlocks";
import { RichText, renderInline } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

export function HomePage({ content, config }: Props) {
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const codeSection = sections.find((s) => s.id === "codes-table") ?? sections.find((s) => s.table);
  const table = codeSection?.table;
  const rest = sections.filter((s) => s !== codeSection);
  const lastCheckedAt = table?.lastCheckedAt;

  return (
    <>
      <SiteHeader config={config} currentPath="/" />
      <main id="main" className="page-main">
        <div className="wrap">
          <section className="home-hero" id="codes-table" aria-labelledby="home-title">
            <h1 id="home-title" className="hero-title">
              {content.h1}
            </h1>
            <div className="scoreboard">
              {codeSection ? (
                <div className="scoreboard-head">
                  <h2 className="scoreboard-title">{codeSection.title}</h2>
                  {codeSection.body ? <RichText text={codeSection.body} className="scoreboard-sub" /> : null}
                </div>
              ) : null}
              {table ? (
                <CodesTableTool columns={table.columns} rows={table.rows} t={t} />
              ) : null}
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

          {rest.map((section) => (
            <section className="page-section" id={section.id} key={section.id}>
              <div className="section-grid">
                <div>
                  <h2>{section.title}</h2>
                </div>
                <div className="section-body prose">
                  <SectionBody section={section} />
                </div>
              </div>
            </section>
          ))}

          <FaqList faq={content.faq ?? []} heading={t.faqTitle} />

          <div className="closing">
            {codeSection ? (
              <a className="ss-primary" href="#codes-table">
                {codeSection.title}
              </a>
            ) : null}
          </div>
        </div>
      </main>
      <SiteFooter config={config} currentPath="/" />
    </>
  );
}

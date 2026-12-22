import type { PageContent, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { SectionBody } from "./SectionBlocks";
import { RichText } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

export function CookiesPage({ content, config }: Props) {
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];

  return (
    <>
      <SiteHeader config={config} currentPath="/cookies/" />
      <main id="main" className="page-main">
        <div className="wrap">
          <div className="legal-head narrow">
            <h1>{content.h1}</h1>
            {content.heroText ? <RichText text={content.heroText} className="lead" /> : null}
          </div>
          <article className="legal-article narrow cookies-article">
            {sections.map((section) => (
              <section id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <SectionBody section={section} />
              </section>
            ))}
            <div className="closing">
              <a className="ss-primary" href="/">
                {t.backToCodes}
              </a>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter config={config} currentPath="/cookies/" />
    </>
  );
}

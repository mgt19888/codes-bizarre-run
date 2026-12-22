import type { PageContent, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { ContactForm } from "./ContactForm";
import { SectionBody } from "./SectionBlocks";
import { RichText } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

export function ContactPage({ content, config }: Props) {
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];

  return (
    <>
      <SiteHeader config={config} currentPath="/contact/" />
      <main id="main" className="page-main">
        <article className="wrap">
          <div className="contact-head">
            <h1>{content.h1}</h1>
            {content.heroText ? <RichText text={content.heroText} className="lead" /> : null}
          </div>
          <div className="contact-layout">
            <ContactForm t={t} />
            <div className="contact-info prose">
              {sections.map((section) => (
                <section className="contact-section" id={section.id} key={section.id}>
                  <h2>{section.title}</h2>
                  <SectionBody section={section} />
                </section>
              ))}
            </div>
          </div>
          <div className="closing">
            <a className="ss-primary" href="/">
              {t.backToCodes}
            </a>
          </div>
    </article>
      </main>
      <SiteFooter config={config} currentPath="/contact/" />
    </>
  );
}

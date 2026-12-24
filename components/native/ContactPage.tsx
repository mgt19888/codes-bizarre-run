import type { PageContent, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { ContactForm } from "./ContactForm";
import { SectionBody } from "./SectionBlocks";
import { RichText } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

export function ContactPage({ route, content, config }: Props) {
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];

  return (
    <>
      <SiteHeader config={config} currentPath="/contact/" />
      <main id="main" className="page-main">
        <div className="wrap">
          <div className="contact-head">
            <h1>{content.h1}</h1>
            {content.heroText ? <RichText text={content.heroText} className="lead" /> : null}
            {route.lastModified ? (
              <p className="stamp">
                {t.updatedLabel}: <time dateTime={route.lastModified}>{route.lastModified}</time>
              </p>
            ) : null}
          </div>
          <div className="contact-layout">
            <div id="contact-form">
              <ContactForm t={t} />
            </div>
            <div className="contact-info">
              {sections.map((section) => (
                <section className="contact-section" id={section.id} key={section.id}>
                  <h2>{section.title}</h2>
                  <SectionBody section={section} />
                </section>
              ))}
            </div>
          </div>
          <div className="closing">
            <a className="closing-link" href="/">
              {t.backToCodes}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter config={config} currentPath="/contact/" />
    </>
  );
}

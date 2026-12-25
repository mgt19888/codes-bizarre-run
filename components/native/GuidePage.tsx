import type { PageContent, Route, SiteConfig } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { FaqList, SectionBody } from "./SectionBlocks";
import { RichText } from "./RichText";

type Props = { route: Route; content: PageContent; config: SiteConfig };

function StatusLamps() {
  return (
    <svg viewBox="0 0 640 280" role="presentation" aria-hidden="true" focusable="false">
      <rect width="640" height="280" fill="#0B1538" />
      <rect x="24" y="24" width="592" height="232" rx="18" fill="#1B36A0" />
      <g>
        <circle cx="140" cy="140" r="44" fill="#0E2A52" />
        <circle cx="140" cy="140" r="28" fill="#35D07F" />
        <rect x="70" y="212" width="140" height="10" rx="5" fill="rgba(246,241,228,0.5)" />
      </g>
      <g>
        <circle cx="320" cy="140" r="44" fill="#0E2A52" />
        <circle cx="320" cy="140" r="28" fill="#FF5A4E" />
        <rect x="250" y="212" width="140" height="10" rx="5" fill="rgba(246,241,228,0.5)" />
      </g>
      <g>
        <circle cx="500" cy="140" r="44" fill="#0E2A52" />
        <circle cx="500" cy="140" r="28" fill="#FFD028" />
        <rect x="430" y="212" width="140" height="10" rx="5" fill="rgba(246,241,228,0.5)" />
      </g>
    </svg>
  );
}

function SectionFigure({ sectionId }: { sectionId: string }) {
  if (sectionId === "code-list-state") {
    return (
      <figure className="guide-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/phone-night-list.jpg"
          alt="A phone screen in a dark room showing the A Bizarre Run code list with its status row"
          width={960}
          height={640}
          loading="lazy"
        />
        <figcaption>The code list on a phone at night: one row, its status, the last-checked date and the source link.</figcaption>
      </figure>
    );
  }
  if (sectionId === "status-labels") {
    return (
      <figure className="guide-figure">
        <StatusLamps />
        <figcaption>Three lamp colours in the table: green for Working, red for Expired, amber for Unconfirmed.</figcaption>
      </figure>
    );
  }
  if (sectionId === "stands") {
    return (
      <figure className="guide-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/friends-phone-dark.jpg"
          alt="Two players holding phones next to each other in a dark room"
          width={960}
          height={640}
          loading="lazy"
        />
        <figcaption>Players comparing what the game shows on their phones between rounds.</figcaption>
      </figure>
    );
  }
  return null;
}

export function GuidePage({ route, content, config }: Props) {
  const routePath = route?.path
    ? route.path.endsWith("/")
      ? route.path
      : `${route.path}/`
    : "/a-bizarre-run/";
  const t = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const primaryCta = content.ctas?.[0];

  return (
    <>
      <SiteHeader config={config} currentPath={routePath} />
      <main id="main" className="page-main">
        <div className="wrap">
          <section className="guide-hero" aria-labelledby="guide-title">
            <div className="guide-hero-grid">
              <div className="guide-hero-copy">
                <h1 id="guide-title">{content.h1}</h1>
                {content.heroText ? <RichText text={content.heroText} className="lead" /> : null}
                {primaryCta ? (
                  <a className="ss-primary" href={primaryCta.href}>
                    {primaryCta.label}
                  </a>
                ) : null}
              </div>
              <figure className="guide-hero-figure">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/redeem-phone-hand.jpg"
                  alt="A hand holding a phone with the A Bizarre Run code list open"
                  width={960}
                  height={720}
                  loading="eager"
                />
              </figure>
            </div>
          </section>

          <div className="guide-layout">
            <div className="guide-body">
              {sections.map((section) => (
                <section className="guide-section" id={section.id} key={section.id}>
                  <h2>{section.title}</h2>
                  <div className="prose">
                    <SectionBody section={section} />
                  </div>
                  {section.table?.lastCheckedAt ? (
                    <p className="stamp">
                      {t.checkedPrefix}:{" "}
                      <time dateTime={section.table.lastCheckedAt}>{section.table.lastCheckedAt}</time>
                    </p>
                  ) : null}
                  <SectionFigure sectionId={section.id} />
                </section>
              ))}
            </div>

            <aside className="guide-toc" aria-labelledby="guide-toc-title">
              <h2 id="guide-toc-title">{t.tocLabel}</h2>
              <ul>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
                {content.faq?.length ? (
                  <li>
                    <a href="#faq">{t.faqTitle}</a>
                  </li>
                ) : null}
                <li>
                  <a href="/">{primaryCta?.label || t.backToCodes}</a>
                </li>
              </ul>
            </aside>
          </div>

          <FaqList faq={content.faq ?? []} heading={t.faqTitle} />

          <div className="closing">
            <a className="closing-link" href={primaryCta?.href || "/"}>
              {primaryCta?.label || t.backToCodes}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter config={config} currentPath={routePath} />
    </>
  );
}

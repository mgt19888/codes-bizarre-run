import type { ReactNode } from "react";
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

function DiagramFigure({ label, caption, children }: { label: string; caption: string; children: ReactNode }) {
  return (
    <figure className="section-figure">
      <svg viewBox="0 0 640 360" role="img" aria-label={label}>
        <rect width="640" height="360" rx="16" fill="#0B1538" />
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function FieldTiles({ y, lower, mark }: { y: number; lower: boolean; mark: string }) {
  const letters = lower ? ["a", "b", "c"] : ["A", "B", "C"];
  return (
    <g>
      <rect x="40" y={y} width="440" height="84" rx="12" fill="#1B36A0" />
      {letters.map((letter, i) => (
        <g key={letter}>
          <rect x={64 + i * 72} y={y + 18} width="48" height="48" rx="8" fill={lower ? "#0E2A52" : "#FFD028"} />
          <text x={88 + i * 72} y={y + 52} textAnchor="middle" fontFamily="monospace" fontSize="26" fontWeight="700" fill={lower ? "#FF6B5E" : "#0B1538"}>
            {letter}
          </text>
        </g>
      ))}
      <text x="560" y={y + 54} textAnchor="middle" fontSize="42" fontWeight="700" fill={lower ? "#FF6B5E" : "#35D07F"}>
        {mark}
      </text>
    </g>
  );
}

function SectionFigure({ sectionId }: { sectionId: string }) {
  if (sectionId === "about") return <RowStrip />;
  if (sectionId === "redeem-steps") {
    return (
      <DiagramFigure label="Three steps: open the menu, enter the code, then the game's own Accepted or Refused answer" caption="The three steps in the game: menu, code, then the game's own answer.">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={120 + i * 200} cy="110" r="30" fill="#1B36A0" />
            <text x={120 + i * 200} y="120" textAnchor="middle" fontSize="26" fontWeight="700" fill="#FFD028">
              {i + 1}
            </text>
            <rect x={60 + i * 200} y="160" width="120" height="14" rx="7" fill="#F6F1E4" opacity="0.75" />
          </g>
        ))}
        <rect x="120" y="220" width="180" height="56" rx="10" fill="#0E3B2A" />
        <text x="210" y="256" textAnchor="middle" fontSize="22" fontWeight="700" fill="#35D07F">
          Accepted
        </text>
        <rect x="340" y="220" width="180" height="56" rx="10" fill="#3B1512" />
        <text x="430" y="256" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FF6B5E">
          Refused
        </text>
      </DiagramFigure>
    );
  }
  if (sectionId === "redeem-today") {
    return (
      <DiagramFigure label="The Redemption path: menu, Redemption tab, then an empty field" caption="The path into the game's Redemption field.">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={36 + i * 196} y="130" width="168" height="100" rx="12" fill="#1B36A0" />
            {i < 2 ? (
              <rect x={104 + i * 196} y="166" width="72" height="14" rx="7" fill="#F6F1E4" opacity="0.8" />
            ) : (
              <rect x={70 + i * 196} y="152" width="100" height="56" rx="8" fill="none" stroke="#FFD028" strokeWidth="3" strokeDasharray="8 7" />
            )}
            {i < 2 ? (
              <path d={`M${208 + i * 196} 173h16m-6-8 8 8-8 8`} stroke="#FFD028" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
          </g>
        ))}
      </DiagramFigure>
    );
  }
  if (sectionId === "redeem-field") {
    return (
      <DiagramFigure label="Capitals in the field marked accepted, lower case marked refused" caption="Typed capitals against lower-case letters in the field.">
        <FieldTiles y={94} lower={false} mark="✓" />
        <FieldTiles y={200} lower={true} mark="✕" />
      </DiagramFigure>
    );
  }
  if (sectionId === "redeem-worked-attempt") {
    return (
      <DiagramFigure label="Three steps: find a confirmed row, open Redemption, the field stays empty" caption="The worked attempt mapped against the list as it stands.">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={120 + i * 200} cy="120" r="34" fill="#1B36A0" />
            <text x={120 + i * 200} y="130" textAnchor="middle" fontSize="28" fontWeight="700" fill="#FFD028">
              {i + 1}
            </text>
            <rect x={60 + i * 200} y="190" width="120" height="14" rx="7" fill="#F6F1E4" opacity={0.75 - i * 0.15} />
            <rect x={70 + i * 200} y="220" width="100" height="12" rx="6" fill="#F6F1E4" opacity={0.45} />
            {i < 2 ? <path d={`M${158 + i * 200} 120h24m-8-8 8 8-8 8`} stroke="#F6F1E4" strokeOpacity="0.6" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          </g>
        ))}
        <rect x="460" y="270" width="120" height="50" rx="8" fill="none" stroke="#FFD028" strokeWidth="3" strokeDasharray="8 7" />
      </DiagramFigure>
    );
  }
  if (sectionId === "working-row-preview") {
    return (
      <DiagramFigure label="A sample row with a green Working lamp, a reward bar, a last-checked date chip and a source link" caption="The shape of a Working row: lamp, reward, date and source.">
        <rect x="24" y="112" width="592" height="136" rx="12" fill="#1B36A0" />
        <circle cx="92" cy="180" r="30" fill="#0E2A52" />
        <circle cx="92" cy="180" r="18" fill="#35D07F" />
        <rect x="150" y="146" width="190" height="16" rx="8" fill="#F6F1E4" opacity="0.9" />
        <rect x="150" y="182" width="130" height="14" rx="7" fill="#F6F1E4" opacity="0.5" />
        <rect x="372" y="144" width="110" height="14" rx="7" fill="#FFD028" opacity="0.9" />
        <rect x="372" y="180" width="90" height="12" rx="6" fill="#F6F1E4" opacity="0.55" />
        <rect x="520" y="152" width="60" height="52" rx="8" fill="none" stroke="#F6F1E4" strokeOpacity="0.6" strokeWidth="3" />
        <path d="M538 178h22M552 170l8 8-8 8" fill="none" stroke="#F6F1E4" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </DiagramFigure>
    );
  }
  if (sectionId === "read-last-checked") {
    return (
      <DiagramFigure label="A date chip on a row above a timeline with a today marker" caption="Where the last-checked date sits on a row.">
        <rect x="40" y="76" width="560" height="72" rx="10" fill="#1B36A0" />
        <rect x="72" y="100" width="200" height="16" rx="8" fill="#F6F1E4" opacity="0.8" />
        <rect x="420" y="96" width="140" height="26" rx="8" fill="#FFD028" opacity="0.9" />
        <line x1="60" y1="240" x2="580" y2="240" stroke="#F6F1E4" strokeOpacity="0.4" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={92 + i * 78} y1="226" x2={92 + i * 78} y2="254" stroke="#F6F1E4" strokeOpacity="0.5" strokeWidth="2" />
        ))}
        <circle cx="404" cy="240" r="11" fill="#FFD028" />
        <text x="404" y="292" textAnchor="middle" fontSize="18" fill="#F6F1E4" opacity="0.8">
          today
        </text>
      </DiagramFigure>
    );
  }
  if (sectionId === "back-to-codes") {
    return (
      <DiagramFigure label="An arrow returning to a table grid at the top of the page" caption="The return path to the code table.">
        <rect x="60" y="70" width="520" height="56" rx="8" fill="#1B36A0" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={84 + i * 124} y="92" width="92" height="12" rx="6" fill={i === 2 ? "#FFD028" : "#F6F1E4"} opacity={i === 2 ? 0.9 : 0.55} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="60" y={146 + i * 54} width="520" height="40" rx="8" fill="#1B36A0" opacity={0.7} />
            <rect x="84" y={162 + i * 54} width="240" height="10" rx="5" fill="#F6F1E4" opacity="0.4" />
          </g>
        ))}
        <path d="M320 320c0-26-70-18-70-52m0 0-12 14m12-14 12 14" fill="none" stroke="#FFD028" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </DiagramFigure>
    );
  }
  if (sectionId === "sources") {
    return (
      <DiagramFigure label="Two linked source cards with external-link marks" caption="The linked sources this page rests on.">
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={40 + i * 292} y="96" width="268" height="168" rx="12" fill="#1B36A0" />
            <rect x={64 + i * 292} y="124" width="170" height="16" rx="8" fill="#F6F1E4" opacity="0.85" />
            <rect x={64 + i * 292} y="158" width="120" height="12" rx="6" fill="#F6F1E4" opacity="0.5" />
            <rect x={64 + i * 292} y="204" width="110" height="14" rx="7" fill="#FFD028" opacity="0.9" />
            <path d={`M${258 + i * 292} 136h18v18m0-18-24 24`} fill="none" stroke="#F6F1E4" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </DiagramFigure>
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

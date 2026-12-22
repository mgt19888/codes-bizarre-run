import type { PageSection, PageTable } from "@/lib/content";
import { RichText, renderInline } from "./RichText";

export function SimpleTable({ table }: { table: PageTable }) {
  return (
    <div className="table-scroll">
      <table className="codes-table">
        {table.caption ? <caption>{table.caption}</caption> : null}
        <thead>
          <tr>
            {table.columns.map((column, i) => (
              <th key={i} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex} data-label={table.columns[cellIndex] ?? ""}>
                  {renderInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SectionBody({ section }: { section: PageSection }) {
  return (
    <>
      {section.body ? <RichText text={section.body} /> : null}
      {section.items?.length ? (
        <div className="point-grid">
          {section.items.map((item, i) => (
            <div className="point-card" key={i}>
              <h3>{item.title}</h3>
              <RichText text={item.body} />
            </div>
          ))}
        </div>
      ) : null}
      {section.steps?.length ? (
        <ol className="steps">
          {section.steps.map((step, i) => (
            <li key={i}>
              <div>
                <h3>{step.title}</h3>
                <RichText text={step.body} />
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {section.table ? <SimpleTable table={section.table} /> : null}
    </>
  );
}

export function FaqList({
  faq,
  heading,
}: {
  faq: { question: string; answer: string }[];
  heading: string;
}) {
  if (!faq?.length) return null;
  return (
    <section className="faq-block" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{heading}</h2>
      <div className="faq-list">
        {faq.map((item, i) => (
          <details className="faq-item" key={i}>
            <summary>{item.question}</summary>
            <div className="faq-answer">
              <RichText text={item.answer} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

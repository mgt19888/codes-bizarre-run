import type { ReactNode } from "react";

const MARKDOWN_LINK = /\[([^\]]{1,160})\]\(([^)\s]+)\)/g;
const EXTERNAL = /^https?:\/\//i;

/** Turn inline markdown links in approved copy into real anchors. */
export function renderInline(text: string): ReactNode[] {
  const source = String(text ?? "");
  const out: ReactNode[] = [];
  const pattern = new RegExp(MARKDOWN_LINK.source, "g");
  let last = 0;
  let index = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    if (match.index > last) out.push(source.slice(last, match.index));
    const external = EXTERNAL.test(match[2]);
    out.push(
      external ? (
        <a key={`link-${index++}`} href={match[2]} target="_blank" rel="noopener noreferrer">
          {match[1]}
        </a>
      ) : (
        <a key={`link-${index++}`} href={match[2]}>
          {match[1]}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < source.length) out.push(source.slice(last));
  return out.length ? out : [source];
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const blocks = String(text ?? "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
  if (!blocks.length) return null;
  return (
    <>
      {blocks.map((block, i) => (
        <p key={i} className={className}>
          {renderInline(block)}
        </p>
      ))}
    </>
  );
}

import type { ReactNode } from "react";

const MARKDOWN_LINK = /\[([^\]]{1,160})\]\(([^)\s]+)\)/g;
const BARE_URL = /(https?:\/\/[^\s<>"']+)/gi;
const TRAILING = /[.,;:!?)\]]+$/;
const EXTERNAL = /^https?:\/\//i;

function linkText(text: string, keyPrefix: string, out: ReactNode[], nextKey: () => number): void {
  if (!text) return;
  const pattern = new RegExp(BARE_URL.source, "gi");
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    let url = match[1];
    let tail = "";
    const trimmed = url.replace(TRAILING, "");
    if (trimmed !== url) {
      tail = url.slice(trimmed.length);
      url = trimmed;
    }
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(
      <a key={`${keyPrefix}-${nextKey()}`} href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>,
    );
    if (tail) out.push(tail);
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
}

/** Turn inline markdown links and bare URLs in approved copy into real anchors. */
export function renderInline(text: string): ReactNode[] {
  const source = String(text ?? "");
  const out: ReactNode[] = [];
  const pattern = new RegExp(MARKDOWN_LINK.source, "g");
  let last = 0;
  let index = 0;
  const nextKey = () => index++;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    if (match.index > last) linkText(source.slice(last, match.index), "url", out, nextKey);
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
  if (last < source.length) linkText(source.slice(last), "url", out, nextKey);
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

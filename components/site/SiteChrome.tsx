"use client";

import { usePathname } from "next/navigation";
import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteEvents } from "@/components/SiteEvents";

export type SiteChromeProps = {
  config: SiteConfig;
  currentPath?: string;
};

type FooterLink = { label: string; href: string };
type FooterGroup = {
  label?: string;
  title?: string;
  links?: FooterLink[];
  items?: FooterLink[];
};

function normalizePath(value?: string): string {
  const raw = (value || "/").trim();
  if (!raw.startsWith("/")) return `/${raw}`;
  return raw.endsWith("/") ? raw : `${raw}/`;
}

export function SiteHeader({ config, currentPath }: SiteChromeProps) {
  const pathname = usePathname();
  const language = config?.language || "en";
  const t = uiStringsFor(language);
  const current = normalizePath(pathname || currentPath);
  const nav = Array.isArray(config?.nav) ? config.nav : [];
  const brandName = config?.brandName || t.brandName;

  const navItems: FooterLink[] = [
    ...nav.map((item) => ({ label: item.label, href: item.href })),
    { label: t.contactNav, href: "/contact/" },
  ];
  const seen = new Set<string>();
  const uniqueNav = navItems.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  });

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="site-header-inner">
        <a className="brand" href="/" aria-label={t.homeLabel}>
          {config.brandLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="brand-logo" src={config.brandLogo} alt="" width={38} height={38} />
          ) : (
            <span className="brand-mark" aria-hidden="true">
              {t.brandMark}
            </span>
          )}
          <span className="brand-name">{brandName}</span>
        </a>
        <nav className="site-nav" aria-label={t.navLabel}>
          <ul>
            {uniqueNav.map((item) => {
              const active = normalizePath(item.href) === current;
              return (
                <li key={item.href}>
                  <a href={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ config, currentPath }: SiteChromeProps) {
  const pathname = usePathname();
  const language = config?.language || "en";
  const t = uiStringsFor(language);
  const groups = (Array.isArray(config?.footerGroups) ? config.footerGroups : []) as FooterGroup[];
  const note = config?.footerNote || t.footerNote;

  return (
    <footer className="site-footer" data-path={normalizePath(pathname || currentPath)}>
      <div className="wrap">
        <div className="footer-grid">
          {groups.map((group, index) => {
            const heading = group.label || group.title || "";
            const links = group.links || group.items || [];
            return (
              <div className="footer-group" key={`${heading}-${index}`}>
                {heading ? <h2>{heading}</h2> : null}
                <ul>
                  {links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        {note ? <p className="footer-small">{note}</p> : null}
      </div>
      <SiteEvents />
    </footer>
  );
}

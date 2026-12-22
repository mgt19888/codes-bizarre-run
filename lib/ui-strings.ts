// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.

/** Every string the site's code uses, in the primary language. */
const primary = {
  skipToContent: "Skip to content",
  menuLabel: "Menu",
  navLabel: "Main",
  contactNav: "Contact",
  tocLabel: "On this page",
  faqTitle: "Frequently asked questions",
  homeLabel: "Codes Bizarre Run home",
  footerLabel: "Site footer",
  footerNote: "Unofficial fan site. Not affiliated with the game's developer.",
  brandName: "Codes Bizarre Run",
  brandMark: "CBR",

  // Home: the code table tool
  toolLabel: "A Bizarre Run codes — live status",
  toolTitle: "A Bizarre Run codes — live status",
  toolIntro: "This is the whole list right now.",
  searchLabel: "Search codes",
  searchPlaceholder: "Code text or status",
  filterSubmit: "Filter codes",
  statusLabel: "Status",
  statusAll: "All statuses",
  statusWorking: "Working",
  statusExpired: "Expired",
  statusUnconfirmed: "Unconfirmed",
  colCode: "Code",
  colStatus: "Status",
  colReward: "What it gives",
  colChecked: "Last checked",
  colSource: "Source",
  emptyNoMatch: "No codes match that search or status.",
  emptyNoRows: "No codes are published yet.",
  searchTooLong: "Search is limited to 64 characters.",
  searchLimitHint: "Search is limited to 64 characters.",
  rowCountOne: "1 code",
  rowCountMany: "{count} codes",
  checkedPrefix: "Last checked",
  codesLoaded: "{shown} of {total} shown",
  sourceLink: "Source",
  copyCode: "Copy code",
  copied: "Copied",
  copyLabel: "Copy {code}",
  loadError: "The code list could not be read. Reload the page to try again.",
  clearSearch: "Clear search",

  // Home: status legend, steps, sources
  legendLabel: "Code status legend",
  stepsLabel: "How to redeem a code",
  stepNumber: "Step {n}",
  sourceOpens: "Opens in a new tab",

  // Contact form
  contactFormLabel: "Contact form",
  contactNameLabel: "Your name (optional)",
  contactEmailLabel: "Your email",
  contactEmailHint: "So we can reply to you.",
  contactMessageLabel: "Your message",
  contactMessagePlaceholder: "Which code, and what happened when you redeemed it?",
  contactSubmit: "Send message",
  contactSending: "Sending…",
  contactSent: "Thanks — your message was stored and we will read it.",
  contactFailed: "Your message could not be sent. Please try again in a moment.",
  contactInvalidEmail: "Enter an email address we can reply to.",
  contactMissingMessage: "Write a message first.",
  contactMessageTooLong: "Keep the message under 2000 characters.",
  contactRequired: "Required",

  // Privacy / terms / cookies
  backToCodes: "Back to the code list",
  updatedLabel: "Last updated",

  // Generic
  externalLink: "Opens in a new tab",
  close: "Close",
  notNow: "Not now",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}

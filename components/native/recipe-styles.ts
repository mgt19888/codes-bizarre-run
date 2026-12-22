// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = `
:root{--background:#152A86;--surface:#0B1538;--surface-2:#101F58;--text:#F4F1E4;--text-quiet:#C9D0EE;--text-meta:#A7B1DA;--accent:#FFD028;--accent-hi:#FFE06A;--accent-lo:#E5B91F;--on-accent:#0B1538;--secondary:#E23D4E;--line:rgba(244,241,228,.22);--status-working:#35D07F;--status-expired:#FF6A5E;--status-unconfirmed:#AEB8DC;--radius:10px;--radius-sm:6px;--font-display:'Anton','Arial Narrow',Impact,sans-serif;--font-text:'Public Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--ease:cubic-bezier(.2,0,.15,1)}
html,body{background:var(--background);color:var(--text)}
body{font-family:var(--font-text);-webkit-font-smoothing:antialiased;margin:0}
*{box-sizing:border-box}
img{max-width:100%;height:auto}
h1,h2,h3{font-family:var(--font-display);font-weight:400;text-transform:none;letter-spacing:0;line-height:1.04;color:var(--text)}
p,li,dd{text-wrap:pretty}
h1,h2,h3{text-wrap:balance}
a{color:var(--accent);text-underline-offset:3px}
a:hover{color:var(--accent-hi)}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
::selection{background:var(--accent);color:var(--on-accent)}
.ss-header{background:var(--surface);color:var(--text)}
.ss-header a{color:var(--text);text-decoration:none}
.ss-header a:hover{color:var(--accent);text-decoration:underline}
.ss-hero{background:var(--background)}
.ss-hero-head h1{color:var(--text)}
.ss-hero-intro{color:var(--text)}
.ss-tool{background:var(--surface);color:var(--text);border-radius:var(--radius)}
.ss-tool label,.ss-field-label{color:var(--text-quiet);font-family:var(--font-text);font-weight:700}
input[type=text],input[type=email],input[type=search],select,textarea,.ss-field-control{background:var(--surface-2);color:var(--text);border:2px solid var(--line);border-radius:var(--radius-sm);min-height:44px;font-family:var(--font-text);appearance:none;width:100%;padding:10px 12px;font-size:16px}
input:hover,select:hover,textarea:hover{border-color:var(--text-quiet)}
input:focus-visible,select:focus-visible,textarea:focus-visible{border-color:var(--accent);outline:3px solid var(--accent);outline-offset:2px}
::placeholder{color:var(--text-meta)}
select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='%23F4F1E4' stroke-width='2'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:38px}
textarea{resize:vertical;min-height:150px;line-height:1.5}
.ss-primary{background:var(--accent);color:var(--on-accent);border:0;border-radius:var(--radius-sm);font-family:var(--font-text);font-weight:700;min-height:44px;transition:background-color .16s var(--ease),transform .16s var(--ease);display:inline-flex;align-items:center;justify-content:center;padding:10px 22px;font-size:16px;text-decoration:none;cursor:pointer}
.ss-primary:hover{background:var(--accent-hi);color:var(--on-accent)}
.ss-primary:active{background:var(--accent-lo);transform:translateY(1px)}
.ss-primary:focus-visible{outline:3px solid var(--text);outline-offset:2px}
.ss-primary[aria-disabled=true],.ss-primary:disabled{background:var(--accent);color:var(--on-accent);opacity:.45;cursor:not-allowed;transform:none}
.ss-secondary{background:transparent;color:var(--text);border:2px solid var(--line);border-radius:var(--radius-sm);min-height:44px;font-family:var(--font-text);font-weight:700}
.ss-secondary:hover{border-color:var(--accent);color:var(--accent)}
.ss-secondary:active{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.ss-secondary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.copy-btn{font-family:var(--font-mono);background:var(--surface-2);color:var(--text);border:2px solid var(--line);border-radius:var(--radius-sm);min-height:44px;min-width:44px;transition:background-color .16s var(--ease),color .16s var(--ease),border-color .16s var(--ease)}
.copy-btn:hover{border-color:var(--accent);color:var(--accent)}
.copy-btn:active{background:var(--accent);color:var(--on-accent)}
.copy-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.copy-btn[data-copied=true]{background:var(--status-working);color:#06210F;border-color:transparent}
table.ss-table,table{width:100%;border-collapse:collapse;background:var(--surface);color:var(--text)}
thead th{background:var(--surface-2);color:var(--text-quiet);font-family:var(--font-text);font-weight:700;text-align:left}
tbody tr{background:var(--surface);transition:background-color .16s var(--ease)}
tbody tr:hover{background:var(--surface-2)}
tbody td{border-top:2px solid rgba(244,241,228,.12);vertical-align:middle}
td.num,.num{font-variant-numeric:tabular-nums;text-align:right}
code,kbd,.code-string{font-family:var(--font-mono)}
kbd{background:var(--surface-2);border:2px solid var(--line);border-radius:4px;padding:2px 6px;color:var(--text)}
.status{display:inline-flex;align-items:center;gap:8px;font-weight:700;border-radius:999px;background:var(--surface-2);color:var(--text);padding:4px 12px;font-size:14px;white-space:nowrap}
.status::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--status-unconfirmed);flex:none}
.status[data-status=working]::before{background:var(--status-working)}
.status[data-status=expired]::before{background:var(--status-expired)}
.status[data-status=unconfirmed]::before{background:var(--status-unconfirmed)}
.stamp{font-family:var(--font-text);font-size:13px;color:var(--text-meta);font-variant-numeric:tabular-nums;margin:10px 0 0}
.ss-band{background:var(--surface);color:var(--text)}
.ss-footer{background:var(--surface);color:var(--text-quiet)}
.ss-footer a{color:var(--text-quiet)}
.ss-footer a:hover{color:var(--accent)}

/* Chrome: header, skip link, footer */
.skip-link{position:absolute;left:12px;top:-70px;z-index:100;background:var(--accent);color:var(--on-accent);padding:10px 16px;border-radius:var(--radius-sm);font-weight:700;text-decoration:none}
.skip-link:focus{top:12px;color:var(--on-accent)}
.site-header{background:var(--surface);color:var(--text)}
.site-header-inner{max-width:1120px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px 16px;flex-wrap:wrap}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);min-height:44px;min-width:0}
.brand:hover{color:var(--text)}
.brand-mark{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:var(--radius-sm);background:var(--accent);color:var(--on-accent);font-family:var(--font-display);font-size:17px;letter-spacing:.02em;flex:none}
.brand-logo{width:38px;height:38px;border-radius:var(--radius-sm);flex:none}
.brand-name{font-family:var(--font-display);font-size:20px;line-height:1.05}
.site-nav ul{display:flex;align-items:center;gap:4px;list-style:none;margin:0;padding:0}
.site-nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:var(--radius-sm);color:var(--text-quiet);text-decoration:none;font-weight:700;font-size:15px}
.site-nav a:hover{color:var(--accent);background:var(--surface-2)}
.site-nav a[aria-current=page]{background:var(--accent);color:var(--on-accent)}
.site-footer{background:var(--surface);color:var(--text-quiet);margin-top:56px;padding:36px 0 28px}
.footer-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:24px}
.footer-group h2{font-family:var(--font-text);font-size:15px;font-weight:700;color:var(--text);margin:0}
.footer-group ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:2px}
.footer-group a{display:inline-flex;align-items:center;min-height:40px;color:var(--text-quiet);text-decoration:none;font-size:15px}
.footer-group a:hover{color:var(--accent);text-decoration:underline}
.footer-small{margin:24px 0 0;color:var(--text-meta);font-size:13px;line-height:1.55;max-width:70ch}

/* Layout: content edge and sections */
.wrap{width:100%;max-width:1120px;margin:0 auto;padding:0 20px}
.page-main{display:block;padding:0 0 8px}
.home-hero{padding:26px 0 10px;min-height:calc(100svh - 68px);display:flex;flex-direction:column;justify-content:center}
.hero-title{font-size:clamp(2.2rem,5.4vw,4.4rem);line-height:.98;margin:0 0 20px;max-width:22ch}
.scoreboard{background:var(--surface);border-radius:var(--radius);padding:22px;display:grid;gap:16px}
.scoreboard-head{display:grid;gap:6px}
.scoreboard-title{font-size:clamp(1.35rem,2.4vw,1.8rem);margin:0}
.scoreboard-sub{margin:0;color:var(--text-quiet);font-size:15px;line-height:1.5;max-width:70ch}
.scoreboard-tool{display:grid;gap:14px;min-width:0}
.scoreboard-controls{display:grid;grid-template-columns:minmax(0,1fr) minmax(170px,220px);gap:12px;align-items:end}
.field{display:grid;gap:6px;min-width:0}
.field label{font-size:14px;font-weight:700;color:var(--text-quiet)}
.field-hint{margin:0;font-size:13px;color:var(--text-meta)}
.field-error{color:var(--status-expired);font-size:14px;margin:0}
.result-area{display:grid;gap:10px;min-width:0}
.result-meta{margin:0;font-size:14px;color:var(--text-meta);font-variant-numeric:tabular-nums}
.table-scroll{overflow-x:auto;border-radius:var(--radius-sm);background:var(--surface-2)}
.codes-table{width:100%;border-collapse:collapse;background:var(--surface-2)}
.codes-table caption{caption-side:top;text-align:left;padding:10px 14px;color:var(--text-quiet);font-size:13px}
.codes-table th{padding:12px 14px;font-size:14px;color:var(--text-quiet);text-align:left;background:var(--surface);font-weight:700}
.codes-table td{padding:14px;font-size:15px;line-height:1.45;vertical-align:top;border-top:2px solid rgba(244,241,228,.12)}
.codes-table tbody tr{background:var(--surface-2)}
.codes-table tbody tr:hover{background:var(--surface)}
.code-text{font-family:var(--font-mono);font-size:15px;color:var(--text);word-break:break-word}
.codes-table a{word-break:break-word}
.empty-state{margin:0;padding:18px;background:var(--surface-2);border-radius:var(--radius-sm);color:var(--text-quiet);font-size:15px}
.numbers-list{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:8px;max-width:80ch}
.numbers-list li{font-size:15px;line-height:1.5;color:var(--text-quiet);padding-left:16px;position:relative}
.numbers-list li::before{content:"";position:absolute;left:0;top:.6em;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.numbers-list strong{color:var(--text)}
.lead{font-size:18px;line-height:1.6;color:var(--text);max-width:70ch;margin:22px 0 0}
.page-section{padding:36px 0 0}
.section-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.45fr);gap:36px;align-items:start}
.section-grid h2{font-size:clamp(1.5rem,2.6vw,2.1rem);margin:0}
.section-body{min-width:0}
.prose p,.section-body p{font-size:17px;line-height:1.6;color:var(--text-quiet);margin:0 0 12px;max-width:70ch}
.section-body p:last-child{margin-bottom:0}
.section-body a{color:var(--accent);word-break:break-word}
.point-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px}
.point-card{background:var(--surface);border-radius:var(--radius);padding:16px 18px}
.point-card h3{font-size:19px;margin:0 0 6px}
.point-card p{font-size:15px;line-height:1.55;margin:0;color:var(--text-quiet)}
.steps{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:12px;counter-reset:step}
.steps li{display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;background:var(--surface);border-radius:var(--radius);padding:14px 16px}
.steps li::before{counter-increment:step;content:counter(step);display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:var(--accent);color:var(--on-accent);font-family:var(--font-display);font-size:16px}
.steps h3{font-size:18px;margin:0 0 4px}
.steps p{font-size:15px;margin:0;color:var(--text-quiet);line-height:1.55}
.faq-block{padding:40px 0 0}
.faq-block h2{font-size:clamp(1.5rem,2.6vw,2.1rem);margin:0 0 16px}
.faq-list{display:grid;gap:10px;max-width:820px}
.faq-item{background:var(--surface);border-radius:var(--radius)}
.faq-item summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;min-height:44px;font-weight:700;font-size:17px;line-height:1.35;color:var(--text)}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{content:"+";font-family:var(--font-display);font-size:22px;color:var(--accent);line-height:1;flex:none}
.faq-item[open] summary::after{content:"\\2013"}
.faq-item .faq-answer{padding:0 18px 16px;color:var(--text-quiet);font-size:16px;line-height:1.6}
.faq-item .faq-answer p{margin:0}
.closing{padding:40px 0 8px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}

/* Legal pages */
.legal-head{padding:32px 0 8px}
.legal-head h1,.contact-head h1{font-size:clamp(2rem,4.6vw,3.4rem);line-height:1;margin:0 0 12px}
.legal-layout{display:grid;grid-template-columns:220px minmax(0,780px);gap:48px;padding:24px 0 0;align-items:start}
.toc{position:sticky;top:20px}
.toc h2{font-family:var(--font-text);font-size:14px;font-weight:700;color:var(--text-meta);margin:0 0 8px}
.toc ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.toc a{display:inline-flex;align-items:center;min-height:36px;color:var(--text-quiet);text-decoration:none;font-size:15px}
.toc a:hover{color:var(--accent);text-decoration:underline}
.legal-article{display:grid;gap:30px;padding-top:24px}
.legal-article section h2{font-size:clamp(1.3rem,2.2vw,1.7rem);margin:0 0 8px}
.legal-article a{color:var(--accent);word-break:break-word}
.legal-article .closing{padding:8px 0}
.narrow{max-width:780px;margin-left:auto;margin-right:220px}
.legal-head.narrow{margin-left:auto;margin-right:220px}
.legal-article.narrow{margin-left:auto;margin-right:220px}
@media (max-width:900px){.legal-layout{grid-template-columns:1fr;gap:24px}.toc{position:static}.narrow,.legal-head.narrow,.legal-article.narrow{margin-left:auto;margin-right:auto}}

/* Contact page */
.contact-head{padding:32px 0 8px}
.contact-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;padding:24px 0 0;align-items:start}
.contact-form{background:var(--surface);border-radius:var(--radius);padding:22px;display:grid;gap:16px}
.contact-form h2{font-size:clamp(1.3rem,2.2vw,1.7rem);margin:0}
.contact-form button[type=submit]{justify-self:start;min-width:180px}
.form-status{margin:0;font-size:15px;line-height:1.5;color:var(--text-quiet);min-height:1.5em}
.form-status[data-state=success]{color:var(--status-working);font-weight:700}
.form-status[data-state=error]{color:var(--status-expired);font-weight:700}
.contact-info{display:grid;gap:28px}
.contact-section h2{font-size:clamp(1.3rem,2.2vw,1.7rem);margin:0 0 8px}
@media (max-width:880px){.contact-layout{grid-template-columns:1fr}}

/* Phone */
@media (max-width:720px){
  .wrap{padding:0 16px}
  .site-header-inner{padding:8px 16px;gap:8px}
  .brand-name{font-size:17px}
  .site-nav a{padding:0 10px;font-size:14px}
  .home-hero{min-height:0;padding:20px 0 8px}
  .scoreboard{padding:16px}
  .scoreboard-controls{grid-template-columns:1fr}
  .codes-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .codes-table,.codes-table tbody,.codes-table tr,.codes-table td{display:block;width:100%}
  .codes-table tr{padding:10px 14px;border-top:2px solid rgba(244,241,228,.12)}
  .codes-table td{border-top:0;padding:4px 0;display:flex;gap:12px;justify-content:space-between;align-items:flex-start;text-align:right}
  .codes-table td::before{content:attr(data-label);color:var(--text-meta);font-size:13px;font-weight:700;text-align:left;flex:none}
  .section-grid{grid-template-columns:1fr;gap:10px}
  .section-grid h2{font-size:1.5rem}
  .page-section{padding:28px 0 0}
  .lead{font-size:17px}
  .legal-layout{grid-template-columns:1fr}
}

@media (prefers-reduced-motion: no-preference){
  tbody tr{animation:lane-in .28s var(--ease) both}
  tbody tr:nth-child(2){animation-delay:.08s}
  tbody tr:nth-child(3){animation-delay:.16s}
  tbody tr:nth-child(4){animation-delay:.24s}
  @keyframes lane-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
}
.legal-article a:not(.ss-primary),
.section-body a:not(.ss-primary),
.prose a:not(.ss-primary),
.contact-info a:not(.ss-primary) {
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: 1.5px;
  color: var(--accent);
}
.legal-article a.ss-primary,
.section-body a.ss-primary,
.prose a.ss-primary,
.contact-info a.ss-primary {
  color: var(--on-accent);
  text-decoration: none;
}
.legal-article a.ss-primary:hover,
.section-body a.ss-primary:hover,
.prose a.ss-primary:hover {
  color: var(--on-accent);
}
.prose p,
.section-body p,
.legal-article p {
  max-width: 62ch;
}
.lead,
.scoreboard-sub {
  max-width: 60ch;
}
.numbers-list {
  max-width: 66ch;
}
.footer-small {
  max-width: 62ch;
}
.faq-list {
  max-width: 60rem;
}
.hero-title {
  max-width: 32ch;
  font-size: clamp(2.1rem, 4.6vw, 3.8rem);
  line-height: 1.04;
}
.footer-group a,
.toc a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
.scoreboard .table-scroll {
  background: transparent;
  box-shadow: none;
}
.prose a:not(.ss-primary), .section-body a:not(.ss-primary), .legal-article a:not(.ss-primary), .contact-info a:not(.ss-primary), .scoreboard-sub a, .faq-answer a:not(.ss-primary) {
  text-decoration: underline;
  text-underline-offset: 2px;
}
.legal-article a.ss-primary, .section-body a.ss-primary, .closing a.ss-primary, .prose a.ss-primary, .contact-info a.ss-primary {
  background: var(--accent);
  color: #0B1538;
  text-decoration: none;
}
.scoreboard .table-scroll { background: transparent; box-shadow: none; }
.cookies-article .point-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.contact-info .point-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.contact-info .point-card:last-child{grid-column:1/-1}
@media (max-width:720px){
  .contact-head{padding:18px 0 4px}
  .contact-head h1{font-size:clamp(1.9rem,7vw,2.4rem)}
  .contact-layout{padding:12px 0 0;gap:20px}
  .contact-head .lead{font-size:16px;line-height:1.5;margin-top:10px}
  .contact-form{padding:16px}
  .cookies-article .point-grid,.contact-info .point-grid{grid-template-columns:1fr}
  .contact-info .point-card:last-child{grid-column:auto}
}

`;

# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
- 2026-12-22 · In components/native/HomePage.tsx, never filter a frozen content/home.json section out of rendering: every section id must exist as a rendered anchor in the HTML. #about lives on the hero section (the about section carri — why: Post-launch QA flagged missing rendered anchors #about and #codes-directory because the hero carried no section id and codes-directory was filtered out of rest, so visitors could not reach those frozen sections. (from run_59dfd9fb-e32)

## Product decisions
- 2026-12-24 · The home page at 1440px is kept near ~4900px tall by tightening the shared spacing rules in app/globals.css (section padding, hero/list/step/FAQ gaps); all frozen section ids and copy stay intact. Keep it there: do not a — why: Post-launch QA flagged the home at 6999px (7.8 screens at 1440x900) against a ~5 screen budget; the measured build after the shared-rule tightening is 4889px with no frozen copy removed and the build check passing. (from run_d061e4fe-10f)
- 2026-12-22 · 首页首屏仍是「一行 H1 + 深藏青记分牌面板工具」，工具内没有主操作按钮：码表用 dataset-query 输入即筛选，无需开始按钮；短答案、核对步骤、状态释义、兑换步骤、来源、FAQ 全部在面板下方，按冻结文案原文排版。 — why: 冻结文案首页没有按钮文字，新增按钮会与文案冲突；码表查询是输入即筛选，one-path 的主操作在这里是筛选框本身。 (from run_158ec9f7-8bf-design)
- 2026-12-22 · 首页首屏的记分牌面板里只放工具本身（小标题＋一句说明、搜索与状态筛选、五列码表）；codes-table 段落末尾的「The numbers」列表放在面板下方、短答案最前面，不放进工具。 — why: 工具底边以上的说明文字有约 240 字符的建议预算，数字列表放进面板会超预算并把面板挤高；散文第 2 节与首页草稿已按此对齐。 (from run_46b60a3a-242-design)
- 2026-12-22 · 首页是「钴蓝赛场记分牌」：底 #152A86、面板 #0B1538、骨白字、信号黄 #FFD028，标题 Anton、正文 Public Sans；首屏只有一行标题和码表工具（搜索＋状态筛选，dataset-query 绑定 codes-table），工具上不放任何说明、徽章或图片。 — why: 冻结文案里没有任何「复制」按钮文字，也没有图片素材可放在首屏；凡是新增控件文字或首屏配图都与冻结文案和证据冲突，工程师应照此执行。 (from run_46b60a3a-242-design)

## Open issues
_(none yet)_

## Lessons
- 2026-12-22 · 设计阶段 render_draft 可能报 owner_browser_unavailable（站点所有者 Cloudflare 浏览器当日额度用完）；此时用 self_check_draft 传 edits 做源码级检查，不要反复重试渲染，草稿与编辑会保留。 — why: 本轮两次 render_draft 均因该错误失败，而 self_check_draft 直接返回 ok:true；重试只会浪费轮次。 (from run_158ec9f7-8bf-design)

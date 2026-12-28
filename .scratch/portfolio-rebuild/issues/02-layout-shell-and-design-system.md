# 02: 版面骨架與設計系統

**What to build:** 打開首頁會看到深色底的頁面骨架：sticky 導覽列（Logo 與五個區塊連結）、「跳到主要內容」連結，以及頁首、精選作品、技術能力、經歷、關於我、聯絡六個區塊（先只有標題）。字體、色彩、間距都來自設計系統，鍵盤 focus 樣式與減少動態效果設定已在全站生效。

**Blocked by:** 01 開發基礎

**Status:** resolved

- [x] 安裝 Tailwind CSS v4，引入設計系統的 tokens.css，並把語意 token（色彩、字體、字級、圓角、斷點）對應成 Tailwind utility；元件不寫死 hex
- [x] 以 Google Fonts 連結載入 Chakra Petch 與 Noto Sans TC
- [x] 頁面語言為 zh-Hant-TW，有 header、nav、main、footer landmark
- [x] 導覽連結點擊後跳到對應區塊，區塊標題不被導覽列遮住；點 Logo 回到頁首
- [x] 「跳到主要內容」是第一個可聚焦元素，聚焦時才顯示
- [x] 所有連結與按鈕有 :focus-visible 樣式（設計系統 §7）
- [x] prefers-reduced-motion 時關閉所有 transition／animation 與平滑捲動
- [x] 360px 寬無水平捲動；640px 以下隱藏 Logo、導覽列可橫向捲動
- [x] 元件依 CLAUDE.md 分資料夾（首頁、作品、共用 UI）；Nuxt 歡迎頁移除
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 新增 site 資料模組（錨點 id、導覽、Logo、頁尾），已補進規格的資料模組表。
- 頁尾文案由原型的「© 2026 翁偉倫 · 使用 HTML 與 CSS 手刻」改為「© 2026 翁偉倫」：網站已改用 Nuxt，「手刻」不再正確。
- 斷點例外：media query 讀不到 CSS 變數，xs 斷點在 Tailwind theme 中寫數值，sm / md / lg 沿用 Tailwind 預設值（與 tokens.json 相同）。修改斷點時兩處要一起改。
- 頁首先加上 HUD 格線背景（設計系統既有規格），內容於 03、04 加入。
- 網頁 title 移到 11（SEO）由資料模組提供。
- /code-review 修正：Tailwind theme 改用 reference 避免變數自我參照；導覽列與頁首的寫死數值改為 component token；清掉 Tailwind 預設字級與圓角；過渡改用設計系統 §7 的 transition-state。

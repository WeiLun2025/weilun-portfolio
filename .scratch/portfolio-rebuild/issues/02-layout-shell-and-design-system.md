# 02: 版面骨架與設計系統

**What to build:** 打開首頁會看到深色底的頁面骨架：sticky 導覽列（Logo 與五個區塊連結）、「跳到主要內容」連結，以及頁首、精選作品、技術能力、經歷、關於我、聯絡六個區塊（先只有標題）。字體、色彩、間距都來自設計系統，鍵盤 focus 樣式與減少動態效果設定已在全站生效。

**Blocked by:** 01 開發基礎

**Status:** ready-for-agent

- [ ] 安裝 Tailwind CSS v4，引入設計系統的 tokens.css，並把語意 token（色彩、字體、字級、圓角、斷點）對應成 Tailwind utility；元件不寫死 hex
- [ ] 以 Google Fonts 連結載入 Chakra Petch 與 Noto Sans TC
- [ ] 頁面語言為 zh-Hant-TW，有 header、nav、main、footer landmark
- [ ] 導覽連結點擊後跳到對應區塊，區塊標題不被導覽列遮住；點 Logo 回到頁首
- [ ] 「跳到主要內容」是第一個可聚焦元素，聚焦時才顯示
- [ ] 所有連結與按鈕有 :focus-visible 樣式（設計系統 §7）
- [ ] prefers-reduced-motion 時關閉所有 transition／animation 與平滑捲動
- [ ] 360px 寬無水平捲動；640px 以下隱藏 Logo、導覽列可橫向捲動
- [ ] 元件依 CLAUDE.md 分資料夾（首頁、作品、共用 UI）；Nuxt 歡迎頁移除
- [ ] lint、typecheck、test 通過，跑過 /code-review

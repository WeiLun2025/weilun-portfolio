# 07: 技術能力

**What to build:** 技術能力區塊顯示說明文字、四個技能群組（前端開發、資料與後端協作、開發工具、AI 協作開發）的 chip 清單，以及「我怎麼和 AI 一起寫程式」說明框。

**Blocked by:** 03 頁首自我介紹與隱私檢查

**Status:** resolved

- [x] skills 資料模組（文案與原型一致），登記到隱私掃描
- [x] 資料完整性測試：每個群組有名稱且至少一個技能
- [x] 群組框以 1px 間隙呈現分隔線（設計系統 §7）
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 多一則測試：群組名稱與同群組內的技能不重複（畫面用它們當 v-for 的 key，重複會出錯）。
- 「我怎麼和 AI 一起寫程式」做成共用的 `UiCallout`，內容型別 `CalloutContent` 由資料和元件共用；新增 `--callout-*` token 並寫進設計系統 §7。
- 群組標題用 `text-h4`（20px），原型是 19px；字級以設計系統為準。群組格子與說明框的內距改用 `--spacing-card-pad` / `-sm`（原型是 26px）。
- app.vue 以 `builtSections` 列出已完成的區塊，其餘才放空外框；之後每完成一個區塊要同時加進這個清單。
- 未採用的建議：`UiCallout` 的標題固定為 h3，目前只用在 h2 區塊底下，等真的需要時再改成可設定。

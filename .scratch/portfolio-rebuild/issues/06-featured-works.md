# 06: 精選作品

**What to build:** 精選作品區塊顯示說明文字、代表作精選大卡（IELTS 線上模擬考平台，寫成「為美語補習班打造的雅思模擬考系統」）、其他作品卡，以及小卡並排的次要作品。每個作品有類型、期間、角色、技術標籤、重點清單，有的附成果數字；Heli Coffee 有「前往網站」上線連結。

**Blocked by:** 03 頁首自我介紹與隱私檢查

**Status:** resolved

- [x] works 資料模組（六個作品，文案與原型一致），登記到隱私掃描
- [x] 資料完整性測試：必填欄位、恰好一個精選作品、上線連結為 https
- [x] 精選卡樣式依設計系統（accent-strong 邊框與漸層）；md（768px）以下單欄（原型的 820px 依設計系統 §6 收斂到 md）
- [x] 上線連結開新分頁並說明會開新分頁；「已上線」不只用顏色表達
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 作品型別改成判別聯合 `tier: 'featured' | 'standard' | 'compact'`：原型有三種呈現，小卡沒有重點、角色、成果數字與上線連結；個人練習可以沒有期間。spec 的型別區塊已同步更新。
- 成果數字和頁首統計共用 `Stat` 型別（原本的 `ProfileStat` 改名）。
- 上線連結的 https 由 `HttpsUrl` 型別與全資料模組共用的 https 測試保證，沒有另寫重複的測試。
- 新增共用元件：`UiTagList`（技術標籤）、`UiTextLink`（文字連結，開新分頁的寫法與 `UiButtonLink` 一致）；`UiPageSection` 多了區塊說明 `lead`。
- 新增 card token：精選卡漸層、菱形符號、成果數字字級、上線綠點，並寫進設計系統 §7。
- code review 後：app.vue 改成直接寫出已完成的區塊，尚未實作的區塊才用迴圈放空外框，避免在迴圈裡逐一判斷 id。
- 未採用的建議：頁首統計與成果數字的樣式不同（字級、顏色、分隔線），暫不抽成共用元件；漸層與綠點光暈的 rgba 與 exam-preview 陰影一樣直接寫在 token 裡，因為產生器無法對顏色 token 調整透明度。

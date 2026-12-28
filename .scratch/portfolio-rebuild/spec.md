# 規格：用 Nuxt 4 重做 WEILUN.DEV 作品集

Status: ready-for-agent

## Problem Statement

翁偉倫要應徵前端工程師，目前只有一份單一 HTML 檔的設計原型（`docs/reference/index.html`）。它在瀏覽器裡看起來是完成的，但面試官打開 GitHub 原始碼時，只會看到一個塞滿 inline CSS 和 script 的檔案，看不出他懂元件拆分、型別、composable 設計和測試策略。

另外原型裡有兩個實際問題：

- 公開的 Email 內含手機號碼，違反隱私規則。
- 作答介面示意的倒數計時歸零後會重來，和預期的「停在 00:00」不一致。

## Solution

用 Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4 重做成單頁網站，以靜態網站（SSG）部署到 Vercel。

- 面試官打開網站，30 秒內能從首頁看懂他的定位、代表作和能力。
- 面試官打開原始碼，能看到資料和元件分離、有型別的資料檔、從元件抽出的 composable，以及只測邏輯與資料規則的測試。
- 視覺沿用原型的色彩、字體與主色，間距、字級、斷點與元件狀態以設計系統（`design-system/weilun-dev/`）為準。
- 文案以原型為準，只做規格明列的修改（Email）。

## User Stories

### 面試官：第一印象

1. As a 面試官, I want 一打開首頁就看到名字、職稱和技術方向（Vue 3 / Nuxt 4）, so that 我立刻知道他應徵的是什麼職位
2. As a 面試官, I want 首頁上方有一段兩三句的自我介紹, so that 我不用往下捲就知道他擅長什麼
3. As a 面試官, I want 看到三個具體數字（24 個模擬考平台頁面、108 個重構的 Vue 元件、33 個還原重建的 API）, so that 我能快速感受他的工作量
4. As a 面試官, I want 看到一個會動的雅思作答介面示意, so that 我直覺理解他的代表作長什麼樣子
5. As a 面試官, I want 作答介面示意下方有一句說明, so that 我知道這個畫面重現了他開發的哪個功能
6. As a 面試官, I want 首頁有「看作品」和「GitHub」兩個按鈕, so that 我能直接跳到我最想看的地方

### 面試官：作品

7. As a 面試官, I want 看到精選作品區塊的簡短說明, so that 我知道哪些是工作專案、哪些是接案或練習
8. As a 面試官, I want 代表作（IELTS 線上模擬考平台）以較醒目的精選卡呈現, so that 我先看到最重要的作品
9. As a 面試官, I want 每個作品都標示類型、期間與角色, so that 我知道他在專案裡負責什麼
10. As a 面試官, I want 每個作品都有技術標籤, so that 我能對照職缺要求的技術
11. As a 面試官, I want 重點作品附上具體成果數字, so that 我能評估規模
12. As a 面試官, I want 每個作品列出幾個重點（做了什麼、為什麼）, so that 我能判斷他的思考方式
13. As a 面試官, I want 已上線的作品（Heli Coffee）有可點擊的網站連結與上線標示, so that 我能親自看成品
14. As a 面試官, I want 雅思模擬考系統寫成「為美語補習班打造的雅思模擬考系統」, so that 我理解專案背景，且客戶名稱受到保護
15. As a 面試官, I want 次要作品以小卡並排呈現, so that 主次分明、不必逐一細讀

### 面試官：能力、經歷、關於我

16. As a 面試官, I want 技能依「前端開發、資料與後端協作、開發工具、AI 協作開發」分組, so that 我能快速掃描技術範圍
17. As a 面試官, I want 看到他怎麼和 AI 一起寫程式的說明, so that 我理解他使用 AI 的方式與責任界線
18. As a 面試官, I want 經歷以時間軸呈現，並標出目前的職位, so that 我能看懂他的轉職路線
19. As a 面試官, I want 經歷中可以看到雇主名稱（台灣知識庫）, so that 我能核對履歷
20. As a 面試官, I want 讀到「關於我」的自述, so that 我了解他的工作態度與接下來想發展的方向
21. As a 面試官, I want 看到證照與語言能力及發證單位, so that 我能確認他的日文與技術證照

### 面試官：聯絡

22. As a 面試官, I want 看到明確的求職地區與遠端意願, so that 我知道他是否符合職缺地點
23. As a 面試官, I want 看到公開的 Email（owen051202@gmail.com）, so that 我能聯絡他
24. As a 面試官, I want 按一下就複製 Email, so that 我能直接貼到自己的郵件程式
25. As a 面試官, I want 複製成功時看到「已複製 Email」, so that 我確定複製成功
26. As a 面試官, I want 瀏覽器不允許自動複製時看到「無法自動複製，請手動選取上方的 Email」, so that 我知道下一步怎麼做
27. As a 面試官, I want 有「寄信」按鈕直接開啟郵件程式, so that 我不必複製
28. As a 面試官, I want 聯絡區也有 GitHub 連結, so that 我看完網站可以接著看程式碼

### 面試官：導覽

29. As a 面試官, I want 頂部有固定的導覽列（作品、技術、經歷、關於我、聯絡）, so that 我隨時能跳到任一區塊
30. As a 面試官, I want 導覽列標出我目前所在的區塊, so that 我知道自己讀到哪裡
31. As a 面試官, I want 點導覽連結後，區塊標題不會被導覽列遮住, so that 我直接讀到標題
32. As a 面試官, I want 點 Logo 回到頁首, so that 我能重新從頭看

### 面試官：作答介面示意的行為

33. As a 面試官, I want 計時器從 59:59 開始每秒倒數, so that 畫面看起來像真實考試
34. As a 面試官, I want 計時器到 00:00 就停住, so that 行為和真實考試一致
35. As a 面試官, I want 看到填空題自動填入答案的打字效果, so that 我理解行內填空的作答方式
36. As a 面試官, I want 看到 13 題的作答進度，已作答的題號有不同顏色, so that 我理解進度列的功能
37. As a 面試官, I want 左邊文章與右邊題目各自捲動, so that 我理解雙欄獨立捲動的設計

### 面試官：讀原始碼

38. As a 讀原始碼的面試官, I want 所有文案都集中在有型別的資料檔, so that 我看出他懂資料與呈現分離
39. As a 讀原始碼的面試官, I want 元件依區塊分資料夾（首頁、作品、共用 UI）, so that 我很快找到每個區塊的實作
40. As a 讀原始碼的面試官, I want 倒數、作答進度、複製、目前區塊這些邏輯都從元件抽出, so that 我看出他懂 composable 設計
41. As a 讀原始碼的面試官, I want 看到只測邏輯與資料規則的測試, so that 我看出他有明確的測試策略
42. As a 讀原始碼的面試官, I want README 說明架構決策與測試策略, so that 我不用讀完程式碼就理解他的思考
43. As a 讀原始碼的面試官, I want README 上有 CI 狀態徽章, so that 我知道每次變更都有自動檢查

### 使用輔助科技或特殊設定的訪客

44. As a 只用鍵盤的訪客, I want 每個連結與按鈕都有清楚的 focus 樣式, so that 我知道目前在哪裡
45. As a 只用鍵盤的訪客, I want 第一個可聚焦的是「跳到主要內容」連結, so that 我不必每次都走過整個導覽列
46. As a 螢幕閱讀器使用者, I want 作答介面示意有一段說明它是示意圖, so that 我不會誤以為那是可操作的表單
47. As a 螢幕閱讀器使用者, I want 計時器不會每秒被朗讀, so that 我不被打擾
48. As a 螢幕閱讀器使用者, I want 複製 Email 的結果會被讀出來, so that 我知道是否成功
49. As a 開啟「減少動態效果」的訪客, I want 計時器不倒數、填空直接顯示答案、捲動不做平滑動畫, so that 頁面不會讓我不適
50. As a 手機訪客, I want 在 360px 寬的螢幕上不出現水平捲動, so that 我能正常閱讀
51. As a 手機訪客, I want 作品卡與首頁改成單欄, so that 文字不會擠在一起

### 分享與搜尋

52. As a 收到網址的人, I want 在 LINE、Facebook、LinkedIn 看到標題、描述與預覽圖, so that 我在點開前就知道這是誰的作品集
53. As a 搜尋引擎, I want 頁面有正確的標題、描述與語言設定, so that 能正確索引

### 網站擁有者（翁偉倫）

54. As a 網站擁有者, I want 修改文案時只改資料檔, so that 不必動到元件
55. As a 網站擁有者, I want 資料檔少了必填欄位或連結不是 https 時測試會失敗, so that 錯誤不會上線
56. As a 網站擁有者, I want 資料中出現手機、市話、地址、年齡、薪資或禁用名單上的名稱時測試會失敗, so that 不會不小心公開隱私
57. As a 網站擁有者, I want 禁用名單在公開的 repo 裡不以原文出現, so that 測試本身不會洩漏客戶名稱
58. As a 網站擁有者, I want 每次 push 和 pull request 都自動跑 lint、typecheck、test, so that 壞掉的變更會被擋下
59. As a 網站擁有者, I want 網站以靜態檔部署到 Vercel, so that 載入快速、不需要伺服器

## Implementation Decisions

### 架構

- 單頁網站，只有首頁一個路由。區塊依序為：導覽列、作答介面示意所在的頁首、精選作品、技術能力、經歷、關於我、聯絡。
- 靜態網站產生（SSG），部署到 Vercel。
- 只有中文介面，`lang` 為 `zh-Hant-TW`，不做多語系。
- 已決定新增的依賴：Tailwind CSS v4 及其 Vite 外掛（CLAUDE.md 技術棧既定項目）。除此之外不新增套件：SEO 用 Nuxt 內建 head 功能，字體用 Google Fonts 連結，不使用 `@nuxt/content`、`@nuxt/fonts`、`@nuxtjs/i18n`、`@vueuse/core`。

### 設計系統接入

- `design-system/weilun-dev/tokens.css`（由 `tokens.json` 產生）是唯一的 token 來源，全站樣式引入它。
- 在 Tailwind v4 的 theme 中把語意 token（色彩、字體、字級、圓角、斷點）對應成 utility，讓元件使用 `bg-panel`、`text-muted` 這類 class，不寫死 hex。
- 間距沿用 Tailwind 預設的 4px 倍數，與設計系統的 spacing scale 一致。

### 資料模組（內容與呈現分離）

所有文案放在資料模組，元件只負責呈現。依頁面區塊切成六個模組，另有一個全站共用的 site 模組，型別集中在一個型別模組：

| 模組 | 內容 |
|---|---|
| site | 頁面區塊的錨點 id、導覽名稱與標題、Logo、跳到主要內容文字、頁尾版權 |
| profile | 名字（中英）、職稱徽章、自我介紹、三個統計數字、求職地區說明、Email、GitHub 連結 |
| works | 六個作品 |
| skills | 四個技能群組、AI 協作說明 |
| experience | 五段經歷，其中一段標記為目前 |
| certifications | 證照（名稱、發證單位）與語言 |
| exam-preview | 作答介面示意的內容：文章標題、題目、各題作答狀態、總題數、填空答案 |

主要型別形狀（欄位名稱實作時可調整，結構以此為準）：

```ts
type WorkCategory = '工作專案' | '接案作品' | '個人練習' | '產業新尖兵課程'  // 與原型 meta 文字一致

// 實作時改為判別聯合：原型有三種呈現（代表作精選卡、其他大卡、小卡），
// 小卡沒有重點清單、角色、成果數字與上線連結；個人練習可以沒有期間
interface WorkBase {
  title: string
  category: WorkCategory
  period?: string         // 例如 "2026/8 – 進行中"
  summary: string
  tags: string[]
}
interface FullWork extends WorkBase {
  tier: 'featured' | 'standard'   // featured 恰好一個
  role?: string           // 例如 "獨立開發前後台"
  highlights: { title: string; detail: string }[]
  metrics?: { value: number; label: string }[]
  liveUrl?: `https://${string}`
}
interface CompactWork extends WorkBase { tier: 'compact' }
type Work = FullWork | CompactWork

// 實作時改為判別聯合：填空題的題目分成空格前後兩段，選擇題才有選項
type ExamPreviewQuestion =
  | { number: number; kind: 'blank'; before: string; after: string; answer?: string }
  | { number: number; kind: 'choice'; prompt: string; options: string[]; answer?: string }
```

- 所有對外連結型別上限定為 https 字串。
- Email 由原型的舊地址改為 `owen051202@gmail.com`；CLAUDE.md 的對外連結清單同步加入此 Email。

### 作答介面示意的邏輯

- **倒數 composable（`useCountdown`）**
  - 輸入：起始秒數（59 × 60 + 59）。
  - 輸出：剩餘秒數、格式化的 `mm:ss` 字串。
  - 行為：每秒減一，到 0 停止且不再排程；元件卸載時清除計時器。
  - `prefers-reduced-motion: reduce` 時不啟動，停在起始值。
- **作答進度（純函式）**
  - 輸入：總題數與題目清單（含各題是否作答）。
  - 輸出：依題號排序的進度項目，每項包含題號與是否已作答。
  - 無副作用，不依賴 Vue。
- **填空打字效果**：CSS 動畫；減少動態效果時直接顯示答案。不寫成 composable。

### 其他互動邏輯

- **複製 composable（`useCopyToClipboard`）**
  - 對外提供複製動作與狀態：閒置、成功、失敗。
  - 成功與失敗的提示文字由呈現元件決定，透過 `aria-live="polite"` 區域宣告。
  - 剪貼簿 API 不存在或拒絕時狀態為失敗。
- **目前區塊 composable（`useActiveSection`）**
  - 輸入：區塊 id 清單。
  - 輸出：目前位於畫面中段的區塊 id。
  - 以 IntersectionObserver 實作，觀察範圍與原型相同（上下各保留約一半），卸載時解除觀察。
  - 導覽列依此結果標示目前連結，並加上 `aria-current`。

### 隱私規則

- 隱私檢查的對象是所有資料模組的全部字串（遞迴走訪匯出的資料）。
- 檢查類別：
  - 台灣手機（含 `-`、空白、`+886` 寫法）
  - 市話（含區碼括號寫法）
  - 地址（數字加路／街／巷／弄／號／樓）
  - 年齡（「N 歲」、「年齡」）
  - 薪資（期望薪資、月薪、年薪、k/月）
  - 禁用名單
- 禁用名單只存名稱的 SHA-256 雜湊值與字數。檢查時對每個字串取同字數的滑動視窗、計算雜湊後比對，repo 中不出現原文。目前名單有一筆（一間美語補習班）。
- 雇主名稱「台灣知識庫」不在禁用名單內，可以出現（見 CONTEXT.md「雇主」）。

### SEO 與分享

- 以 Nuxt 內建 head 功能設定 title（`翁偉倫 前端工程師作品集`）、description、Open Graph 與 Twitter card。
- OG 圖片為 1200×630 靜態 PNG，放在公開資源中。

### 元件組織

- 依 CLAUDE.md 分為首頁、作品、共用 UI 三組；共用 UI 包含按鈕、標籤、區塊外框等。
- 除作答介面示意外不加任何動畫，hover 只改顏色與邊框（見設計系統 §7、§8）。

## Testing Decisions

### 什麼是好的測試

- 只透過模組的公開介面驗證外部行為（輸入 → 輸出、狀態變化），不檢查內部變數或呼叫次數。
- 測試名稱用繁體中文描述行為，例如「倒數到 0 後停止」。
- 不測純排版元件、Tailwind class，不使用 snapshot，不為了覆蓋率補測試。

### 測試切點與對應位置

| 受測對象 | 位置 | 驗證的行為 |
|---|---|---|
| `useCountdown` | nuxt 測試 | 使用 fake timers：每秒遞減、格式為 `mm:ss`、到 0 停止且不再變動、卸載後不再遞減、減少動態效果時不倒數 |
| 作答進度純函式 | unit 測試 | 題號順序、已作答標記正確、沒有已作答題目時全部未作答、題目數少於總題數時補齊未作答項目 |
| `useCopyToClipboard` | nuxt 測試 | 模擬剪貼簿：成功、拒絕、API 不存在三種狀態 |
| `useActiveSection` | nuxt 測試 | 模擬 IntersectionObserver：進入畫面的區塊成為目前區塊、卸載時解除觀察 |
| 資料完整性 | unit 測試 | 必填欄位存在且非空、所有連結為 https、恰好一個精選作品、恰好一段目前經歷、作答介面示意題號連續 |
| 隱私規則 | unit 測試 | 掃描全部資料模組，各類別皆無命中 |
| 隱私規則偵測器本身 | unit 測試 | 用假資料確認每一類都抓得到，避免偵測器壞掉卻永遠通過 |

### 前例

- 現有 `test/unit/environment.test.ts`、`test/nuxt/environment.test.ts` 已確認兩個測試環境可執行。第一個真正的測試加入後即刪除這兩支。

### 完成定義

- 每張工作卡完成前，lint、typecheck、test 全部通過，並跑過 `/code-review`。
- 新增 composable 或資料模組的工作卡，在同一張卡內附上測試。

## Out of Scope

- 作品獨立詳細頁、多頁路由
- 英文版或任何多語系
- 部落格、留言、表單、後端 API
- 動態產生 OG 圖片
- 深淺色切換（只有深色）
- 改寫 git 歷史（原型檔裡的舊 Email 留在既有 commit 中，使用者決定不處理）
- 元件視覺測試、E2E 測試
- 原型以外的新文案

## Further Notes

- 「開發基礎」（Vitest、@nuxt/test-utils、ESLint、三個 npm script、最小測試、GitHub Actions）已完成，拆工作卡時直接標記為完成。
- 最後一張工作卡是 README：網站簡介與上線網址、技術棧、資料夾結構、架構決策（為什麼資料和元件分離、為什麼抽出 composable）、測試策略（測什麼、不測什麼、為什麼，以及隱私規則測試的用途）、CI 徽章。
- 用語以 CONTEXT.md 為準：作答介面示意、作品、隱私規則、禁用名單、雇主。
- 正式網址：https://weilun-portfolio.vercel.app （Vercel，正式分支 `main`；2026-12-29 上線）。

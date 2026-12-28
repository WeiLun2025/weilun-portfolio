# WEILUN.DEV

[![CI](https://github.com/WeiLun2025/weilun-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/WeiLun2025/weilun-portfolio/actions/workflows/ci.yml)

翁偉倫的前端工程師作品集。

**網站：<https://weilun-portfolio.vercel.app>**

單頁網站，依序介紹精選作品、技術能力、經歷、關於我與聯絡方式。首頁的「作答介面示意」重現我為美語補習班打造的雅思模擬考系統：倒數計時、行內填空、作答進度。這也是全站唯一的動畫。

這個網站本身也是作品：資料與畫面分離、邏輯抽成可測試的單元、隱私規則由測試把關，每次推送都會在 CI 跑 lint、型別檢查與測試。

## 技術棧

| 類別 | 使用 |
|---|---|
| 框架 | Nuxt 4、Vue 3（Composition API、`<script setup lang="ts">`）、TypeScript |
| 樣式 | Tailwind CSS v4，顏色、字級、間距與圓角來自設計系統的 design tokens |
| 測試 | Vitest、@nuxt/test-utils、@vue/test-utils、happy-dom |
| 品質 | ESLint（@nuxt/eslint）、vue-tsc、GitHub Actions |
| 部署 | Vercel，靜態產生（`nuxi generate`） |

刻意不加的套件：SEO 用 Nuxt 內建的 `useSeoMeta`，字體用 Google Fonts 連結，複製與捲動偵測直接用瀏覽器 API。

## 資料夾結構

```text
app/
  app.vue            頁面組裝：把資料交給各區塊元件，設定 SEO
  data/              所有文案（作品、技能、經歷、證照、個人資料、作答介面示意、全站文字）
  types/             資料的型別定義
  components/
    home/            首頁區塊：頁首、作答介面示意、技能、經歷、關於我、聯絡
    work/            作品卡片
    ui/              共用元件：導覽列、跳到主要內容、區塊外框、按鈕、連結、標籤、說明框、頁尾
  composables/       有狀態的邏輯：useCountdown、useCopyToClipboard、useActiveSection
  utils/             純函式：時間格式、作答進度、經歷期間、網址組合、按鈕樣式
  assets/css/        Tailwind 入口，把 design tokens 對應成 utility class
test/
  unit/              純函式、資料完整性、隱私規則（Node 環境）
  nuxt/              composable（Nuxt 環境，模擬瀏覽器 API）
  support/           測試共用工具：隱私規則偵測器、資料模組掃描
design-system/
  weilun-dev/        設計系統：MASTER.md（規則）、tokens.json → tokens.css、分享預覽圖原稿
docs/
  reference/         設計原型（文案與視覺的來源）
  deploy.md          Vercel 部署步驟
```

## 架構決策

### 資料和元件分離

所有文案都放在 `app/data/*.ts`，並有 TypeScript 型別；元件只負責呈現，不寫任何文字。

- **改內容不用動元件**：新增作品或修改經歷，只要編輯一個資料檔。
- **型別擋下錯誤**：例如對外連結的型別限定為 `https://` 開頭；作品依呈現方式分成精選卡、一般卡與小卡，小卡在型別上就不能有重點清單或上線連結。
- **資料可以被測試**：因為文案集中在同一處，測試可以掃描全部資料，檢查完整性與隱私規則（見下方測試策略）。

### 抽出 composable 與純函式

元件裡只留畫面，邏輯依性質抽出：

- **有生命週期的狀態寫成 composable**：
  - `useCountdown`：每秒倒數、歸零停止、卸載時清除計時器，開啟「減少動態效果」時不啟動。
  - `useCopyToClipboard`：複製 Email，回報閒置、成功、失敗三種狀態。
  - `useActiveSection`：用 IntersectionObserver 找出畫面中段的區塊，讓導覽列標示目前位置。
- **沒有狀態的計算寫成純函式**（`app/utils/`）：時間格式、作答進度、經歷期間的顯示文字、分享網址組合。

這樣做的好處是：邏輯可以脫離畫面單獨測試，元件保持簡短，同一段邏輯也能在不同元件重用。

### 設計系統與 token

顏色、字級、間距、圓角、斷點都定義在 `design-system/weilun-dev/tokens.json`（primitive → semantic → component 三層），由它產生 `tokens.css`，再對應成 Tailwind 的 class。元件裡不寫死色碼或 px 尺寸，視覺規則（元件狀態、無障礙檢查清單）寫在 `MASTER.md`。

### 無障礙

- 支援鍵盤操作與 `:focus-visible` 樣式，第一個可聚焦元素是「跳到主要內容」。
- 開啟「減少動態效果」時，倒數與打字動畫都會停止。
- 複製 Email 的結果透過 `aria-live` 讀出；導覽列目前位置帶 `aria-current`。
- 「已上線」、「目前職位」這類狀態不只用顏色表達，也有文字。
- 以 360px 寬的手機為基準設計，版面由單欄逐步加寬。

## 測試策略

### 測什麼

| 對象 | 檢查的行為 |
|---|---|
| composable | 倒數到 0 停止、卸載時清除計時器、減少動態效果時不倒數；複製成功、被拒絕、瀏覽器沒有剪貼簿 API；進入畫面中段的區塊成為目前區塊、卸載時解除觀察 |
| 純函式 | 時間格式、作答進度（題號順序、補齊未作答題目）、經歷日期格式、網址組合 |
| 資料完整性 | 沒有空白欄位、連結都是 https、恰好一個精選作品與一段目前經歷、題號連續、經歷由新到舊、分享預覽圖確實是 1200×630 |
| 隱私規則 | 所有資料不可出現手機、市話、地址、年齡、薪資或禁用名單上的名稱 |

composable 測試用 fake timers 控制時間，並用假的剪貼簿與 IntersectionObserver 模擬瀏覽器，測試不必等待真實時間，結果也穩定。

### 不測什麼，以及為什麼

不測純排版元件、Tailwind class，也不用 snapshot。

排版的正確與否要用眼睛看，測試只能驗證「class 有沒有寫上去」：這種測試在調整樣式時一定會壞，卻抓不到真正的視覺問題，只會增加維護成本。所以測試只放在**行為會出錯、而且錯了不容易發現**的地方：邏輯與資料規則。也不為了覆蓋率補測試。

### 隱私規則測試

作品集是公開的，但履歷資料很容易不小心帶進手機號碼或客戶名稱：設計原型裡的舊 Email 就含有手機號碼。這組測試的用途是讓這種錯誤**在 CI 直接失敗**，不會悄悄上線：

- 自動掃描 `app/data/` 下每個資料模組的所有字串，新增資料檔不需要另外登記。
- 偵測台灣手機與市話格式、地址、年齡、薪資用語。
- 不能公開的客戶名稱只以 SHA-256 雜湊與字數存在 repo 裡，比對時用滑動視窗計算雜湊，原文不會出現在原始碼中。
- 發現問題時只回報「哪個模組、哪一類」，不印出原文，因為 CI 紀錄是公開的。

## 開發

需要 Node.js 24（見 `.nvmrc`；`engines` 也接受 22.21 以上的 22 版）。

```bash
npm install
npm run dev        # 開發伺服器 http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # vue-tsc 型別檢查
npm run test       # Vitest（test/unit、test/nuxt）
npm run generate   # 產生靜態網站到 .output/public
```

部署步驟見 [docs/deploy.md](docs/deploy.md)。

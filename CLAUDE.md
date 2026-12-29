# WEILUN.DEV 作品集網站

翁偉倫（Weng Wei Lun）的個人作品集網站，用來應徵前端工程師職缺。
這個網站本身也是作品：面試官可能會打開 GitHub 原始碼，所以程式碼品質和架構都要經得起檢視。

## 技術棧

- Nuxt 4 + Vue 3（Composition API、`<script setup lang="ts">`）
- TypeScript
- Tailwind CSS v4
- 部署：Vercel（SSG，`nuxi generate`）
- 套件以最少為原則，新增依賴前先問我

## 參考檔案

- `docs/reference/index.html`：設計原型與全部文案。視覺只是參考，不必逐一照抄；色彩、字體與主色沿用原型
- `design-system/weilun-dev/`：ui-ux-pro-max 產出的設計系統（`MASTER.md` + `tokens.json` → `tokens.css`），間距、字級、斷點、元件狀態以這裡為準

## 內容規則

- 所有文案以 `docs/reference/index.html` 為準，不可自行編造經歷、數字或證照
- 作品、技能、經歷等資料放在 `app/data/*.ts`（有型別定義），元件只負責呈現
- 不可出現：手機、市話、地址、年齡、期望薪資
- 不可寫出客戶名稱，模擬考平台寫成「為美語補習班打造的雅思模擬考系統」
- 對外連結：GitHub https://github.com/WeiLun2025 、Heli Coffee https://heli-coffee.vercel.app/ 、蘆北開發模擬器 https://luzhou-map.vercel.app/
- 原型之後新增的作品（蘆北開發模擬器），文案以該專案的 README 為準，經我確認後寫入
- 公開 Email：owen051202@gmail.com（原型中的舊 Email 含手機號碼，不可使用）
- 介面文字使用繁體中文（台灣用語）

## 設計規則

- 深色科技風但簡潔：底色 #07101c、面板 #0c1828、線條 #1b2c42、文字 #e7eef7、次要文字 #8ea3bb、強調色 #5fe0e4
- 字體：Chakra Petch（標題、數字）+ Noto Sans TC（內文）
- 只有一個主視覺動畫：首頁的雅思作答介面（倒數計時、填空打字），其他地方不要加進場動畫
- 必須支援 prefers-reduced-motion、鍵盤 focus 樣式、手機 360px 寬不破版

## 程式碼規範

- 元件放 `app/components/`，依區塊分資料夾（`home/`、`work/`、`ui/`）
- 可重用的邏輯寫成 composable（例如 `useCountdown`）
- 每完成一個 ticket 就 commit，commit 訊息用英文 Conventional Commits
- 完成前跑 `npm run lint`、`npm run typecheck`、`npm run test`，全部通過才能 commit

## 測試規範

- 工具：Vitest + `@nuxt/test-utils`，測試檔放在 `test/`，依類型分 `unit/`、`nuxt/`；測試共用的輔助程式（例如隱私規則偵測器）放 `test/support/`
- 只測邏輯與資料規則：
  - composable（例如 `useCountdown`：倒數、歸零行為、卸載時清除 interval，使用 fake timers）
  - `app/data/*.ts` 的資料完整性（必填欄位、連結皆為 https）
  - 隱私規則：所有資料不可出現手機號碼格式、市話、地址、年齡、薪資、客戶名稱
  - 之後若有互動邏輯（例如作答狀態、進度計算），寫成純函式或 composable 再測
- 不測：純排版元件、Tailwind class、snapshot
- 測試名稱用繁體中文描述行為，例如「倒數到 0 後停止」
- 新增 composable 或資料檔時，同一個 ticket 內要附上測試；不為了覆蓋率補測試

## CI

- GitHub Actions：push 與 pull request 時跑 lint、typecheck、test
- README 掛上 CI 狀態徽章

## Agent skills

### Issue tracker

Tickets and specs live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
